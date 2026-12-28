import fs from 'fs';
import path from 'path';

const root = process.cwd();
const isPostAssets = process.argv.includes('--post-assets');

const packagePath = path.join(
  root,
  'android',
  'app',
  'src',
  'main',
  'java',
  'com',
  'dalibinsunnah',
  'app',
);

const resDir = path.join(root, 'android', 'app', 'src', 'main', 'res');

function writeLaunchThemesAndNotificationIcon() {
  // Branded monochrome small notification icon (open book + crescent silhouette)
  const drawableDir = path.join(resDir, 'drawable');
  fs.mkdirSync(drawableDir, {recursive: true});
  const icStatXml = `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <!-- Refined crescent above open book -->
    <path
        android:fillColor="#FFFFFF"
        android:pathData="M13.6,3.2c-1.1,0.3 -1.9,1.3 -1.9,2.5c0,1.4 1.1,2.6 2.6,2.6c0.5,0 1,-0.2 1.4,-0.4c-0.7,1 -1.9,1.5 -3.2,1.2c-1.6,-0.4 -2.6,-2 -2.2,-3.6c0.3,-1.3 1.5,-2.3 3.3,-2.3z" />
    <!-- Left page of open Qur'an -->
    <path
        android:fillColor="#FFFFFF"
        android:pathData="M3.5,11.2c2.8,-0.9 5.5,-0.5 7.7,0.9v7.8c-2.2,-1.3 -4.9,-1.6 -7.7,-0.8z" />
    <!-- Right page of open Qur'an -->
    <path
        android:fillColor="#FFFFFF"
        android:pathData="M20.5,11.2c-2.8,-0.9 -5.5,-0.5 -7.7,0.9v7.8c2.2,-1.3 4.9,-1.6 7.7,-0.8z" />
</vector>
`;
  fs.writeFileSync(path.join(drawableDir, 'ic_stat_dalibin.xml'), icStatXml, 'utf8');

  // Force deep navy #081732 launch background (zero blinding white flash) + DayNight support
  const valuesDir = path.join(resDir, 'values');
  fs.mkdirSync(valuesDir, {recursive: true});

  const colorsXml = `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="colorPrimary">#081732</color>
    <color name="colorPrimaryDark">#061126</color>
    <color name="colorAccent">#C9A227</color>
    <color name="dalibin_splash_bg">#081732</color>
</resources>
`;
  fs.writeFileSync(path.join(valuesDir, 'colors.xml'), colorsXml, 'utf8');

  const stylesXml = `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <style name="AppTheme" parent="Theme.AppCompat.DayNight.NoActionBar">
        <item name="colorPrimary">@color/colorPrimary</item>
        <item name="colorPrimaryDark">@color/colorPrimaryDark</item>
        <item name="colorAccent">@color/colorAccent</item>
        <item name="android:windowBackground">@color/dalibin_splash_bg</item>
        <item name="android:statusBarColor">@color/dalibin_splash_bg</item>
        <item name="android:navigationBarColor">@color/dalibin_splash_bg</item>
        <item name="android:windowLightStatusBar">false</item>
    </style>

    <style name="AppTheme.NoActionBar" parent="Theme.AppCompat.DayNight.NoActionBar">
        <item name="windowActionBar">false</item>
        <item name="windowNoTitle">true</item>
        <item name="android:background">@null</item>
        <item name="android:windowBackground">@color/dalibin_splash_bg</item>
        <item name="android:statusBarColor">@color/dalibin_splash_bg</item>
        <item name="android:navigationBarColor">@color/dalibin_splash_bg</item>
        <item name="android:windowLightStatusBar">false</item>
    </style>

    <style name="AppTheme.NoActionBarLaunch" parent="Theme.AppCompat.DayNight.NoActionBar">
        <item name="windowActionBar">false</item>
        <item name="windowNoTitle">true</item>
        <item name="android:windowBackground">@color/dalibin_splash_bg</item>
        <item name="android:background">@color/dalibin_splash_bg</item>
        <item name="android:statusBarColor">@color/dalibin_splash_bg</item>
        <item name="android:navigationBarColor">@color/dalibin_splash_bg</item>
        <item name="android:windowLightStatusBar">false</item>
    </style>
</resources>
`;
  fs.writeFileSync(path.join(valuesDir, 'styles.xml'), stylesXml, 'utf8');

  // Ensure Android 12+ (API 31+) system splash also paints deep navy #081732 with zero white flash
  const valuesV31Dir = path.join(resDir, 'values-v31');
  fs.mkdirSync(valuesV31Dir, {recursive: true});
  const stylesV31Xml = `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <style name="AppTheme.NoActionBarLaunch" parent="Theme.AppCompat.DayNight.NoActionBar">
        <item name="windowActionBar">false</item>
        <item name="windowNoTitle">true</item>
        <item name="android:windowBackground">@color/dalibin_splash_bg</item>
        <item name="android:windowSplashScreenBackground">@color/dalibin_splash_bg</item>
        <item name="android:windowSplashScreenAnimatedIcon">@android:color/transparent</item>
        <item name="android:windowSplashScreenIconBackgroundColor">@color/dalibin_splash_bg</item>
        <item name="android:statusBarColor">@color/dalibin_splash_bg</item>
        <item name="android:navigationBarColor">@color/dalibin_splash_bg</item>
        <item name="android:windowLightStatusBar">false</item>
    </style>
</resources>
`;
  fs.writeFileSync(path.join(valuesV31Dir, 'styles.xml'), stylesV31Xml, 'utf8');

  // Mirror values-night styles so night mode also stays flash-free
  const valuesNightDir = path.join(resDir, 'values-night');
  fs.mkdirSync(valuesNightDir, {recursive: true});
  fs.writeFileSync(path.join(valuesNightDir, 'styles.xml'), stylesXml, 'utf8');

  console.log('Configured flash-free navy Android themes and ic_stat_dalibin notification icon.');
}

