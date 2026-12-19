import fs from 'fs';
import path from 'path';

const root = process.cwd();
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
    '<uses-permission android:name="android.permission.ACCESS_WIFI_STATE" />',
  ];

  for (const perm of neededPermissions) {
    if (!manifest.includes(perm)) {
      manifest = manifest.replace('</manifest>', `    ${perm}\n</manifest>`);
    }
  }

  const serviceDecl =
    '<service\n            android:name=".QuranAudioService"\n            android:exported="false"\n            android:foregroundServiceType="mediaPlayback" />';

  if (!manifest.includes('android:name=".QuranAudioService"')) {
    manifest = manifest.replace(
      '</application>',
      `        ${serviceDecl}\n    </application>`,
    );
  }

  fs.writeFileSync(manifestPath, manifest, 'utf8');
  console.log('Configured AndroidManifest.xml permissions and QuranAudioService.');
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
    implementation "com.google.android.libraries.identity.googleid:googleid:1.2.1"`,
    );
    fs.writeFileSync(appBuildGradlePath, gradle, 'utf8');
    console.log('Configured Android app/build.gradle dependencies.');
  }
}

// 4. Copy native Java plugin & service classes and register them in MainActivity.java
if (fs.existsSync(packagePath)) {
  const nativeSrcDir = path.join(root, 'scripts', 'android');
  for (const fileName of [
    'QuranAudioService.java',
    'QuranAudioPlugin.java',
    'GoogleAuthPlugin.java',
  ]) {
    const src = path.join(nativeSrcDir, fileName);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(packagePath, fileName));
    }
  }

  const mainActivityPath = path.join(packagePath, 'MainActivity.java');
  const mainActivityContent = `package com.dalibinsunnah.app;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(QuranAudioPlugin.class);
        registerPlugin(GoogleAuthPlugin.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
    }
}
`;
  fs.writeFileSync(mainActivityPath, mainActivityContent, 'utf8');
  console.log('Configured MainActivity.java with QuranAudioPlugin & GoogleAuthPlugin.');
}
