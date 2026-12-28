import {Capacitor, registerPlugin, type PluginListenerHandle} from '@capacitor/core';

export interface QuranAudioStateEvent {
  isPlaying: boolean;
  isBuffering: boolean;
  currentTime: number;
  duration: number;
  surahNumber?: number;
  surahName?: string;
}

export interface QuranAudioErrorEvent {
  message: string;
}

export interface QuranNotificationTargetEvent {
  surahNumber: number;
  surahName?: string;
  currentTime: number;
  duration: number;
  isPlaying?: boolean;
  token: number;
}

export interface QuranAudioPluginInterface {
  prepareUrl(options: {url: string}): Promise<void>;
  consumePendingNotificationTarget(): Promise<QuranNotificationTargetEvent>;
  play(options: {
    url: string;
    title: string;
    artist: string;
    album: string;
    surahNumber: number;
    reciterServer: string;
    surahNames: string[];
    surahUrls?: string[];
    repeat: boolean;
    playbackRate: number;
  }): Promise<void>;
  setRepeatMode(options: {repeat: boolean}): Promise<void>;
  setPlaybackRate(options: {rate: number}): Promise<void>;
  togglePlayPause(): Promise<void>;
  pause(): Promise<void>;
  resume(): Promise<void>;
  seekTo(options: {seconds: number}): Promise<void>;
  stop(): Promise<void>;
  addListener(
    eventName: 'stateChange',
    listenerFunc: (event: QuranAudioStateEvent) => void,
  ): Promise<PluginListenerHandle>;
  addListener(
    eventName: 'trackChanged',
    listenerFunc: (event: {surahNumber: number; surahName: string}) => void,
  ): Promise<PluginListenerHandle>;
  addListener(
    eventName: 'notificationOpenSurah',
    listenerFunc: (event: QuranNotificationTargetEvent) => void,
  ): Promise<PluginListenerHandle>;
  addListener(
    eventName: 'ended',
    listenerFunc: () => void,
  ): Promise<PluginListenerHandle>;
  addListener(
    eventName: 'nextTrack',
    listenerFunc: () => void,
  ): Promise<PluginListenerHandle>;
  addListener(
    eventName: 'prevTrack',
    listenerFunc: () => void,
  ): Promise<PluginListenerHandle>;
  addListener(
    eventName: 'stopped',
    listenerFunc: () => void,
  ): Promise<PluginListenerHandle>;
  addListener(
    eventName: 'error',
    listenerFunc: (event: QuranAudioErrorEvent) => void,
  ): Promise<PluginListenerHandle>;
}

export interface ScheduledAlertItem {
  id: number;
  alertKey?: string;
  timestampMs: number;
  title: string;
  body: string;
  channel: 'adhan' | 'prayer_silent' | 'kahf';
  soundTrack: string;
}

export interface PrayerAlertsPluginInterface {
  requestPermission(): Promise<{granted: boolean}>;
  scheduleAlerts(options: {
    alerts: ScheduledAlertItem[];
    adhanSoundEnabled: boolean;
    adhanTrackId: string;
  }): Promise<void>;
  cancelAll(): Promise<void>;
  testNotification(options: {
    title: string;
    body: string;
    channel: 'adhan' | 'kahf';
    soundTrack: string;
  }): Promise<void>;
}

export interface GoogleAuthPluginInterface {
  signIn(options: {serverClientId: string}): Promise<{
    idToken: string;
    email?: string | null;
    displayName?: string | null;
    photoUrl?: string | null;
  }>;
  signOut(): Promise<void>;
}

export const isAndroidNative = (): boolean =>
  Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';

export const QuranAudioNative =
  registerPlugin<QuranAudioPluginInterface>('QuranAudio');

export const PrayerAlertsNative =
  registerPlugin<PrayerAlertsPluginInterface>('PrayerAlerts');

export const GoogleAuthNative =
  registerPlugin<GoogleAuthPluginInterface>('GoogleAuth');
