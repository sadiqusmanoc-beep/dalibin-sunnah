package com.dalibinsunnah.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.media.AudioAttributes;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import org.json.JSONArray;
import org.json.JSONException;

public class PrayerAlertReceiver extends BroadcastReceiver {

    public static final String EXTRA_ID = "alert_id";
    public static final String EXTRA_ALERT_KEY = "alert_key";
    public static final String EXTRA_TRIGGER_AT = "alert_trigger_at";
    public static final String EXTRA_TITLE = "alert_title";
    public static final String EXTRA_BODY = "alert_body";
    public static final String EXTRA_CHANNEL = "alert_channel";
    public static final String EXTRA_SOUND = "alert_sound";

    public static final String KAHF_CHANNEL_ID = "dalibin_kahf_reminder_v1";
    public static final String PRAYER_SILENT_CHANNEL_ID = "dalibin_prayer_chime_v1";

    private static final String PREFS_NAME = "dalibin_prayer_alerts_prefs";
    private static final String KEY_FIRED_KEYS = "fired_alert_keys";
    private static final long MAX_PRAYER_EARLY_MS = 30_000L;
    private static final long MAX_PRAYER_LATE_MS = 4 * 60_000L;
    private static final long MAX_KAHF_EARLY_MS = 120_000L;
    private static final long MAX_KAHF_LATE_MS = 90 * 60_000L;

    @Override
    public void onReceive(Context context, Intent intent) {
        if (intent == null) return;

        int id = intent.getIntExtra(EXTRA_ID, 7001);
        String alertKey = intent.getStringExtra(EXTRA_ALERT_KEY);
        long triggerAtMs = intent.getLongExtra(EXTRA_TRIGGER_AT, 0L);
        String title = intent.getStringExtra(EXTRA_TITLE);
        String body = intent.getStringExtra(EXTRA_BODY);
        String channelType = intent.getStringExtra(EXTRA_CHANNEL);
        String soundTrack = intent.getStringExtra(EXTRA_SOUND);

        boolean isKahf = "kahf".equals(channelType);

        if (triggerAtMs > 0L) {
            long nowMs = System.currentTimeMillis();
            long earlyAllowance = isKahf ? MAX_KAHF_EARLY_MS : MAX_PRAYER_EARLY_MS;
            long lateAllowance = isKahf ? MAX_KAHF_LATE_MS : MAX_PRAYER_LATE_MS;
            if (nowMs < triggerAtMs - earlyAllowance) {
                return;
            }
            if (nowMs > triggerAtMs + lateAllowance) {
                markAlertFired(context, alertKey);
                return;
            }
        }

        if (alertKey != null && !alertKey.isEmpty() && hasAlertFired(context, alertKey)) {
            return;
        }
        markAlertFired(context, alertKey);

        if (title == null || title.isEmpty()) {
            title = "Ɗalibin Sunnah";
        }
        if (body == null || body.isEmpty()) {
            body = "Tunatarwar ibada daga manhajar Ɗalibin Sunnah.";
        }

        String safeChannel = normalizeChannel(channelType);
        String safeTrack = sanitizeTrack(soundTrack);

        showNotification(context, id, title, body, safeChannel, safeTrack);
    }

    public static synchronized boolean hasAlertFired(Context context, String alertKey) {
        if (alertKey == null || alertKey.isEmpty()) return false;
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String raw = prefs.getString(KEY_FIRED_KEYS, "[]");
        try {
            JSONArray arr = new JSONArray(raw);
            for (int i = 0; i < arr.length(); i++) {
                if (alertKey.equals(arr.optString(i))) {
                    return true;
                }
            }
        } catch (JSONException ignored) {
        }
        return false;
    }

    public static synchronized void markAlertFired(Context context, String alertKey) {
        if (alertKey == null || alertKey.isEmpty()) return;
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String raw = prefs.getString(KEY_FIRED_KEYS, "[]");
        JSONArray next = new JSONArray();
        try {
            JSONArray arr = new JSONArray(raw);
            int start = Math.max(0, arr.length() - 39);
            for (int i = start; i < arr.length(); i++) {
                String existing = arr.optString(i);
                if (alertKey.equals(existing)) {
                    return;
                }
                if (!existing.isEmpty()) {
                    next.put(existing);
                }
            }
        } catch (JSONException ignored) {
        }
        next.put(alertKey);
        prefs.edit().putString(KEY_FIRED_KEYS, next.toString()).apply();
    }

