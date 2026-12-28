package com.dalibinsunnah.app;

import android.Manifest;
import android.content.Intent;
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
import org.json.JSONException;

@CapacitorPlugin(name = "QuranAudio")
public class QuranAudioPlugin extends Plugin {

    private static final int REQ_NOTIFICATIONS = 9001;
    private volatile JSObject pendingNotificationTarget = null;

    @Override
    public void load() {
        super.load();
        QuranAudioService.setListener(new QuranAudioService.ServiceListener() {
            @Override
            public void onStateChanged(
                boolean isPlaying,
                boolean isBuffering,
                double currentTime,
                double duration,
                int surahNumber,
                String surahName
            ) {
                JSObject payload = new JSObject();
                payload.put("isPlaying", isPlaying);
                payload.put("isBuffering", isBuffering);
                payload.put("currentTime", currentTime);
                payload.put("duration", duration);
                if (surahNumber > 0) {
                    payload.put("surahNumber", surahNumber);
                    payload.put("surahName", surahName);
                }
                notifyListeners("stateChange", payload);
            }

            @Override
            public void onTrackChanged(int surahNumber, String surahName) {
                JSObject payload = new JSObject();
                payload.put("surahNumber", surahNumber);
                payload.put("surahName", surahName);
                notifyListeners("trackChanged", payload);
            }

            @Override
            public void onEnded() {
                notifyListeners("ended", new JSObject());
            }

            @Override
            public void onNextRequested() {
                notifyListeners("nextTrack", new JSObject());
            }

            @Override
            public void onPrevRequested() {
                notifyListeners("prevTrack", new JSObject());
            }

            @Override
            public void onStopped() {
                notifyListeners("stopped", new JSObject());
            }

            @Override
            public void onError(String message) {
                JSObject payload = new JSObject();
                payload.put("message", message);
                notifyListeners("error", payload);
            }
        });

        if (getActivity() != null) {
            handleLaunchOrNewIntent(getActivity().getIntent());
        }
    }

    @Override
    protected void handleOnNewIntent(Intent intent) {
        super.handleOnNewIntent(intent);
        handleLaunchOrNewIntent(intent);
    }

    private void handleLaunchOrNewIntent(Intent intent) {
        if (intent == null) return;
        boolean shouldOpen =
            QuranAudioService.ACTION_OPEN_PLAYING_QURAN.equals(intent.getAction()) ||
            intent.getBooleanExtra(QuranAudioService.EXTRA_OPEN_PLAYING_QURAN, false);

        if (!shouldOpen) return;

        // Clear extra so screen rotation does not re-trigger the jump
        intent.removeExtra(QuranAudioService.EXTRA_OPEN_PLAYING_QURAN);
        if (QuranAudioService.ACTION_OPEN_PLAYING_QURAN.equals(intent.getAction())) {
            intent.setAction(Intent.ACTION_MAIN);
        }

        QuranAudioService.PlaybackSnapshot snap = QuranAudioService.getActivePlaybackSnapshot();
        if (snap.surahNumber <= 0) return;

        JSObject payload = new JSObject();
        payload.put("surahNumber", snap.surahNumber);
        payload.put("surahName", snap.surahName);
        payload.put("currentTime", snap.currentTime);
        payload.put("duration", snap.duration);
        payload.put("isPlaying", snap.isPlaying);
        payload.put("token", System.currentTimeMillis());

        pendingNotificationTarget = payload;
        notifyListeners("notificationOpenSurah", payload);
    }

    @Override
    protected void handleOnDestroy() {
        QuranAudioService.setListener(null);
        super.handleOnDestroy();
    }

    private void ensureNotificationPermissionIfNeeded() {
        if (Build.VERSION.SDK_INT >= 33 && getActivity() != null) {
            if (
                ContextCompat.checkSelfPermission(
                    getContext(),
                    Manifest.permission.POST_NOTIFICATIONS
                ) != PackageManager.PERMISSION_GRANTED
            ) {
                ActivityCompat.requestPermissions(
                    getActivity(),
                    new String[] {Manifest.permission.POST_NOTIFICATIONS},
                    REQ_NOTIFICATIONS
                );
            }
        }
    }

    private void dispatchServiceAction(Intent intent, boolean foreground) {
        if (foreground && Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            getContext().startForegroundService(intent);
        } else {
            getContext().startService(intent);
        }
    }

    @PluginMethod
    public void prepareUrl(PluginCall call) {
        String url = call.getString("url", "");
        if (url != null && url.startsWith("https://")) {
            QuranAudioService.prewarmUrlAsync(url);
        }
        call.resolve();
    }

    @PluginMethod
    public void consumePendingNotificationTarget(PluginCall call) {
        JSObject target = pendingNotificationTarget;
        pendingNotificationTarget = null;
        if (target != null) {
            call.resolve(target);
        } else {
            JSObject empty = new JSObject();
            empty.put("surahNumber", 0);
            call.resolve(empty);
        }
    }

