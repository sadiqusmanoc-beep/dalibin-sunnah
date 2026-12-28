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
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.net.Uri;
import android.net.wifi.WifiManager;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import androidx.media3.common.C;
import androidx.media3.common.MediaItem;
import androidx.media3.common.PlaybackException;
import androidx.media3.common.PlaybackParameters;
import androidx.media3.common.Player;
import androidx.media3.datasource.DefaultDataSource;
import androidx.media3.datasource.DefaultHttpDataSource;
import androidx.media3.exoplayer.DefaultLoadControl;
import androidx.media3.exoplayer.ExoPlayer;
import androidx.media3.exoplayer.source.DefaultMediaSourceFactory;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Collections;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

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
    public static final String ACTION_OPEN_PLAYING_QURAN = "com.dalibinsunnah.app.OPEN_PLAYING_QURAN";
    public static final String EXTRA_OPEN_PLAYING_QURAN = "openPlayingQuran";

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

    public static class PlaybackSnapshot {
        public final int surahNumber;
        public final String surahName;
        public final double currentTime;
        public final double duration;
        public final boolean isPlaying;

        public PlaybackSnapshot(
            int surahNumber,
            String surahName,
            double currentTime,
            double duration,
            boolean isPlaying
        ) {
            this.surahNumber = surahNumber;
            this.surahName = surahName;
            this.currentTime = currentTime;
            this.duration = duration;
            this.isPlaying = isPlaying;
        }
    }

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

    private static volatile int snapshotSurahNumber = 0;
    private static volatile String snapshotSurahName = "";
    private static volatile double snapshotCurrentTimeSec = 0.0;
    private static volatile double snapshotDurationSec = 0.0;
    private static volatile boolean snapshotIsPlaying = false;

    private static final ConcurrentHashMap<String, String> resolvedRedirectCache = new ConcurrentHashMap<>();
    private static final Set<String> activePrewarms = Collections.synchronizedSet(new HashSet<>());
    private static final ExecutorService prewarmExecutor = Executors.newFixedThreadPool(2);

    public static PlaybackSnapshot getActivePlaybackSnapshot() {
        return new PlaybackSnapshot(
            snapshotSurahNumber,
            snapshotSurahName,
            snapshotCurrentTimeSec,
            snapshotDurationSec,
            snapshotIsPlaying
        );
    }

    public static void prewarmUrlAsync(final String rawUrl) {
        if (rawUrl == null || !rawUrl.startsWith("https://")) return;
        if (resolvedRedirectCache.containsKey(rawUrl)) return;
        if (!activePrewarms.add(rawUrl)) return;

        prewarmExecutor.execute(() -> {
            try {
                String current = rawUrl;
                for (int hop = 0; hop < 5; hop++) {
                    HttpURLConnection conn = null;
                    try {
                        URL urlObj = new URL(current);
                        conn = (HttpURLConnection) urlObj.openConnection();
                        conn.setRequestMethod("HEAD");
                        conn.setConnectTimeout(4500);
                        conn.setReadTimeout(4500);
                        conn.setInstanceFollowRedirects(false);
                        conn.setRequestProperty("User-Agent", "DalibinSunnah/2.0");
                        int code = conn.getResponseCode();

                        if (
                            code == HttpURLConnection.HTTP_MOVED_PERM ||
                            code == HttpURLConnection.HTTP_MOVED_TEMP ||
                            code == HttpURLConnection.HTTP_SEE_OTHER ||
                            code == 307 ||
                            code == 308
                        ) {
                            String location = conn.getHeaderField("Location");
                            if (location == null || location.isEmpty()) break;
                            URL nextUrl = new URL(urlObj, location);
                            current = nextUrl.toString();
                            continue;
                        }

                        if (code == 405 || code == 501) {
                            // Server dislikes HEAD; do tiny 1-byte Range GET to resolve final host + warm TLS
                            conn.disconnect();
                            HttpURLConnection rangeConn = (HttpURLConnection) urlObj.openConnection();
                            rangeConn.setRequestMethod("GET");
                            rangeConn.setConnectTimeout(4500);
                            rangeConn.setReadTimeout(4500);
                            rangeConn.setInstanceFollowRedirects(true);
                            rangeConn.setRequestProperty("Range", "bytes=0-1");
                            rangeConn.setRequestProperty("User-Agent", "DalibinSunnah/2.0");
                            int rangeCode = rangeConn.getResponseCode();
                            String finalRangeUrl = rangeConn.getURL().toString();
                            if ((rangeCode == 200 || rangeCode == 206) && finalRangeUrl.startsWith("https://")) {
                                resolvedRedirectCache.put(rawUrl, finalRangeUrl);
                            }
                            rangeConn.disconnect();
                            break;
                        }

                        if (code == HttpURLConnection.HTTP_OK || code == 206) {
                            if (current.startsWith("https://")) {
                                resolvedRedirectCache.put(rawUrl, current);
                            }
                        }
                        break;
                    } finally {
                        if (conn != null) {
                            try {
                                conn.disconnect();
                            } catch (Exception ignored) {
                            }
                        }
                    }
                }
            } catch (Exception ignored) {
                // Silent best-effort prewarm
            } finally {
                activePrewarms.remove(rawUrl);
            }
        });
    }

    public static void setListener(ServiceListener listener) {
        activeListener = listener;
        QuranAudioService current = instance;
        if (current != null && listener != null) {
            current.mainHandler.post(current::emitState);
        }
    }

    private ExoPlayer exoPlayer;
    private MediaSession mediaSession;
    private AudioManager audioManager;
    private AudioFocusRequest audioFocusRequest;
    private WifiManager.WifiLock wifiLock;
    private Bitmap appLargeIcon;
    private final Set<String> activeDownloads = Collections.synchronizedSet(new HashSet<>());
    private volatile long downloadGeneration = 0L;

    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private Runnable deferredCacheRunnable;

    private final Runnable progressTicker = new Runnable() {
        @Override
        public void run() {
            if (exoPlayer != null && isPlaying) {
                emitState();
                updateMediaSessionPlaybackState();
                mainHandler.postDelayed(this, 450);
            }
        }
    };

    private String currentUrl = "";
    private String currentTitle = "Noble Qur'an";
    private String currentArtist = "Ɗalibin Sunnah";
    private String currentAlbum = "Ɗalibin Sunnah · Noble Qur’an";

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
    private boolean userRequestedPlay = false;

    private final AudioManager.OnAudioFocusChangeListener focusListener = focusChange -> {
        switch (focusChange) {
            case AudioManager.AUDIOFOCUS_GAIN:
                if (exoPlayer != null) {
                    exoPlayer.setVolume(1.0f);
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
                if (exoPlayer != null && isPlaying) {
                    exoPlayer.setVolume(0.25f);
                }
                break;
            case AudioManager.AUDIOFOCUS_LOSS:
                pausedForFocusLoss = false;
                pauseInternal(true);
                break;
        }
    };

    private final Player.Listener playerListener = new Player.Listener() {
        @Override
        public void onPlaybackStateChanged(int playbackState) {
            if (playbackState == Player.STATE_BUFFERING) {
                isBuffering = userRequestedPlay;
                updateMediaSessionPlaybackState();
                emitState();
            } else if (playbackState == Player.STATE_READY) {
                isPrepared = true;
                isBuffering = false;
                isPlaying = exoPlayer != null && exoPlayer.isPlaying();
                long durMs = exoPlayer != null ? exoPlayer.getDuration() : C.TIME_UNSET;
                if (durMs != C.TIME_UNSET && durMs > 0) {
                    updateMediaSessionMetadata(durMs);
                }
                updateMediaSessionPlaybackState();
                updateNotification();
                emitState();
                if (isPlaying) {
                    mainHandler.removeCallbacks(progressTicker);
                    mainHandler.post(progressTicker);
                    scheduleDeferredCache();
                }
            } else if (playbackState == Player.STATE_ENDED) {
                cancelDeferredCache();
                if (repeatEnabled && exoPlayer != null) {
                    exoPlayer.seekTo(0);
                    exoPlayer.play();
                    return;
                }
                if (playRelativeSurah(1)) {
                    return;
                }
                userRequestedPlay = false;
                isPlaying = false;
                isBuffering = false;
                mainHandler.removeCallbacks(progressTicker);
                updateMediaSessionPlaybackState();
                updateNotification();
                emitState();
                if (activeListener != null) {
                    activeListener.onEnded();
                }
            }
        }

        @Override
        public void onIsPlayingChanged(boolean playing) {
            isPlaying = playing;
            if (playing) {
                isBuffering = false;
                mainHandler.removeCallbacks(progressTicker);
                mainHandler.post(progressTicker);
                scheduleDeferredCache();
            } else {
                mainHandler.removeCallbacks(progressTicker);
            }
            updateMediaSessionPlaybackState();
            updateNotification();
            emitState();
        }

        @Override
        public void onPlayerError(PlaybackException error) {
            cancelDeferredCache();
            userRequestedPlay = false;
            isPrepared = false;
            isPlaying = false;
            isBuffering = false;
            mainHandler.removeCallbacks(progressTicker);
            updateMediaSessionPlaybackState();
            updateNotification();
            emitState();
            if (activeListener != null) {
                activeListener.onError("Unable to stream audio right now. Please tap Play again.");
            }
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
        initExoPlayer();
    }

    private void initExoPlayer() {
        if (exoPlayer != null) return;

        DefaultHttpDataSource.Factory httpFactory = new DefaultHttpDataSource.Factory()
            .setAllowCrossProtocolRedirects(true)
            .setConnectTimeoutMs(8000)
            .setReadTimeoutMs(15000)
            .setUserAgent("DalibinSunnah/2.0");

        DefaultDataSource.Factory dataSourceFactory = new DefaultDataSource.Factory(this, httpFactory);

        // Aggressive fast-start buffer profile so playback begins nearly instantaneously on tap
        DefaultLoadControl loadControl = new DefaultLoadControl.Builder()
            .setBufferDurationsMs(
                2500,  // minBufferMs
                30000, // maxBufferMs
                350,   // bufferForPlaybackMs (starts immediately after ~0.35s buffered!)
                800    // bufferForPlaybackAfterRebufferMs
            )
            .setPrioritizeTimeOverSizeThresholds(true)
            .build();

        androidx.media3.common.AudioAttributes media3AudioAttrs =
            new androidx.media3.common.AudioAttributes.Builder()
                .setUsage(C.USAGE_MEDIA)
                .setContentType(C.AUDIO_CONTENT_TYPE_MUSIC)
                .build();

        exoPlayer = new ExoPlayer.Builder(this)
            .setMediaSourceFactory(new DefaultMediaSourceFactory(dataSourceFactory))
            .setLoadControl(loadControl)
            .build();

        // Preserve our custom AudioManager focus/ducking handler so volume ducking behaves seamlessly
        exoPlayer.setAudioAttributes(media3AudioAttrs, false);
        exoPlayer.setWakeMode(C.WAKE_MODE_NETWORK);
        exoPlayer.addListener(playerListener);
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
                if (exoPlayer != null) {
                    exoPlayer.setRepeatMode(repeatEnabled ? Player.REPEAT_MODE_ONE : Player.REPEAT_MODE_OFF);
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
        return surahNum > 0 ? ("Surah " + surahNum) : "";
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
        if (exoPlayer == null) return;
        try {
            exoPlayer.setPlaybackParameters(new PlaybackParameters(playbackSpeed));
        } catch (Exception ignored) {
            // Ignore unsupported speed devices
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

    private void cancelDeferredCache() {
        if (deferredCacheRunnable != null) {
            mainHandler.removeCallbacks(deferredCacheRunnable);
            deferredCacheRunnable = null;
        }
    }

    private void scheduleDeferredCache() {
        cancelDeferredCache();
        final String targetUrl = currentUrl;
        if (targetUrl == null || !targetUrl.startsWith("https://")) return;

        final File cachedFile = getCachedAudioFile(targetUrl);
        if (cachedFile.exists() && cachedFile.length() > 16384L) return;

        final long gen = downloadGeneration;
        deferredCacheRunnable = () -> {
            if (gen == downloadGeneration && isPlaying && targetUrl.equals(currentUrl)) {
                String resolved = resolvedRedirectCache.getOrDefault(targetUrl, targetUrl);
                cacheAudioInBackground(targetUrl, resolved, cachedFile, gen);
            }
        };
        // Wait 2.5s after smooth playback begins so initial stream bandwidth is 100% dedicated to audio
        mainHandler.postDelayed(deferredCacheRunnable, 2500L);
    }

    private void startUrl(String url) {
        currentUrl = url;
        downloadGeneration++;
        cancelDeferredCache();
        isPrepared = false;
        isPlaying = false;
        isBuffering = true;
        userRequestedPlay = true;
        pausedForFocusLoss = false;

        mainHandler.removeCallbacks(progressTicker);
        ensureForegroundNotification();
        updateMediaSessionMetadata(0);
        updateMediaSessionPlaybackState();
        emitState();

        initExoPlayer();
        requestFocus();

        File cachedFile = getCachedAudioFile(url);
        boolean playFromCache = cachedFile.exists() && cachedFile.length() > 16384L;
        if (!playFromCache) {
            acquireWifiLock();
        }

        Uri mediaUri;
        if (playFromCache) {
            mediaUri = Uri.fromFile(cachedFile);
        } else {
            String directUrl = resolvedRedirectCache.getOrDefault(url, url);
            mediaUri = Uri.parse(directUrl);
        }

        exoPlayer.stop();
        exoPlayer.clearMediaItems();
        exoPlayer.setVolume(1.0f);
        exoPlayer.setRepeatMode(repeatEnabled ? Player.REPEAT_MODE_ONE : Player.REPEAT_MODE_OFF);
        applyPlaybackSpeed();
        exoPlayer.setMediaItem(MediaItem.fromUri(mediaUri));
        exoPlayer.prepare();
        exoPlayer.play();
    }

    private File getCachedAudioFile(String url) {
        File cacheDir = new File(getFilesDir(), "quran_audio");
        if (!cacheDir.exists()) {
            cacheDir.mkdirs();
        }
        String hashHex = String.format(Locale.US, "%08x", url.hashCode());
        return new File(cacheDir, "surah_" + hashHex + ".mp3");
    }

    private void cacheAudioInBackground(
        final String originalUrl,
        final String resolvedUrl,
        final File targetFile,
        final long expectedGeneration
    ) {
        if (targetFile.exists() || !activeDownloads.add(originalUrl)) {
            return;
        }
        new Thread(() -> {
            File tmpFile = new File(targetFile.getParentFile(), targetFile.getName() + ".tmp");
            HttpURLConnection conn = null;
            InputStream in = null;
            FileOutputStream out = null;
            boolean success = false;
            try {
                URL url = new URL(resolvedUrl);
                conn = (HttpURLConnection) url.openConnection();
                conn.setConnectTimeout(10000);
                conn.setReadTimeout(25000);
                conn.setInstanceFollowRedirects(true);
                conn.setRequestProperty("User-Agent", "DalibinSunnah/2.0");
                conn.connect();
                if (conn.getResponseCode() == HttpURLConnection.HTTP_OK) {
                    in = conn.getInputStream();
                    out = new FileOutputStream(tmpFile);
                    byte[] buffer = new byte[16384];
                    int bytesRead;
                    long total = 0L;
                    while ((bytesRead = in.read(buffer)) != -1) {
                        if (downloadGeneration != expectedGeneration) {
                            break;
                        }
                        out.write(buffer, 0, bytesRead);
                        total += bytesRead;
                    }
                    out.flush();
                    out.close();
                    out = null;
                    if (downloadGeneration == expectedGeneration && total > 16384L) {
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
                activeDownloads.remove(originalUrl);
            }
        }).start();
    }

    private void resumeInternal() {
        if (exoPlayer != null && isPrepared) {
            userRequestedPlay = true;
            requestFocus();
            acquireWifiLock();
            exoPlayer.setVolume(1.0f);
            exoPlayer.play();
            isPlaying = true;
            isBuffering = false;
            ensureForegroundNotification();
            updateMediaSessionPlaybackState();
            updateNotification();
            emitState();
            mainHandler.removeCallbacks(progressTicker);
            mainHandler.post(progressTicker);
            scheduleDeferredCache();
        } else if (!currentUrl.isEmpty() && !isBuffering) {
            startUrl(currentUrl);
        }
    }

    private void pauseInternal(boolean abandonFocus) {
        userRequestedPlay = false;
        cancelDeferredCache();
        if (exoPlayer != null) {
            exoPlayer.pause();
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
        if (exoPlayer != null && isPrepared) {
            long durationMs = exoPlayer.getDuration();
            long targetMs = Math.max(0L, Math.round(seconds * 1000.0));
            if (durationMs != C.TIME_UNSET && durationMs > 0) {
                targetMs = Math.min(durationMs, targetMs);
            }
            exoPlayer.seekTo(targetMs);
            updateMediaSessionPlaybackState();
            emitState();
        }
    }

    private void stopPlaybackAndSelf() {
        downloadGeneration++;
        cancelDeferredCache();
        userRequestedPlay = false;
        mainHandler.removeCallbacks(progressTicker);
        isPrepared = false;
        isPlaying = false;
        isBuffering = false;
        if (exoPlayer != null) {
            exoPlayer.stop();
            exoPlayer.clearMediaItems();
        }
        abandonAudioFocus();
        releaseWifiLock();
        snapshotSurahNumber = 0;
        snapshotSurahName = "";
        snapshotCurrentTimeSec = 0.0;
        snapshotDurationSec = 0.0;
        snapshotIsPlaying = false;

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
        Intent launchIntent = new Intent(this, MainActivity.class);
        launchIntent.setAction(ACTION_OPEN_PLAYING_QURAN);
        launchIntent.putExtra(EXTRA_OPEN_PLAYING_QURAN, true);
        launchIntent.addFlags(
            Intent.FLAG_ACTIVITY_SINGLE_TOP |
            Intent.FLAG_ACTIVITY_CLEAR_TOP |
            Intent.FLAG_ACTIVITY_REORDER_TO_FRONT
        );

        PendingIntent contentIntent = PendingIntent.getActivity(
            this,
            NOTIFICATION_ID,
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
            .setShowWhen(false)
            .setContentTitle(currentTitle)
            .setContentText(currentArtist)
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
        if (exoPlayer != null && isPrepared) {
            pos = Math.max(0L, exoPlayer.getCurrentPosition());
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
        double currentSec = 0.0;
        double durationSec = 0.0;
        if (exoPlayer != null && isPrepared) {
            currentSec = Math.max(0.0, exoPlayer.getCurrentPosition() / 1000.0);
            long dur = exoPlayer.getDuration();
            if (dur != C.TIME_UNSET && dur > 0) {
                durationSec = dur / 1000.0;
            }
        }
        String sName = getSurahNameByNumber(currentSurahNumber);
        snapshotSurahNumber = currentSurahNumber;
        snapshotSurahName = sName;
        snapshotCurrentTimeSec = currentSec;
        snapshotDurationSec = durationSec;
        snapshotIsPlaying = isPlaying;

        if (activeListener == null) return;
        activeListener.onStateChanged(
            isPlaying,
            isBuffering,
            currentSec,
            durationSec,
            currentSurahNumber,
            sName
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
        if (exoPlayer != null) {
            try {
                exoPlayer.removeListener(playerListener);
                exoPlayer.release();
            } catch (Exception ignored) {
            }
            exoPlayer = null;
        }
    }

    @Override
    public void onDestroy() {
        cancelDeferredCache();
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
