import {Capacitor, registerPlugin, type PluginListenerHandle} from '@capacitor/core';

export interface QuranAudioStateEvent {
  isPlaying: boolean;
  isBuffering: boolean;
  currentTime: number;
  duration: number;
}

export interface QuranAudioErrorEvent {
  message: string;
}

export interface QuranAudioPluginInterface {
  play(options: {
    url: string;
    title: string;
    artist: string;
    album: string;
  }): Promise<void>;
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

export const GoogleAuthNative =
  registerPlugin<GoogleAuthPluginInterface>('GoogleAuth');
