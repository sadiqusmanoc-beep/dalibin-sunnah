package com.dalibinsunnah.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.media.AudioAttributes;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;

public class PrayerAlertReceiver extends BroadcastReceiver {

    public static final String EXTRA_ID = "alert_id";
    public static final String EXTRA_TITLE = "alert_title";
    public static final String EXTRA_BODY = "alert_body";
    public static final String EXTRA_CHANNEL = "alert_channel";
    public static final String EXTRA_SOUND = "alert_sound";

    public static final String KAHF_CHANNEL_ID = "dalibin_kahf_reminder_v1";

    @Override
    public void onReceive(Context context, Intent intent) {
        int id = intent.getIntExtra(EXTRA_ID, 7001);
        String title = intent.getStringExtra(EXTRA_TITLE);
        String body = intent.getStringExtra(EXTRA_BODY);
        String channelType = intent.getStringExtra(EXTRA_CHANNEL);
        String soundTrack = intent.getStringExtra(EXTRA_SOUND);

        if (title == null || title.isEmpty()) {
            title = "Ɗalibin Sunnah";
        }
        if (body == null || body.isEmpty()) {
            body = "Tunatarwar ibada daga manhajar Ɗalibin Sunnah.";
        }

        boolean isAdhan = "adhan".equals(channelType);
        String safeTrack = sanitizeTrack(soundTrack);

        showNotification(context, id, title, body, isAdhan, safeTrack);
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
        NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;

        String channelId = isAdhan ? ("dalibin_adhan_" + safeTrack + "_v1") : KAHF_CHANNEL_ID;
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
                String channelName = isAdhan
                    ? ("Kiran Sallah · Adhan (" + safeTrack.toUpperCase() + ")")
                    : "Tunatarwar Suratul Kahf (Juma’a)";
                channel = new NotificationChannel(
                    channelId,
                    channelName,
                    NotificationManager.IMPORTANCE_HIGH
                );
                channel.setDescription(
                    isAdhan
                        ? "Sanarwar lokacin sallah tare da sautin Adhan (aiki offline)."
                        : "Tunatarwar karatun Suratul Kahf duk ranar Juma’a."
                );
                channel.enableVibration(true);
                channel.enableLights(true);
                channel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
                AudioAttributes attrs = new AudioAttributes.Builder()
                    .setUsage(isAdhan ? AudioAttributes.USAGE_ALARM : AudioAttributes.USAGE_NOTIFICATION)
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
            .setContentIntent(contentIntent)
            .setVisibility(Notification.VISIBILITY_PUBLIC)
            .setCategory(isAdhan ? Notification.CATEGORY_ALARM : Notification.CATEGORY_REMINDER);

        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
            builder.setPriority(Notification.PRIORITY_HIGH);
            builder.setSound(soundUri);
            builder.setDefaults(Notification.DEFAULT_VIBRATE | Notification.DEFAULT_LIGHTS);
        }

        nm.notify(id, builder.build());
    }
}
