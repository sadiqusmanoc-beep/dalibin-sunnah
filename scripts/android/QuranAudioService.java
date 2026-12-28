package com.dalibinsunnah.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.drawable.Drawable;
import android.graphics.drawable.Icon;
import android.media.AudioAttributes;
import android.media.AudioFocusRequest;
import android.media.AudioManager;
import android.media.MediaMetadata;
import android.media.MediaPlayer;
import android.media.PlaybackParams;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.net.wifi.WifiManager;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Collections;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;

public class QuranAudioService extends Service {

    public static final String ACTION_PLAY_URL = "com.dalibinsunnah.app.action.PLAY_URL";
    public static final String ACTION_SET_REPEAT = "com.dalibinsunnah.app.action.SET_REPEAT";
    public static final String ACTION_SET_SPEED = "com.dalibinsunnah.app.action.SET_SPEED";
    public static final String ACTION_TOGGLE = "com.dalibinsunnah.app.action.TOGGLE";
    public static final String ACTION_PAUSE = "com.dalibinsunnah.app.action.PAUSE";
    public static final String ACTION_RESUME = "com.dalibinsunnah.app.action.RESUME";
    public static final String ACTION_NEXT = "com.dalibinsunnah.app.action.NEXT";
    public static final String ACTION_PREV = "com.dalibinsunnah.app.action.PREV";
    public static final String ACTION_SEEK = "com.dalibinsunnah.app.action.SEEK";
    public static final String ACTION_STOP = "com.dalibinsunnah.app.action.STOP";

    public static final String EXTRA_URL = "url";
    public static final String EXTRA_TITLE = "title";
    public static final String EXTRA_ARTIST = "artist";
    public static final String EXTRA_ALBUM = "album";
    public static final String EXTRA_SEEK_SECONDS = "seconds";
    public static final String EXTRA_SURAH_NUMBER = "surahNumber";
    public static final String EXTRA_RECITER_SERVER = "reciterServer";
    public static final String EXTRA_SURAH_NAMES = "surahNames";
    public static final String EXTRA_SURAH_URLS = "surahUrls";
    public static final String EXTRA_REPEAT = "repeat";
    public static final String EXTRA_SPEED = "speed";

    private static final String CHANNEL_ID = "dalibin_quran_playback";
    private static final int NOTIFICATION_ID = 4114;

    public interface ServiceListener {
        void onStateChanged(
            boolean isPlaying,
            boolean isBuffering,
            double currentTime,
            double duration,
            int surahNumber,
            String surahName
        );
        void onTrackChanged(int surahNumber, String surahName);
        void onEnded();
        void onNextRequested();
        void onPrevRequested();
        void onStopped();
        void onError(String message);
    }

    private static volatile ServiceListener activeListener;
    private static volatile QuranAudioService instance;

    public static void setListener(ServiceListener listener) {
        activeListener = listener;
        QuranAudioService current = instance;
        if (current != null && listener != null) {
            current.emitState();
        }
    }

    private MediaPlayer mediaPlayer;
    private MediaSession mediaSession;
    private AudioManager audioManager;
    private AudioFocusRequest audioFocusRequest;
    private WifiManager.WifiLock wifiLock;
    private Bitmap appLargeIcon;
    private final Set<String> activeDownloads = Collections.synchronizedSet(new HashSet<>());

    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private final Runnable progressTicker = new Runnable() {
        @Override
        public void run() {
            if (mediaPlayer != null && isPlaying) {
                emitState();
                updateMediaSessionPlaybackState();
                mainHandler.postDelayed(this, 500);
            }
        }
    };

    private String currentUrl = "";
    private String currentTitle = "Noble Qur'an";
    private String currentArtist = "Dalibin Sunnah";
    private String currentAlbum = "Dalibin Sunnah · Noble Qur'an";

    private int currentSurahNumber = 0;
    private String reciterServer = "";
    private String[] surahNames = new String[0];
    private String[] surahUrls = new String[0];
    private boolean repeatEnabled = false;
    private float playbackSpeed = 1.0f;

    private boolean isPrepared = false;
    private boolean isPlaying = false;
    private boolean isBuffering = false;
    private boolean pausedForFocusLoss = false;
    private boolean hasForegroundStarted = false;

