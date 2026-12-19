import type {CapacitorConfig} from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.dalibinsunnah.app',
  appName: 'Ɗalibin Sunnah',
  webDir: 'dist',
  zoomEnabled: false,
  server: {
    androidScheme: 'https',
  },
  android: {
    backgroundColor: '#081732',
    allowMixedContent: false,
    zoomEnabled: false,
  },
  plugins: {
    SystemBars: {
      insetsHandling: 'css',
      initialViewportFitValueHint: 'cover',
      style: 'DARK',
    },
  },
};

export default config;