if (isPostAssets) {
  writeLaunchThemesAndNotificationIcon();
  process.exit(0);
}

// 1. Prepare clean assets/ folder with logo.png so @capacitor/assets generateFromLogo
// creates adaptive foreground+background mipmaps, legacy icons, and splash screens consistently.
const assetsDir = path.join(root, 'assets');
fs.rmSync(assetsDir, {recursive: true, force: true});
fs.mkdirSync(assetsDir, {recursive: true});

const maskableSrc = path.join(root, 'public', 'pwa-maskable-512x512.png');
const iconSrc = path.join(root, 'public', 'pwa-512x512.png');
const logoSrc = fs.existsSync(maskableSrc) ? maskableSrc : iconSrc;

if (fs.existsSync(logoSrc)) {
  fs.copyFileSync(logoSrc, path.join(assetsDir, 'logo.png'));
  console.log(`Prepared assets/logo.png from ${path.basename(logoSrc)}.`);
}

// 2. Patch AndroidManifest.xml with location, foreground media service & notification permissions
const manifestPath = path.join(
  root,
  'android',
  'app',
  'src',
  'main',
  'AndroidManifest.xml',
);

if (fs.existsSync(manifestPath)) {
  let manifest = fs.readFileSync(manifestPath, 'utf8');
  const neededPermissions = [
    '<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />',
    '<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />',
    '<uses-permission android:name="android.permission.FOREGROUND_SERVICE" />',
    '<uses-permission android:name="android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK" />',
    '<uses-permission android:name="android.permission.WAKE_LOCK" />',
    '<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />',
    '<uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" />',
    '<uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />',
    '<uses-permission android:name="android.permission.VIBRATE" />',
    '<uses-permission android:name="android.permission.ACCESS_WIFI_STATE" />',
  ];

  for (const perm of neededPermissions) {
    if (!manifest.includes(perm)) {
      manifest = manifest.replace('</manifest>', `    ${perm}\n</manifest>`);
    }
  }

  const serviceDecl =
    '<service\n            android:name=".QuranAudioService"\n            android:exported="false"\n            android:stopWithTask="true"\n            android:foregroundServiceType="mediaPlayback" />';

  if (!manifest.includes('android:name=".QuranAudioService"')) {
    manifest = manifest.replace(
      '</application>',
      `        ${serviceDecl}\n    </application>`,
    );
  }

  const alertReceiverDecl =
    '<receiver\n            android:name=".PrayerAlertReceiver"\n            android:exported="false" />';

  if (!manifest.includes('android:name=".PrayerAlertReceiver"')) {
    manifest = manifest.replace(
      '</application>',
      `        ${alertReceiverDecl}\n    </application>`,
    );
  }

  const bootReceiverDecl = `<receiver
            android:name=".PrayerAlertBootReceiver"
            android:enabled="true"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.BOOT_COMPLETED" />
                <action android:name="android.intent.action.TIME_SET" />
                <action android:name="android.intent.action.TIMEZONE_CHANGED" />
            </intent-filter>
        </receiver>`;

  if (!manifest.includes('android:name=".PrayerAlertBootReceiver"')) {
    manifest = manifest.replace(
      '</application>',
      `        ${bootReceiverDecl}\n    </application>`,
    );
  }

  fs.writeFileSync(manifestPath, manifest, 'utf8');
  console.log('Configured AndroidManifest.xml permissions, QuranAudioService, and offline PrayerAlert receivers.');
}

