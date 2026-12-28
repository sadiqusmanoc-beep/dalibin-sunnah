package com.dalibinsunnah.app;

import android.Manifest;
import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Build;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

@CapacitorPlugin(name = "PrayerAlerts")
public class PrayerAlertPlugin extends Plugin {

    private static final int REQ_POST_NOTIFICATIONS = 9102;
    private static final String PREFS_NAME = "dalibin_prayer_alerts_prefs";
    private static final String KEY_ALERTS_JSON = "scheduled_alerts_json";
    private static final String KEY_ALERT_IDS = "scheduled_alert_ids";

    @PluginMethod
    public void requestPermission(PluginCall call) {
        boolean granted = true;
        if (Build.VERSION.SDK_INT >= 33) {
            granted = ContextCompat.checkSelfPermission(
                getContext(),
                Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED;

            if (!granted && getActivity() != null) {
                ActivityCompat.requestPermissions(
                    getActivity(),
                    new String[] {Manifest.permission.POST_NOTIFICATIONS},
                    REQ_POST_NOTIFICATIONS
                );
            }
        }
        JSObject ret = new JSObject();
        ret.put("granted", granted);
        call.resolve(ret);
    }

    @PluginMethod
    public void scheduleAlerts(PluginCall call) {
        JSArray alertsArr = call.getArray("alerts");
        String defaultTrack = call.getString("adhanTrackId", "azan1");
        Context ctx = getContext();

        cancelExistingAlarms(ctx);

        if (alertsArr == null || alertsArr.length() == 0) {
            savePrefs(ctx, "[]", "[]");
            call.resolve();
            return;
        }

        JSONArray savedAlerts = new JSONArray();
        JSONArray savedIds = new JSONArray();
        long nowMs = System.currentTimeMillis();

        for (int i = 0; i < alertsArr.length(); i++) {
            try {
                JSONObject item = alertsArr.getJSONObject(i);
                long timestampMs = item.optLong("timestampMs", 0L);
                if (timestampMs <= nowMs + 15_000L) {
                    continue;
                }
                int id = item.optInt("id", 7100 + i);
                String alertKey = item.optString("alertKey", "");
                if (!alertKey.isEmpty() && PrayerAlertReceiver.hasAlertFired(ctx, alertKey)) {
                    continue;
                }

                String title = item.optString("title", "Ɗalibin Sunnah");
                String body = item.optString("body", "");
                String channel = item.optString("channel", "adhan");
                String soundTrack = item.optString("soundTrack", defaultTrack);

                JSONObject normalized = new JSONObject();
                normalized.put("id", id);
                normalized.put("alertKey", alertKey);
                normalized.put("timestampMs", timestampMs);
                normalized.put("title", title);
                normalized.put("body", body);
                normalized.put("channel", channel);
                normalized.put("soundTrack", soundTrack);

                scheduleSingleAlarm(ctx, id, alertKey, timestampMs, title, body, channel, soundTrack);
                savedAlerts.put(normalized);
                savedIds.put(id);
            } catch (JSONException ignored) {
            }
        }

        savePrefs(ctx, savedAlerts.toString(), savedIds.toString());
        call.resolve();
    }

    @PluginMethod
    public void cancelAll(PluginCall call) {
        Context ctx = getContext();
        cancelExistingAlarms(ctx);
        savePrefs(ctx, "[]", "[]");
        call.resolve();
    }

    @PluginMethod
    public void testNotification(PluginCall call) {
        String title = call.getString("title", "Ɗalibin Sunnah");
        String body = call.getString("body", "Sanarwar gwaji tana aiki cikin nasara!");
        String channel = call.getString("channel", "adhan");
        String soundTrack = call.getString("soundTrack", "azan1");
        PrayerAlertReceiver.showNotification(
            getContext(),
            9901,
            title,
            body,
            channel != null ? channel : "adhan",
            soundTrack != null ? soundTrack : "azan1"
        );
        call.resolve();
    }

    public static void rescheduleFromPrefs(Context ctx) {
        cancelExistingAlarms(ctx);
        SharedPreferences prefs = ctx.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String raw = prefs.getString(KEY_ALERTS_JSON, "[]");
        long nowMs = System.currentTimeMillis();
        try {
            JSONArray arr = new JSONArray(raw);
            for (int i = 0; i < arr.length(); i++) {
                JSONObject item = arr.getJSONObject(i);
                long ts = item.optLong("timestampMs", 0L);
                if (ts <= nowMs + 15_000L) continue;
                String alertKey = item.optString("alertKey", "");
                if (!alertKey.isEmpty() && PrayerAlertReceiver.hasAlertFired(ctx, alertKey)) {
                    continue;
                }
                scheduleSingleAlarm(
                    ctx,
                    item.optInt("id", 7100 + i),
                    alertKey,
                    ts,
                    item.optString("title", "Ɗalibin Sunnah"),
                    item.optString("body", ""),
                    item.optString("channel", "adhan"),
                    item.optString("soundTrack", "azan1")
                );
            }
        } catch (JSONException ignored) {
        }
    }

    private static void scheduleSingleAlarm(
        Context ctx,
        int id,
        String alertKey,
        long timestampMs,
        String title,
        String body,
        String channel,
        String soundTrack
    ) {
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;

        Intent intent = new Intent(ctx, PrayerAlertReceiver.class);
        intent.putExtra(PrayerAlertReceiver.EXTRA_ID, id);
        intent.putExtra(PrayerAlertReceiver.EXTRA_ALERT_KEY, alertKey);
        intent.putExtra(PrayerAlertReceiver.EXTRA_TRIGGER_AT, timestampMs);
        intent.putExtra(PrayerAlertReceiver.EXTRA_TITLE, title);
        intent.putExtra(PrayerAlertReceiver.EXTRA_BODY, body);
        intent.putExtra(PrayerAlertReceiver.EXTRA_CHANNEL, channel);
        intent.putExtra(PrayerAlertReceiver.EXTRA_SOUND, soundTrack);

        PendingIntent pi = PendingIntent.getBroadcast(
            ctx,
            id,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );

        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                if (am.canScheduleExactAlarms()) {
                    am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, timestampMs, pi);
                } else {
                    am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, timestampMs, pi);
                }
            } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, timestampMs, pi);
            } else {
                am.setExact(AlarmManager.RTC_WAKEUP, timestampMs, pi);
            }
        } catch (SecurityException e) {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, timestampMs, pi);
            } else {
                am.set(AlarmManager.RTC_WAKEUP, timestampMs, pi);
            }
        }
    }

    private static void cancelSingleId(Context ctx, AlarmManager am, int id) {
        Intent intent = new Intent(ctx, PrayerAlertReceiver.class);
        PendingIntent pi = PendingIntent.getBroadcast(
            ctx,
            id,
            intent,
            PendingIntent.FLAG_NO_CREATE | PendingIntent.FLAG_IMMUTABLE
        );
        if (pi != null) {
            am.cancel(pi);
            pi.cancel();
        }
    }

    private static void cancelExistingAlarms(Context ctx) {
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        SharedPreferences prefs = ctx.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String rawIds = prefs.getString(KEY_ALERT_IDS, "[]");
        try {
            JSONArray ids = new JSONArray(rawIds);
            for (int i = 0; i < ids.length(); i++) {
                cancelSingleId(ctx, am, ids.getInt(i));
            }
        } catch (JSONException ignored) {
        }
        // Also sweep any legacy sequential PendingIntent slots from earlier versions
        for (int legacyId = 7100; legacyId <= 7120; legacyId++) {
            cancelSingleId(ctx, am, legacyId);
        }
        for (int legacyKahfId = 7500; legacyKahfId <= 7505; legacyKahfId++) {
            cancelSingleId(ctx, am, legacyKahfId);
        }
    }

    private static void savePrefs(Context ctx, String alertsJson, String idsJson) {
        SharedPreferences prefs = ctx.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        prefs.edit()
            .putString(KEY_ALERTS_JSON, alertsJson)
            .putString(KEY_ALERT_IDS, idsJson)
            .apply();
    }
}
