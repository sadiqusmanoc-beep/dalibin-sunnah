import fs from 'fs';
import path from 'path';

const root = process.cwd();

// 1. Prepare clean assets/ folder with logo.png so @capacitor/assets generateFromLogo
// creates both adaptive foreground+background mipmaps, legacy icons, and splash screens consistently.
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
        '</manifest>',
        `    ${perm}\n</manifest>`,
      );
    }
  }

  fs.writeFileSync(manifestPath, manifest, 'utf8');
  console.log('Configured AndroidManifest.xml permissions.');
}