    private static String normalizeChannel(String channelType) {
        if ("adhan".equals(channelType)) return "adhan";
        if ("prayer_silent".equals(channelType)) return "prayer_silent";
        return "kahf";
    }

    private static String sanitizeTrack(String track) {
        if ("azan2".equals(track) || "azan3".equals(track) || "azan15".equals(track)) {
            return track;
        }
        return "azan1";
    }

    public static void showNotification(
        Context context,
        int id,
        String title,
        String body,
        boolean isAdhan,
        String safeTrack
    ) {
        showNotification(context, id, title, body, isAdhan ? "adhan" : "kahf", safeTrack);
    }

    public static void showNotification(
        Context context,
        int id,
        String title,
        String body,
        String channelType,
        String safeTrack
    ) {
        NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;

        boolean isAdhan = "adhan".equals(channelType);
        boolean isPrayerSilent = "prayer_silent".equals(channelType);

        String channelId;
        if (isAdhan) {
            channelId = "dalibin_adhan_" + safeTrack + "_v1";
        } else if (isPrayerSilent) {
            channelId = PRAYER_SILENT_CHANNEL_ID;
        } else {
            channelId = KAHF_CHANNEL_ID;
        }

        Uri soundUri = null;
        if (isAdhan) {
            int rawResId = context.getResources().getIdentifier(safeTrack, "raw", context.getPackageName());
            if (rawResId != 0) {
                soundUri = Uri.parse("android.resource://" + context.getPackageName() + "/" + rawResId);
            }
        }
        if (soundUri == null) {
            soundUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
        }

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = nm.getNotificationChannel(channelId);
            if (channel == null) {
                String channelName;
                String channelDesc;
                if (isAdhan) {
                    channelName = "Kiran Sallah · Adhan (" + safeTrack.toUpperCase() + ")";
                    channelDesc = "Sanarwar lokacin sallah tare da sautin Adhan (aiki offline).";
                } else if (isPrayerSilent) {
                    channelName = "Sanarwar Lokutan Sallah";
                    channelDesc = "Sanarwar shigar lokacin sallah ba tare da sautin Adhan ba.";
                } else {
                    channelName = "Tunatarwar Suratul Kahf (Juma’a)";
                    channelDesc = "Tunatarwar karatun Suratul Kahf duk ranar Juma’a.";
                }
                channel = new NotificationChannel(
                    channelId,
                    channelName,
                    NotificationManager.IMPORTANCE_HIGH
                );
                channel.setDescription(channelDesc);
                channel.enableVibration(true);
                channel.enableLights(true);
                channel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
                AudioAttributes attrs = new AudioAttributes.Builder()
                    .setUsage((isAdhan || isPrayerSilent) ? AudioAttributes.USAGE_ALARM : AudioAttributes.USAGE_NOTIFICATION)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                    .build();
                channel.setSound(soundUri, attrs);
                nm.createNotificationChannel(channel);
            }
        }

        Intent launchIntent = context.getPackageManager().getLaunchIntentForPackage(context.getPackageName());
        if (launchIntent == null) {
            launchIntent = new Intent(context, MainActivity.class);
        }
        launchIntent.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);

        PendingIntent contentIntent = PendingIntent.getActivity(
            context,
            id,
            launchIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );

        Notification.Builder builder = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
            ? new Notification.Builder(context, channelId)
            : new Notification.Builder(context);

        builder
            .setSmallIcon(R.drawable.ic_stat_dalibin)
            .setColor(0xFF081732)
            .setContentTitle(title)
            .setContentText(body)
            .setStyle(new Notification.BigTextStyle().bigText(body))
            .setSubText("Ɗalibin Sunnah")
            .setAutoCancel(true)
            .setOnlyAlertOnce(true)
            .setContentIntent(contentIntent)
            .setVisibility(Notification.VISIBILITY_PUBLIC)
            .setCategory((isAdhan || isPrayerSilent) ? Notification.CATEGORY_ALARM : Notification.CATEGORY_REMINDER);

        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
            builder.setPriority(Notification.PRIORITY_HIGH);
            builder.setSound(soundUri);
            builder.setDefaults(Notification.DEFAULT_VIBRATE | Notification.DEFAULT_LIGHTS);
        }

        nm.notify(id, builder.build());
    }
}
