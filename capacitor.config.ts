import type {CapacitorConfig} from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.dalibinsunnah.app',
  appName: 'Ɗalibin Sunnah',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  android: {
    backgroundColor: '#081732',
    allowMixedContent: false,
  },
};

export default config;
