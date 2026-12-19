import fs from 'fs';
import path from 'path';

const root = process.cwd();

// 1. Prepare assets/ folder for @capacitor/assets from our existing PWA icons
const assetsDir = path.join(root, 'assets');
fs.mkdirSync(assetsDir, {recursive: true});

const iconSrc = path.join(root, 'public', 'pwa-512x512.png');
const maskableSrc = path.join(root, 'public', 'pwa-maskable-512x512.png');

if (fs.existsSync(iconSrc)) {
  fs.copyFileSync(iconSrc, path.join(assetsDir, 'icon-only.png'));
  fs.copyFileSync(iconSrc, path.join(assetsDir, 'splash.png'));
  fs.copyFileSync(iconSrc, path.join(assetsDir, 'splash-dark.png'));
}
if (fs.existsSync(maskableSrc)) {
  fs.copyFileSync(maskableSrc, path.join(assetsDir, 'icon-foreground.png'));
}

// 2. Patch AndroidManifest.xml with location permissions (for Prayer Times & Qibla)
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
  ];

  for (const perm of neededPermissions) {
    if (!manifest.includes(perm)) {
      manifest = manifest.replace(
        '<application',
        `    ${perm}\n\n    <application`,
      );
    }
  }

  fs.writeFileSync(manifestPath, manifest, 'utf8');
  console.log('Configured AndroidManifest.xml permissions.');
}