// 2b. Bundle Adhan MP3 files into android/app/src/main/res/raw/ for 100% offline notification sound
const adhanSrcDir = path.join(root, 'public', 'audio', 'adhan');
const rawDir = path.join(resDir, 'raw');
if (fs.existsSync(adhanSrcDir)) {
  fs.mkdirSync(rawDir, {recursive: true});
  for (const fname of fs.readdirSync(adhanSrcDir)) {
    if (fname.endsWith('.mp3')) {
      fs.copyFileSync(path.join(adhanSrcDir, fname), path.join(rawDir, fname));
    }
  }
  console.log('Bundled offline Adhan audio tracks into android res/raw/.');
}

// 3. Add Credential Manager & Google ID dependencies to android/app/build.gradle
const appBuildGradlePath = path.join(root, 'android', 'app', 'build.gradle');
if (fs.existsSync(appBuildGradlePath)) {
  let gradle = fs.readFileSync(appBuildGradlePath, 'utf8');
  if (!gradle.includes('androidx.credentials:credentials')) {
    gradle = gradle.replace(
      "implementation project(':capacitor-android')",
      `implementation project(':capacitor-android')
    implementation "androidx.core:core:\${rootProject.ext.androidxCoreVersion}"
    implementation "androidx.activity:activity:\${rootProject.ext.androidxActivityVersion}"
    implementation "androidx.annotation:annotation:1.9.1"
    implementation "androidx.credentials:credentials:1.6.0"
    implementation "androidx.credentials:credentials-play-services-auth:1.6.0"
    implementation "com.google.android.libraries.identity.googleid:googleid:1.2.1"
    implementation "androidx.media3:media3-exoplayer:1.4.1"
    implementation "androidx.media3:media3-common:1.4.1"
    implementation "androidx.media3:media3-datasource:1.4.1"`,
    );
  }
  gradle = gradle
    .replace(/versionCode\s+\d+/, 'versionCode 2')
    .replace(/versionName\s+"[^"]+"/, 'versionName "2.0.0"');
  fs.writeFileSync(appBuildGradlePath, gradle, 'utf8');
  console.log('Configured Android app/build.gradle version (v2.0.0, code 2) and dependencies.');
}

// 4. Copy native Java plugin & service classes and register them in MainActivity.java
if (fs.existsSync(packagePath)) {
  const nativeSrcDir = path.join(root, 'scripts', 'android');
  for (const fileName of [
    'QuranAudioService.java',
    'QuranAudioPlugin.java',
    'PrayerAlertReceiver.java',
    'PrayerAlertBootReceiver.java',
    'PrayerAlertPlugin.java',
    'GoogleAuthPlugin.java',
  ]) {
    const src = path.join(nativeSrcDir, fileName);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(packagePath, fileName));
    }
  }

  const mainActivityPath = path.join(packagePath, 'MainActivity.java');
  const mainActivityContent = `package com.dalibinsunnah.app;

import android.content.Intent;
import android.content.res.Configuration;
import android.graphics.Color;
import android.graphics.drawable.ColorDrawable;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    private boolean isSystemDarkMode() {
        int nightMode = getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK;
        return nightMode == Configuration.UI_MODE_NIGHT_YES;
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        getWindow().setBackgroundDrawable(new ColorDrawable(Color.parseColor("#081732")));
        registerPlugin(QuranAudioPlugin.class);
        registerPlugin(PrayerAlertPlugin.class);
        registerPlugin(GoogleAuthPlugin.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);

        if (getBridge() != null && getBridge().getWebView() != null) {
            WebView webView = getBridge().getWebView();
            webView.setBackgroundColor(Color.parseColor("#081732"));
            webView.addJavascriptInterface(new Object() {
                @JavascriptInterface
                public boolean isDarkMode() {
                    return isSystemDarkMode();
                }
            }, "DalibinDevice");
        }
    }

    @Override
    protected void onNewIntent(Intent intent) {
        setIntent(intent);
        super.onNewIntent(intent);
    }

    @Override
    public void onConfigurationChanged(Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        final boolean dark = (newConfig.uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
        if (getBridge() != null && getBridge().getWebView() != null) {
            getBridge().getWebView().post(() ->
                getBridge().getWebView().evaluateJavascript(
                    "window.dispatchEvent(new CustomEvent('dalibin-system-theme', { detail: { isDark: " + dark + " } }));",
                    null
                )
            );
        }
    }
}
`;
  fs.writeFileSync(mainActivityPath, mainActivityContent, 'utf8');
  console.log('Configured MainActivity.java with plugins, navy boot background, and system theme bridge.');
}

// 5. Write notification icon and flash-free themes (also re-run after @capacitor/assets with --post-assets)
writeLaunchThemesAndNotificationIcon();