    @PluginMethod
    public void play(PluginCall call) {
        String url = call.getString("url", "");
        String title = call.getString("title", "Noble Qur'an");
        String artist = call.getString("artist", "Ɗalibin Sunnah");
        String album = call.getString("album", "Ɗalibin Sunnah · Noble Qur’an");
        Integer surahNumber = call.getInt("surahNumber", 0);
        String reciterServer = call.getString("reciterServer", "");
        Boolean repeat = call.getBoolean("repeat", false);
        Double playbackRate = call.getDouble("playbackRate", 1.0);
        JSArray surahNamesArr = call.getArray("surahNames");
        JSArray surahUrlsArr = call.getArray("surahUrls");

        if (url == null || url.isEmpty()) {
            call.reject("Missing audio URL");
            return;
        }

        ensureNotificationPermissionIfNeeded();

        Intent intent = new Intent(getContext(), QuranAudioService.class);
        intent.setAction(QuranAudioService.ACTION_PLAY_URL);
        intent.putExtra(QuranAudioService.EXTRA_URL, url);
        intent.putExtra(QuranAudioService.EXTRA_TITLE, title);
        intent.putExtra(QuranAudioService.EXTRA_ARTIST, artist);
        intent.putExtra(QuranAudioService.EXTRA_ALBUM, album);
        intent.putExtra(QuranAudioService.EXTRA_SURAH_NUMBER, surahNumber != null ? surahNumber : 0);
        intent.putExtra(QuranAudioService.EXTRA_RECITER_SERVER, reciterServer != null ? reciterServer : "");
        intent.putExtra(QuranAudioService.EXTRA_REPEAT, repeat != null && repeat);
        intent.putExtra(QuranAudioService.EXTRA_SPEED, playbackRate != null ? playbackRate.floatValue() : 1.0f);

        if (surahNamesArr != null) {
            String[] names = new String[surahNamesArr.length()];
            for (int i = 0; i < surahNamesArr.length(); i++) {
                try {
                    names[i] = surahNamesArr.getString(i);
                } catch (JSONException e) {
                    names[i] = "Surah " + (i + 1);
                }
            }
            intent.putExtra(QuranAudioService.EXTRA_SURAH_NAMES, names);
        }

        if (surahUrlsArr != null) {
            String[] urls = new String[surahUrlsArr.length()];
            for (int i = 0; i < surahUrlsArr.length(); i++) {
                try {
                    String item = surahUrlsArr.isNull(i) ? "" : surahUrlsArr.getString(i);
                    urls[i] = item != null ? item : "";
                } catch (JSONException e) {
                    urls[i] = "";
                }
            }
            intent.putExtra(QuranAudioService.EXTRA_SURAH_URLS, urls);
        } else {
            intent.putExtra(QuranAudioService.EXTRA_SURAH_URLS, new String[0]);
        }

        dispatchServiceAction(intent, true);
        call.resolve();
    }

    @PluginMethod
    public void setRepeatMode(PluginCall call) {
        Boolean repeat = call.getBoolean("repeat", false);
        Intent intent = new Intent(getContext(), QuranAudioService.class);
        intent.setAction(QuranAudioService.ACTION_SET_REPEAT);
        intent.putExtra(QuranAudioService.EXTRA_REPEAT, repeat != null && repeat);
        dispatchServiceAction(intent, false);
        call.resolve();
    }

    @PluginMethod
    public void setPlaybackRate(PluginCall call) {
        Double rate = call.getDouble("rate", 1.0);
        Intent intent = new Intent(getContext(), QuranAudioService.class);
        intent.setAction(QuranAudioService.ACTION_SET_SPEED);
        intent.putExtra(QuranAudioService.EXTRA_SPEED, rate != null ? rate.floatValue() : 1.0f);
        dispatchServiceAction(intent, false);
        call.resolve();
    }

    @PluginMethod
    public void togglePlayPause(PluginCall call) {
        Intent intent = new Intent(getContext(), QuranAudioService.class);
        intent.setAction(QuranAudioService.ACTION_TOGGLE);
        dispatchServiceAction(intent, false);
        call.resolve();
    }

    @PluginMethod
    public void pause(PluginCall call) {
        Intent intent = new Intent(getContext(), QuranAudioService.class);
        intent.setAction(QuranAudioService.ACTION_PAUSE);
        dispatchServiceAction(intent, false);
        call.resolve();
    }

    @PluginMethod
    public void resume(PluginCall call) {
        Intent intent = new Intent(getContext(), QuranAudioService.class);
        intent.setAction(QuranAudioService.ACTION_RESUME);
        dispatchServiceAction(intent, true);
        call.resolve();
    }

    @PluginMethod
    public void seekTo(PluginCall call) {
        Double seconds = call.getDouble("seconds", 0.0);
        Intent intent = new Intent(getContext(), QuranAudioService.class);
        intent.setAction(QuranAudioService.ACTION_SEEK);
        intent.putExtra(QuranAudioService.EXTRA_SEEK_SECONDS, seconds != null ? seconds : 0.0);
        dispatchServiceAction(intent, false);
        call.resolve();
    }

    @PluginMethod
    public void stop(PluginCall call) {
        Intent intent = new Intent(getContext(), QuranAudioService.class);
        intent.setAction(QuranAudioService.ACTION_STOP);
        getContext().startService(intent);
        call.resolve();
    }
}
