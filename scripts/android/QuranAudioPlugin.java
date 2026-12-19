package com.dalibinsunnah.app;

import android.Manifest;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "QuranAudio")
public class QuranAudioPlugin extends Plugin {

    private static final int REQ_NOTIFICATIONS = 9001;

    @Override
    public void load() {
        super.load();
        QuranAudioService.setListener(new QuranAudioService.ServiceListener() {
            @Override
            public void onStateChanged(
                boolean isPlaying,
                boolean isBuffering,
                double currentTime,
                double duration
            ) {
                JSObject payload = new JSObject();
                payload.put("isPlaying", isPlaying);
                payload.put("isBuffering", isBuffering);
                payload.put("currentTime", currentTime);
                payload.put("duration", duration);
                notifyListeners("stateChange", payload);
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
    public void play(PluginCall call) {
        String url = call.getString("url", "");
        String title = call.getString("title", "Noble Qur'an");
        String artist = call.getString("artist", "Dalibin Sunnah");
        String album = call.getString("album", "Dalibin Sunnah · Noble Qur'an");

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
        dispatchServiceAction(intent, true);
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