    private final AudioManager.OnAudioFocusChangeListener focusListener = focusChange -> {
        switch (focusChange) {
            case AudioManager.AUDIOFOCUS_GAIN:
                if (mediaPlayer != null) {
                    mediaPlayer.setVolume(1.0f, 1.0f);
                    if (pausedForFocusLoss && isPrepared && !isPlaying) {
                        pausedForFocusLoss = false;
                        resumeInternal();
                    }
                }
                break;
            case AudioManager.AUDIOFOCUS_LOSS_TRANSIENT:
                if (isPlaying) {
                    pausedForFocusLoss = true;
                    pauseInternal(false);
                }
                break;
            case AudioManager.AUDIOFOCUS_LOSS_TRANSIENT_CAN_DUCK:
                if (mediaPlayer != null && isPlaying) {
                    mediaPlayer.setVolume(0.25f, 0.25f);
                }
                break;
            case AudioManager.AUDIOFOCUS_LOSS:
                pausedForFocusLoss = false;
                pauseInternal(true);
                break;
        }
    };

    @Override
    public void onCreate() {
        super.onCreate();
        instance = this;
        audioManager = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
        appLargeIcon = loadAppIconBitmap();
        createNotificationChannel();
        initMediaSession();
    }

    private Bitmap loadAppIconBitmap() {
        try {
            Drawable drawable = getApplicationInfo().loadIcon(getPackageManager());
            if (drawable == null) return null;
            int size = 192;
            Bitmap bitmap = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888);
            Canvas canvas = new Canvas(bitmap);
            drawable.setBounds(0, 0, size, size);
            drawable.draw(canvas);
            return bitmap;
        } catch (Exception ignored) {
            return null;
        }
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent == null || intent.getAction() == null) {
            return START_NOT_STICKY;
        }

        String action = intent.getAction();
        switch (action) {
            case ACTION_PLAY_URL: {
                String url = intent.getStringExtra(EXTRA_URL);
                String title = intent.getStringExtra(EXTRA_TITLE);
                String artist = intent.getStringExtra(EXTRA_ARTIST);
                String album = intent.getStringExtra(EXTRA_ALBUM);
                int surahNum = intent.getIntExtra(EXTRA_SURAH_NUMBER, 0);
                String server = intent.getStringExtra(EXTRA_RECITER_SERVER);
                String[] names = intent.getStringArrayExtra(EXTRA_SURAH_NAMES);
                String[] urls = intent.getStringArrayExtra(EXTRA_SURAH_URLS);

                if (intent.hasExtra(EXTRA_REPEAT)) {
                    repeatEnabled = intent.getBooleanExtra(EXTRA_REPEAT, false);
                }
                if (intent.hasExtra(EXTRA_SPEED)) {
                    playbackSpeed = clampSpeed(intent.getFloatExtra(EXTRA_SPEED, 1.0f));
                }
                if (surahNum > 0) currentSurahNumber = surahNum;
                if (server != null && !server.isEmpty()) reciterServer = server;
                if (names != null && names.length > 0) surahNames = names;
                if (urls != null) surahUrls = urls;

                if (title != null && !title.isEmpty()) currentTitle = title;
                if (artist != null && !artist.isEmpty()) currentArtist = artist;
                if (album != null && !album.isEmpty()) currentAlbum = album;
                if (url != null && !url.isEmpty()) {
                    startUrl(url);
                }
                break;
            }
            case ACTION_SET_REPEAT:
                repeatEnabled = intent.getBooleanExtra(EXTRA_REPEAT, false);
                if (mediaPlayer != null && isPrepared) {
                    try {
                        mediaPlayer.setLooping(repeatEnabled);
                    } catch (IllegalStateException ignored) {
                    }
                }
                break;
            case ACTION_SET_SPEED:
                playbackSpeed = clampSpeed(intent.getFloatExtra(EXTRA_SPEED, 1.0f));
                applyPlaybackSpeed();
                updateMediaSessionPlaybackState();
                break;
            case ACTION_TOGGLE:
                if (isPlaying) {
                    pauseInternal(true);
                } else {
                    resumeInternal();
                }
                break;
            case ACTION_PAUSE:
                pauseInternal(true);
                break;
            case ACTION_RESUME:
                resumeInternal();
                break;
            case ACTION_NEXT:
                if (!playRelativeSurah(1) && activeListener != null) {
                    activeListener.onNextRequested();
                }
                break;
            case ACTION_PREV:
                if (!playRelativeSurah(-1) && activeListener != null) {
                    activeListener.onPrevRequested();
                }
                break;
            case ACTION_SEEK: {
                double seconds = intent.getDoubleExtra(EXTRA_SEEK_SECONDS, 0.0);
                seekToSeconds(seconds);
                break;
            }
            case ACTION_STOP:
                stopPlaybackAndSelf();
                break;
        }

        return START_NOT_STICKY;
    }

    private float clampSpeed(float raw) {
        if (Float.isNaN(raw) || raw < 0.5f) return 0.75f;
        if (raw > 2.5f) return 2.0f;
        return raw;
    }

    private String getSurahNameByNumber(int surahNum) {
        if (surahNames != null && surahNum >= 1 && surahNum <= surahNames.length) {
            return surahNames[surahNum - 1];
        }
        return "Surah " + surahNum;
    }

    private boolean playRelativeSurah(int delta) {
        if (currentSurahNumber <= 0) {
            return false;
        }
        boolean hasCustomUrls = surahUrls != null && surahUrls.length > 0;
        if (!hasCustomUrls && (reciterServer == null || reciterServer.isEmpty())) {
            return false;
        }

        int candidate = currentSurahNumber + delta;
        String nextUrl = null;
        while (candidate >= 1 && candidate <= 114) {
            if (hasCustomUrls) {
                if (candidate - 1 < surahUrls.length) {
                    String mapped = surahUrls[candidate - 1];
                    if (mapped != null && !mapped.isEmpty()) {
                        nextUrl = mapped;
                        break;
                    }
                }
                candidate += delta;
            } else {
                String padded = String.format(Locale.US, "%03d", candidate);
                nextUrl = reciterServer + padded + ".mp3";
                break;
            }
        }

        if (nextUrl == null || candidate < 1 || candidate > 114) {
            return false;
        }

        currentSurahNumber = candidate;
        String name = getSurahNameByNumber(candidate);
        currentTitle = name.startsWith("Surah ") ? name : ("Surah " + name);
        if (activeListener != null) {
            activeListener.onTrackChanged(candidate, name);
        }
        startUrl(nextUrl);
        return true;
    }

    private void applyPlaybackSpeed() {
        if (mediaPlayer == null || !isPrepared) return;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            try {
                PlaybackParams params = mediaPlayer.getPlaybackParams();
                params.setSpeed(playbackSpeed);
                if (!isPlaying) {
                    params.setPitch(1.0f);
                }
                mediaPlayer.setPlaybackParams(params);
                if (!isPlaying) {
                    mediaPlayer.pause();
                }
            } catch (Exception ignored) {
                // Ignore unsupported speed devices
            }
        }
    }

    @Override
    public void onTaskRemoved(Intent rootIntent) {
        stopPlaybackAndSelf();
        super.onTaskRemoved(rootIntent);
    }

    private void createNotificationChannel() {
        NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null && Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(
                CHANNEL_ID,
                "Ɗalibin Sunnah · Karatun Alƙur’ani",
                NotificationManager.IMPORTANCE_LOW
            );
            channel.setDescription("Karatun Alƙur’ani na bango daga manhajar Ɗalibin Sunnah");
            channel.setShowBadge(false);
            channel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            nm.createNotificationChannel(channel);
        }
    }

    private void initMediaSession() {
        mediaSession = new MediaSession(this, "DalibinQuranSession");
        mediaSession.setCallback(new MediaSession.Callback() {
            @Override
            public void onPlay() {
                resumeInternal();
            }

            @Override
            public void onPause() {
                pauseInternal(true);
            }

            @Override
            public void onSkipToNext() {
                if (!playRelativeSurah(1) && activeListener != null) {
                    activeListener.onNextRequested();
                }
            }

            @Override
            public void onSkipToPrevious() {
                if (!playRelativeSurah(-1) && activeListener != null) {
                    activeListener.onPrevRequested();
                }
            }

            @Override
            public void onSeekTo(long pos) {
                seekToSeconds(pos / 1000.0);
            }

            @Override
            public void onStop() {
                stopPlaybackAndSelf();
            }
        });
        mediaSession.setActive(true);
    }

    private void startUrl(String url) {
        currentUrl = url;
        isPrepared = false;
        isPlaying = false;
        isBuffering = true;
        pausedForFocusLoss = false;

        mainHandler.removeCallbacks(progressTicker);
        ensureForegroundNotification();
        updateMediaSessionMetadata(0);
        updateMediaSessionPlaybackState();
        emitState();

        File cachedFile = getCachedAudioFile(url);
        boolean playFromCache = cachedFile.exists() && cachedFile.length() > 16384L;
        String playbackSource = playFromCache ? cachedFile.getAbsolutePath() : url;

        releasePlayerOnly();
        requestFocus();
        if (!playFromCache) {
            acquireWifiLock();
            if (url.startsWith("https://")) {
                cacheAudioInBackground(url, cachedFile);
            }
        }

        mediaPlayer = new MediaPlayer();
        mediaPlayer.setAudioAttributes(
            new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_MEDIA)
                .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                .build()
        );
        mediaPlayer.setWakeMode(getApplicationContext(), PowerManager.PARTIAL_WAKE_LOCK);

        mediaPlayer.setOnPreparedListener(mp -> {
            isPrepared = true;
            isBuffering = false;
            isPlaying = true;
            mp.setLooping(repeatEnabled);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M && Math.abs(playbackSpeed - 1.0f) > 0.01f) {
                try {
                    PlaybackParams params = mp.getPlaybackParams();
                    params.setSpeed(playbackSpeed);
                    mp.setPlaybackParams(params);
                } catch (Exception ignored) {
                }
            }
            mp.start();
            updateMediaSessionMetadata(mp.getDuration());
            updateMediaSessionPlaybackState();
            updateNotification();
            emitState();
            mainHandler.removeCallbacks(progressTicker);
            mainHandler.post(progressTicker);
        });

        mediaPlayer.setOnInfoListener((mp, what, extra) -> {
            if (what == MediaPlayer.MEDIA_INFO_BUFFERING_START) {
                isBuffering = true;
                updateMediaSessionPlaybackState();
                emitState();
            } else if (what == MediaPlayer.MEDIA_INFO_BUFFERING_END) {
                isBuffering = false;
                updateMediaSessionPlaybackState();
                emitState();
            }
            return false;
        });

        mediaPlayer.setOnCompletionListener(mp -> {
            if (repeatEnabled) {
                try {
                    mp.seekTo(0);
                    mp.start();
                    isPlaying = true;
                    isBuffering = false;
                    updateMediaSessionPlaybackState();
                    emitState();
                    mainHandler.removeCallbacks(progressTicker);
                    mainHandler.post(progressTicker);
                    return;
                } catch (IllegalStateException ignored) {
                }
            }

            // Advance natively to the next Surah even when WebView is suspended / screen off
            if (playRelativeSurah(1)) {
                return;
            }

            isPlaying = false;
            isBuffering = false;
            mainHandler.removeCallbacks(progressTicker);
            updateMediaSessionPlaybackState();
            updateNotification();
            if (activeListener != null) {
                activeListener.onEnded();
            }
        });

        mediaPlayer.setOnErrorListener((mp, what, extra) -> {
            isPrepared = false;
            isPlaying = false;
            isBuffering = false;
            mainHandler.removeCallbacks(progressTicker);
            updateMediaSessionPlaybackState();
            updateNotification();
            if (activeListener != null) {
                activeListener.onError("Unable to stream audio right now. Please tap Play again.");
            }
            return true;
        });

        try {
            mediaPlayer.setDataSource(playbackSource);
            mediaPlayer.prepareAsync();
        } catch (IOException | IllegalStateException e) {
            isBuffering = false;
            isPlaying = false;
            if (activeListener != null) {
                activeListener.onError("Unable to start recitation stream.");
            }
        }
    }

    private File getCachedAudioFile(String url) {
        File cacheDir = new File(getFilesDir(), "quran_audio");
        if (!cacheDir.exists()) {
            cacheDir.mkdirs();
        }
        String hashHex = String.format(Locale.US, "%08x", url.hashCode());
        return new File(cacheDir, "surah_" + hashHex + ".mp3");
    }

    private void cacheAudioInBackground(final String urlStr, final File targetFile) {
        if (targetFile.exists() || !activeDownloads.add(urlStr)) {
            return;
        }
        new Thread(() -> {
            File tmpFile = new File(targetFile.getParentFile(), targetFile.getName() + ".tmp");
            HttpURLConnection conn = null;
            InputStream in = null;
            FileOutputStream out = null;
            boolean success = false;
            try {
                URL url = new URL(urlStr);
                conn = (HttpURLConnection) url.openConnection();
                conn.setConnectTimeout(10000);
                conn.setReadTimeout(25000);
                conn.setInstanceFollowRedirects(true);
                conn.connect();
                if (conn.getResponseCode() == HttpURLConnection.HTTP_OK) {
                    in = conn.getInputStream();
                    out = new FileOutputStream(tmpFile);
                    byte[] buffer = new byte[8192];
                    int bytesRead;
                    long total = 0L;
                    while ((bytesRead = in.read(buffer)) != -1) {
                        out.write(buffer, 0, bytesRead);
                        total += bytesRead;
                    }
                    out.flush();
                    out.close();
                    out = null;
                    if (total > 16384L) {
                        success = tmpFile.renameTo(targetFile);
                    }
                }
            } catch (Exception ignored) {
                // Silent best-effort offline cache
            } finally {
                if (in != null) {
                    try {
                        in.close();
                    } catch (Exception ignored) {
                    }
                }
                if (out != null) {
                    try {
                        out.close();
                    } catch (Exception ignored) {
                    }
                }
                if (conn != null) {
                    try {
                        conn.disconnect();
                    } catch (Exception ignored) {
                    }
                }
                if (!success && tmpFile.exists()) {
                    tmpFile.delete();
                }
                activeDownloads.remove(urlStr);
            }
        }).start();
    }

    private void resumeInternal() {
        if (mediaPlayer != null && isPrepared) {
            if (!isPlaying) {
                requestFocus();
                acquireWifiLock();
                mediaPlayer.start();
                isPlaying = true;
                isBuffering = false;
                ensureForegroundNotification();
                updateMediaSessionPlaybackState();
                updateNotification();
                emitState();
                mainHandler.removeCallbacks(progressTicker);
                mainHandler.post(progressTicker);
            }
        } else if (!currentUrl.isEmpty() && !isBuffering) {
            startUrl(currentUrl);
        }
    }

    private void pauseInternal(boolean abandonFocus) {
        if (mediaPlayer != null && isPrepared && mediaPlayer.isPlaying()) {
            mediaPlayer.pause();
        }
        isPlaying = false;
        isBuffering = false;
        mainHandler.removeCallbacks(progressTicker);
        if (abandonFocus) {
            abandonAudioFocus();
            releaseWifiLock();
        }
        updateMediaSessionPlaybackState();
        updateNotification();
        emitState();
    }

    private void seekToSeconds(double seconds) {
        if (mediaPlayer != null && isPrepared) {
            int durationMs = mediaPlayer.getDuration();
            int targetMs = (int) Math.max(0, Math.round(seconds * 1000.0));
            if (durationMs > 0) {
                targetMs = Math.min(durationMs, targetMs);
            }
            mediaPlayer.seekTo(targetMs);
            updateMediaSessionPlaybackState();
            emitState();
        }
    }

    private void stopPlaybackAndSelf() {
        mainHandler.removeCallbacks(progressTicker);
        isPrepared = false;
        isPlaying = false;
        isBuffering = false;
        releasePlayerOnly();
        abandonAudioFocus();
        releaseWifiLock();
        if (mediaSession != null) {
            mediaSession.setPlaybackState(
                new PlaybackState.Builder()
                    .setState(PlaybackState.STATE_STOPPED, 0, 1.0f)
                    .build()
            );
        }
        if (activeListener != null) {
            activeListener.onStopped();
        }
        NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        if (hasForegroundStarted) {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
                stopForeground(STOP_FOREGROUND_REMOVE);
            } else {
                stopForeground(true);
            }
            hasForegroundStarted = false;
        }
        if (nm != null) {
            nm.cancel(NOTIFICATION_ID);
        }
        stopSelf();
    }

    private void ensureForegroundNotification() {
        Notification notification = buildNotification();
        if (!hasForegroundStarted) {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                startForeground(
                    NOTIFICATION_ID,
                    notification,
                    ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK
                );
            } else {
                startForeground(NOTIFICATION_ID, notification);
            }
            hasForegroundStarted = true;
        } else {
            NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null) {
                nm.notify(NOTIFICATION_ID, notification);
            }
        }
    }

    private void updateNotification() {
        if (!hasForegroundStarted) return;
        NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) {
            nm.notify(NOTIFICATION_ID, buildNotification());
        }
    }

    private Notification buildNotification() {
        Intent launchIntent = getPackageManager().getLaunchIntentForPackage(getPackageName());
        if (launchIntent == null) {
            launchIntent = new Intent(this, MainActivity.class);
        }
        launchIntent.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent contentIntent = PendingIntent.getActivity(
            this,
            0,
            launchIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );

        PendingIntent prevPi = serviceActionPendingIntent(ACTION_PREV, 1);
        PendingIntent togglePi = serviceActionPendingIntent(ACTION_TOGGLE, 2);
        PendingIntent nextPi = serviceActionPendingIntent(ACTION_NEXT, 3);
        PendingIntent stopPi = serviceActionPendingIntent(ACTION_STOP, 4);

        Notification.Action prevAction = new Notification.Action.Builder(
            Icon.createWithResource(this, android.R.drawable.ic_media_previous),
            "Previous",
            prevPi
        ).build();

        Notification.Action playPauseAction = new Notification.Action.Builder(
            Icon.createWithResource(
                this,
                isPlaying ? android.R.drawable.ic_media_pause : android.R.drawable.ic_media_play
            ),
            isPlaying ? "Pause" : "Play",
            togglePi
        ).build();

        Notification.Action nextAction = new Notification.Action.Builder(
            Icon.createWithResource(this, android.R.drawable.ic_media_next),
            "Next",
            nextPi
        ).build();

        Notification.Action stopAction = new Notification.Action.Builder(
            Icon.createWithResource(this, android.R.drawable.ic_menu_close_clear_cancel),
            "Close",
            stopPi
        ).build();

        Notification.Builder builder = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
            ? new Notification.Builder(this, CHANNEL_ID)
            : new Notification.Builder(this);

        builder
            .setSmallIcon(R.drawable.ic_stat_dalibin)
            .setColor(0xFF081732)
            .setColorized(true)
            .setContentTitle(currentTitle)
            .setContentText(currentArtist)
            .setSubText("Ɗalibin Sunnah")
            .setContentIntent(contentIntent)
            .setDeleteIntent(stopPi)
            .setOngoing(isPlaying)
            .setOnlyAlertOnce(true)
            .setVisibility(Notification.VISIBILITY_PUBLIC)
            .addAction(prevAction)
            .addAction(playPauseAction)
            .addAction(nextAction)
            .addAction(stopAction);

        if (appLargeIcon != null) {
            builder.setLargeIcon(appLargeIcon);
        }

        if (mediaSession != null) {
            builder.setStyle(
                new Notification.MediaStyle()
                    .setMediaSession(mediaSession.getSessionToken())
                    .setShowActionsInCompactView(0, 1, 2)
            );
        }

        return builder.build();
    }

    private PendingIntent serviceActionPendingIntent(String action, int requestCode) {
        Intent intent = new Intent(this, QuranAudioService.class);
        intent.setAction(action);
        return PendingIntent.getService(
            this,
            requestCode,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
    }

    private void updateMediaSessionMetadata(long durationMs) {
        if (mediaSession == null) return;
        MediaMetadata.Builder meta = new MediaMetadata.Builder()
            .putString(MediaMetadata.METADATA_KEY_TITLE, currentTitle)
            .putString(MediaMetadata.METADATA_KEY_ARTIST, currentArtist)
            .putString(MediaMetadata.METADATA_KEY_ALBUM, currentAlbum);
        if (appLargeIcon != null) {
            meta.putBitmap(MediaMetadata.METADATA_KEY_ALBUM_ART, appLargeIcon);
            meta.putBitmap(MediaMetadata.METADATA_KEY_DISPLAY_ICON, appLargeIcon);
        }
        if (durationMs > 0) {
            meta.putLong(MediaMetadata.METADATA_KEY_DURATION, durationMs);
        }
        mediaSession.setMetadata(meta.build());
    }

    private void updateMediaSessionPlaybackState() {
        if (mediaSession == null) return;
        long pos = 0;
        if (mediaPlayer != null && isPrepared) {
            try {
                pos = mediaPlayer.getCurrentPosition();
            } catch (IllegalStateException ignored) {
                pos = 0;
            }
        }
        int state = isBuffering
            ? PlaybackState.STATE_BUFFERING
            : (isPlaying ? PlaybackState.STATE_PLAYING : PlaybackState.STATE_PAUSED);
        long actions =
            PlaybackState.ACTION_PLAY |
            PlaybackState.ACTION_PAUSE |
            PlaybackState.ACTION_PLAY_PAUSE |
            PlaybackState.ACTION_SKIP_TO_NEXT |
            PlaybackState.ACTION_SKIP_TO_PREVIOUS |
            PlaybackState.ACTION_SEEK_TO |
            PlaybackState.ACTION_STOP;
        mediaSession.setPlaybackState(
            new PlaybackState.Builder()
                .setActions(actions)
                .setState(state, pos, isPlaying ? playbackSpeed : 0.0f)
                .build()
        );
    }

    private void emitState() {
        if (activeListener == null) return;
        double currentSec = 0.0;
        double durationSec = 0.0;
        if (mediaPlayer != null && isPrepared) {
            try {
                currentSec = Math.max(0.0, mediaPlayer.getCurrentPosition() / 1000.0);
                int dur = mediaPlayer.getDuration();
                if (dur > 0) {
                    durationSec = dur / 1000.0;
                }
            } catch (IllegalStateException ignored) {
            }
        }
        activeListener.onStateChanged(
            isPlaying,
            isBuffering,
            currentSec,
            durationSec,
            currentSurahNumber,
            getSurahNameByNumber(currentSurahNumber)
        );
    }

    private void requestFocus() {
        if (audioManager == null) return;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            if (audioFocusRequest == null) {
                audioFocusRequest = new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN)
                    .setAudioAttributes(
                        new AudioAttributes.Builder()
                            .setUsage(AudioAttributes.USAGE_MEDIA)
                            .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                            .build()
                    )
                    .setOnAudioFocusChangeListener(focusListener)
                    .build();
            }
            audioManager.requestAudioFocus(audioFocusRequest);
        }
    }

    private void abandonAudioFocus() {
        if (audioManager == null) return;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && audioFocusRequest != null) {
            audioManager.abandonAudioFocusRequest(audioFocusRequest);
        }
    }

    private void acquireWifiLock() {
        if (wifiLock == null) {
            WifiManager wm = (WifiManager) getApplicationContext().getSystemService(Context.WIFI_SERVICE);
            if (wm != null) {
                wifiLock = wm.createWifiLock(WifiManager.WIFI_MODE_FULL_HIGH_PERF, "DalibinQuranWifiLock");
                wifiLock.setReferenceCounted(false);
            }
        }
        if (wifiLock != null && !wifiLock.isHeld()) {
            wifiLock.acquire();
        }
    }

    private void releaseWifiLock() {
        if (wifiLock != null && wifiLock.isHeld()) {
            wifiLock.release();
        }
    }

    private void releasePlayerOnly() {
        if (mediaPlayer != null) {
            try {
                mediaPlayer.reset();
                mediaPlayer.release();
            } catch (Exception ignored) {
            }
            mediaPlayer = null;
        }
    }

    @Override
    public void onDestroy() {
        mainHandler.removeCallbacks(progressTicker);
        releasePlayerOnly();
        abandonAudioFocus();
        releaseWifiLock();
        if (mediaSession != null) {
            mediaSession.setActive(false);
            mediaSession.release();
            mediaSession = null;
        }
        if (instance == this) {
            instance = null;
        }
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
}
