import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import type {PluginListenerHandle} from '@capacitor/core';
import {ALL_SURAHS} from '../data/quranData';
import {
  getReciterSurahUrlList,
  getRelativeAvailableSurah,
  getSurahAudioUrl,
  type QuranReciter,
  QURAN_RECITERS,
} from '../data/recitersData';
import {
  isAndroidNative,
  QuranAudioNative,
  type QuranNotificationTargetEvent,
} from '../native/androidPlugins';

export interface ActiveAudioTrack {
  surahNumber: number;
  surahName: string;
  arabicName: string;
}

export const PLAYBACK_SPEEDS = [0.75, 1, 1.25, 1.5, 2] as const;
export type PlaybackSpeed = (typeof PLAYBACK_SPEEDS)[number];

interface AudioContextValue {
  activeTrack: ActiveAudioTrack | null;
  selectedReciterId: string;
  isPlaying: boolean;
  isBuffering: boolean;
  isRepeating: boolean;
  playbackRate: PlaybackSpeed;
  currentTime: number;
  duration: number;
  audioError: string | null;
  notificationTarget: QuranNotificationTargetEvent | null;
  clearNotificationTarget: () => void;
  prewarmSurahAudio: (surahNumber: number) => void;
  setSelectedReciterId: (reciterId: string) => void;
  toggleRepeat: () => void;
  setPlaybackRate: (rate: PlaybackSpeed) => void;
  cyclePlaybackRate: () => void;
  playOrToggleSurah: (track: ActiveAudioTrack) => Promise<void>;
  playSurahByNumber: (surahNumber: number) => Promise<void>;
  playNextSurah: () => Promise<void>;
  playPrevSurah: () => Promise<void>;
  togglePlayPause: () => Promise<void>;
  seekTo: (seconds: number) => void;
  skipBy: (deltaSeconds: number) => void;
  stopAudio: () => void;
}

const RECITER_STORAGE_KEY = 'dalibin_reciter_v1';
const REPEAT_STORAGE_KEY = 'dalibin_audio_repeat_v1';
const SPEED_STORAGE_KEY = 'dalibin_audio_speed_v1';

const ALL_SURAH_NAMES = ALL_SURAHS.map((s) => s.englishName);

const AudioContext = createContext<AudioContextValue | null>(null);

export const AudioProvider: React.FC<{children: React.ReactNode}> = ({
  children,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const requestSeqRef = useRef(0);
  const nativeAndroid = isAndroidNative();

  const [selectedReciterId, setSelectedReciterIdState] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(RECITER_STORAGE_KEY);
      return saved && QURAN_RECITERS.some((r) => r.id === saved)
        ? saved
        : QURAN_RECITERS[0].id;
    } catch {
      return QURAN_RECITERS[0].id;
    }
  });

  const [isRepeating, setIsRepeating] = useState<boolean>(() => {
    try {
      return localStorage.getItem(REPEAT_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [playbackRate, setPlaybackRateState] = useState<PlaybackSpeed>(() => {
    try {
      const saved = Number(localStorage.getItem(SPEED_STORAGE_KEY));
      return (PLAYBACK_SPEEDS as readonly number[]).includes(saved)
        ? (saved as PlaybackSpeed)
        : 1;
    } catch {
      return 1;
    }
  });

  const [activeTrack, setActiveTrack] = useState<ActiveAudioTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [notificationTarget, setNotificationTarget] =
    useState<QuranNotificationTargetEvent | null>(null);

  const clearNotificationTarget = useCallback(() => {
    setNotificationTarget(null);
  }, []);

  const prewarmSurahAudio = useCallback(
    (surahNumber: number) => {
      if (!nativeAndroid) return;
      const url = getSurahAudioUrl(activeReciterRef.current, surahNumber);
      if (url && url.startsWith('https://')) {
        void QuranAudioNative.prepareUrl({url}).catch(() => {});
      }
    },
    [nativeAndroid],
  );

  const activeTrackRef = useRef(activeTrack);
  const currentTimeRef = useRef(currentTime);
  const durationRef = useRef(duration);
  const isPlayingRef = useRef(isPlaying);
  const isRepeatingRef = useRef(isRepeating);
  const playbackRateRef = useRef(playbackRate);
  activeTrackRef.current = activeTrack;
  currentTimeRef.current = currentTime;
  durationRef.current = duration;
  isPlayingRef.current = isPlaying;
  isRepeatingRef.current = isRepeating;
  playbackRateRef.current = playbackRate;

  const activeReciter =
    QURAN_RECITERS.find((r) => r.id === selectedReciterId) ?? QURAN_RECITERS[0];
  const activeReciterRef = useRef(activeReciter);
  activeReciterRef.current = activeReciter;

  useEffect(() => {
    try {
      localStorage.setItem(RECITER_STORAGE_KEY, selectedReciterId);
    } catch {
      // Ignore storage error
    }
  }, [selectedReciterId]);

  useEffect(() => {
    try {
      localStorage.setItem(REPEAT_STORAGE_KEY, String(isRepeating));
    } catch {
      // Ignore storage error
    }
    if (nativeAndroid) {
      void QuranAudioNative.setRepeatMode({repeat: isRepeating}).catch(() => {});
    } else if (audioRef.current) {
      audioRef.current.loop = isRepeating;
    }
  }, [isRepeating, nativeAndroid]);

  useEffect(() => {
    try {
      localStorage.setItem(SPEED_STORAGE_KEY, String(playbackRate));
    } catch {
      // Ignore storage error
    }
    if (nativeAndroid) {
      void QuranAudioNative.setPlaybackRate({rate: playbackRate}).catch(() => {});
    } else if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate, nativeAndroid]);

  const toggleRepeat = useCallback(() => {
    setIsRepeating((prev) => !prev);
  }, []);

  const setPlaybackRate = useCallback((rate: PlaybackSpeed) => {
    setPlaybackRateState(rate);
  }, []);

  const cyclePlaybackRate = useCallback(() => {
    setPlaybackRateState((prev) => {
      const idx = PLAYBACK_SPEEDS.indexOf(prev);
      return PLAYBACK_SPEEDS[(idx + 1) % PLAYBACK_SPEEDS.length];
    });
  }, []);

  const skipBy = useCallback(
    (deltaSeconds: number) => {
      if (nativeAndroid) {
        const maxTime =
          durationRef.current > 0 ? durationRef.current : Infinity;
        const target = Math.max(
          0,
          Math.min(maxTime, currentTimeRef.current + deltaSeconds),
        );
        setCurrentTime(target);
        void QuranAudioNative.seekTo({seconds: target});
        return;
      }

      const audio = audioRef.current;
      if (!audio) return;
      const maxTime = Number.isFinite(audio.duration) ? audio.duration : Infinity;
      const target = Math.max(0, Math.min(maxTime, audio.currentTime + deltaSeconds));
      audio.currentTime = target;
      setCurrentTime(target);
    },
    [nativeAndroid],
  );

  const seekTo = useCallback(
    (seconds: number) => {
      if (nativeAndroid) {
        const maxTime =
          durationRef.current > 0 ? durationRef.current : Infinity;
        const target = Math.max(0, Math.min(maxTime, seconds));
        setCurrentTime(target);
        void QuranAudioNative.seekTo({seconds: target});
        return;
      }

      const audio = audioRef.current;
      if (!audio) return;
      const maxTime = Number.isFinite(audio.duration) ? audio.duration : Infinity;
      const target = Math.max(0, Math.min(maxTime, seconds));
      audio.currentTime = target;
      setCurrentTime(target);
    },
    [nativeAndroid],
  );

  const startPlaybackForTrack = useCallback(
    async (
      track: ActiveAudioTrack,
      reciter: QuranReciter,
    ) => {
      const reqId = ++requestSeqRef.current;
      const nextUrl = getSurahAudioUrl(reciter, track.surahNumber);

      if (!nextUrl) {
        if (nativeAndroid) {
          void QuranAudioNative.stop();
        } else if (audioRef.current) {
          audioRef.current.pause();
        }
        setIsPlaying(false);
        setIsBuffering(false);
        setCurrentTime(0);
        setDuration(0);
        setActiveTrack(track);
        setAudioError(
          'Wannan surar ba ta samuwa a wannan riwayar. Za ka iya zaɓar Hafs ko wani malami.',
        );
        return;
      }

      setAudioError(null);
      setCurrentTime(0);
      setDuration(0);
      setIsBuffering(true);
      setActiveTrack(track);

      if (nativeAndroid) {
        try {
          await QuranAudioNative.play({
            url: nextUrl,
            title: `Surah ${track.surahName}`,
            artist: reciter.name,
            album: 'Ɗalibin Sunnah · Noble Qur’an',
            surahNumber: track.surahNumber,
            reciterServer: reciter.server,
            surahNames: ALL_SURAH_NAMES,
            surahUrls: getReciterSurahUrlList(reciter),
            repeat: isRepeatingRef.current,
            playbackRate: playbackRateRef.current,
          });
        } catch {
          if (requestSeqRef.current !== reqId) return;
          setIsPlaying(false);
          setIsBuffering(false);
          setAudioError(
            navigator.onLine === false
              ? 'Internet connection required to stream recitation.'
              : 'Unable to start recitation stream. Please tap Play again.',
          );
        }
        return;
      }

      const audio = audioRef.current;
      if (!audio) return;

      if (audio.src !== nextUrl) {
        audio.src = nextUrl;
      }
      audio.loop = isRepeatingRef.current;
      audio.playbackRate = playbackRateRef.current;

      try {
        await audio.play();
        if (requestSeqRef.current !== reqId) return;
        setIsPlaying(true);
        setIsBuffering(false);
        setAudioError(null);
      } catch (err) {
        if (requestSeqRef.current !== reqId) return;
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        setIsPlaying(false);
        setIsBuffering(false);
        setAudioError(
          navigator.onLine === false
            ? 'Internet connection required to stream recitation.'
            : 'Unable to start recitation stream. Please tap Play again.',
        );
      }
    },
    [nativeAndroid],
  );

  const togglePlayPause = useCallback(async () => {
    const track = activeTrackRef.current;
    if (!track) return;

    if (nativeAndroid) {
      setAudioError(null);
      try {
        await QuranAudioNative.togglePlayPause();
      } catch {
        setAudioError(
          navigator.onLine === false
            ? 'Internet connection required to stream recitation.'
            : 'Unable to start recitation stream. Please tap Play again.',
        );
      }
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    const reqId = ++requestSeqRef.current;
    const targetUrl = getSurahAudioUrl(
      activeReciterRef.current,
      track.surahNumber,
    );
    if (!targetUrl) {
      setIsPlaying(false);
      setIsBuffering(false);
      setAudioError(
        'Wannan surar ba ta samuwa a wannan riwayar. Za ka iya zaɓar Hafs ko wani malami.',
      );
      return;
    }
    if (!audio.getAttribute('src') || audio.src !== targetUrl) {
      audio.src = targetUrl;
    }
    audio.loop = isRepeatingRef.current;
    audio.playbackRate = playbackRateRef.current;

    setAudioError(null);
    setIsBuffering(true);
    try {
      await audio.play();
      if (requestSeqRef.current !== reqId) return;
      setIsPlaying(true);
      setIsBuffering(false);
      setAudioError(null);
    } catch (err) {
      if (requestSeqRef.current !== reqId) return;
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      setIsPlaying(false);
      setIsBuffering(false);
      setAudioError(
        navigator.onLine === false
          ? 'Internet connection required to stream recitation.'
          : 'Unable to start recitation stream. Please tap Play again.',
      );
    }
  }, [nativeAndroid]);

  const playOrToggleSurah = useCallback(
    async (track: ActiveAudioTrack) => {
      if (
        activeTrackRef.current &&
        activeTrackRef.current.surahNumber === track.surahNumber &&
        getSurahAudioUrl(activeReciterRef.current, track.surahNumber)
      ) {
        await togglePlayPause();
        return;
      }
      await startPlaybackForTrack(track, activeReciterRef.current);
    },
    [startPlaybackForTrack, togglePlayPause],
  );

  const playSurahByNumber = useCallback(
    async (surahNumber: number) => {
      const meta = ALL_SURAHS.find((s) => s.number === surahNumber);
      if (!meta) return;
      await startPlaybackForTrack(
        {
          surahNumber: meta.number,
          surahName: meta.englishName,
          arabicName: meta.arabicName,
        },
        activeReciterRef.current,
      );
    },
    [startPlaybackForTrack],
  );

  const playNextSurah = useCallback(async () => {
    const track = activeTrackRef.current;
    if (!track) return;
    const nextNumber = getRelativeAvailableSurah(
      activeReciterRef.current,
      track.surahNumber,
      1,
    );
    if (!nextNumber) return;
    await playSurahByNumber(nextNumber);
  }, [playSurahByNumber]);

  const playPrevSurah = useCallback(async () => {
    const track = activeTrackRef.current;
    if (!track) return;
    const prevNumber = getRelativeAvailableSurah(
      activeReciterRef.current,
      track.surahNumber,
      -1,
    );
    if (!prevNumber) return;
    await playSurahByNumber(prevNumber);
  }, [playSurahByNumber]);

  const setSelectedReciterId = useCallback(
    (reciterId: string) => {
      setSelectedReciterIdState(reciterId);
      const track = activeTrackRef.current;
      if (!track) return;

      const nextReciter =
        QURAN_RECITERS.find((r) => r.id === reciterId) ?? QURAN_RECITERS[0];
      const nextUrl = getSurahAudioUrl(nextReciter, track.surahNumber);

      if (nativeAndroid) {
        const wasPlaying = isPlayingRef.current;
        setCurrentTime(0);
        setDuration(0);
        setAudioError(null);
        if (!nextUrl) {
          void QuranAudioNative.stop();
          setIsPlaying(false);
          setIsBuffering(false);
          setAudioError(
            'Wannan surar ba ta samuwa a wannan riwayar. Za ka iya zaɓar Hafs ko wani malami.',
          );
          return;
        }
        if (wasPlaying) {
          void startPlaybackForTrack(track, nextReciter);
        } else {
          void QuranAudioNative.stop();
          setIsPlaying(false);
        }
        return;
      }

      const audio = audioRef.current;
      if (!audio) return;

      const wasPlaying = !audio.paused;

      audio.pause();
      setCurrentTime(0);
      setDuration(0);
      setAudioError(null);

      if (!nextUrl) {
        audio.removeAttribute('src');
        audio.load();
        setIsPlaying(false);
        setIsBuffering(false);
        setAudioError(
          'Wannan surar ba ta samuwa a wannan riwayar. Za ka iya zaɓar Hafs ko wani malami.',
        );
        return;
      }

      audio.src = nextUrl;
      audio.loop = isRepeatingRef.current;
      audio.playbackRate = playbackRateRef.current;

      if (wasPlaying) {
        const reqId = ++requestSeqRef.current;
        setIsBuffering(true);
        audio
          .play()
          .then(() => {
            if (requestSeqRef.current !== reqId) return;
            setIsPlaying(true);
            setIsBuffering(false);
            setAudioError(null);
          })
          .catch((err) => {
            if (requestSeqRef.current !== reqId) return;
            if (err instanceof DOMException && err.name === 'AbortError') return;
            setIsPlaying(false);
            setIsBuffering(false);
            setAudioError('Unable to stream audio for this reciter.');
          });
      } else {
        setIsPlaying(false);
      }
    },
    [nativeAndroid, startPlaybackForTrack],
  );

  const stopAudio = useCallback(() => {
    requestSeqRef.current++;
    if (nativeAndroid) {
      void QuranAudioNative.stop();
    } else {
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.removeAttribute('src');
        audio.load();
      }
    }
    setActiveTrack(null);
    setIsPlaying(false);
    setIsBuffering(false);
    setCurrentTime(0);
    setDuration(0);
    setAudioError(null);
  }, [nativeAndroid]);

  // Listen to native Android foreground media service events
  useEffect(() => {
    if (!nativeAndroid) return;

    const handles: PluginListenerHandle[] = [];
    let cancelled = false;

    const syncSurahIfChanged = (surahNum?: number) => {
      if (!surahNum || surahNum < 1 || surahNum > ALL_SURAHS.length) return;
      if (activeTrackRef.current?.surahNumber === surahNum) return;
      const meta = ALL_SURAHS.find((s) => s.number === surahNum);
      if (meta) {
        setActiveTrack({
          surahNumber: meta.number,
          surahName: meta.englishName,
          arabicName: meta.arabicName,
        });
      }
    };

    const attach = async () => {
      const h1 = await QuranAudioNative.addListener('stateChange', (ev) => {
        setIsPlaying(ev.isPlaying);
        setIsBuffering(ev.isBuffering);
        if (Number.isFinite(ev.currentTime)) setCurrentTime(ev.currentTime);
        if (Number.isFinite(ev.duration)) setDuration(ev.duration);
        syncSurahIfChanged(ev.surahNumber);
        if (ev.isPlaying) setAudioError(null);
      });
      const hTrack = await QuranAudioNative.addListener('trackChanged', (ev) => {
        syncSurahIfChanged(ev.surahNumber);
        setCurrentTime(0);
        setDuration(0);
        setAudioError(null);
      });
      const h2 = await QuranAudioNative.addListener('ended', () => {
        if (isRepeatingRef.current) {
          return;
        }
        const current = activeTrackRef.current;
        if (current && current.surahNumber < ALL_SURAHS.length) {
          void playNextSurah();
        } else {
          setIsPlaying(false);
          setIsBuffering(false);
          setCurrentTime(0);
        }
      });
      const h3 = await QuranAudioNative.addListener('nextTrack', () => {
        void playNextSurah();
      });
      const h4 = await QuranAudioNative.addListener('prevTrack', () => {
        void playPrevSurah();
      });
      const h5 = await QuranAudioNative.addListener('stopped', () => {
        setActiveTrack(null);
        setIsPlaying(false);
        setIsBuffering(false);
        setCurrentTime(0);
        setDuration(0);
        setAudioError(null);
      });
      const h6 = await QuranAudioNative.addListener('error', (ev) => {
        setIsPlaying(false);
        setIsBuffering(false);
        setAudioError(
          navigator.onLine === false
            ? 'Internet connection required to stream recitation.'
            : ev.message ||
                'Unable to stream audio right now. Please tap Play again.',
        );
      });
      const hNotif = await QuranAudioNative.addListener(
        'notificationOpenSurah',
        (ev) => {
          if (ev && ev.surahNumber > 0) {
            syncSurahIfChanged(ev.surahNumber);
            setNotificationTarget(ev);
          }
        },
      );

      // Check if app cold-started from tapping the active recitation notification
      try {
        const pending = await QuranAudioNative.consumePendingNotificationTarget();
        if (!cancelled && pending && pending.surahNumber > 0) {
          syncSurahIfChanged(pending.surahNumber);
          setNotificationTarget(pending);
        }
      } catch {
        // Ignore
      }

      if (cancelled) {
        await Promise.all([
          h1.remove(),
          hTrack.remove(),
          h2.remove(),
          h3.remove(),
          h4.remove(),
          h5.remove(),
          h6.remove(),
          hNotif.remove(),
        ]);
      } else {
        handles.push(h1, hTrack, h2, h3, h4, h5, h6, hNotif);
      }
    };

    void attach();

    return () => {
      cancelled = true;
      for (const h of handles) {
        void h.remove();
      }
    };
  }, [nativeAndroid, playNextSurah, playPrevSurah]);

  // Configure OS / Lock-Screen / Background MediaSession controls (Web / PWA)
  useEffect(() => {
    if (nativeAndroid || !('mediaSession' in navigator)) return;

    if (!activeTrack) {
      navigator.mediaSession.metadata = null;
      navigator.mediaSession.playbackState = 'none';
      return;
    }

    if (typeof MediaMetadata !== 'undefined') {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: `Surah ${activeTrack.surahName}`,
        artist: activeReciter.name,
        album: 'Ɗalibin Sunnah · Noble Qur’an',
      });
    }

    navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused';

    const handlers: Array<[MediaSessionAction, MediaSessionActionHandler | null]> = [
      ['play', () => void togglePlayPause()],
      ['pause', () => void togglePlayPause()],
      ['previoustrack', () => void playPrevSurah()],
      ['nexttrack', () => void playNextSurah()],
      ['seekbackward', (details) => skipBy(-(details.seekOffset ?? 10))],
      ['seekforward', (details) => skipBy(details.seekOffset ?? 10)],
      [
        'seekto',
        (details) => {
          if (typeof details.seekTime === 'number') {
            seekTo(details.seekTime);
          }
        },
      ],
      ['stop', () => stopAudio()],
    ];

    for (const [action, handler] of handlers) {
      try {
        navigator.mediaSession.setActionHandler(action, handler);
      } catch {
        // Ignore unsupported mediaSession actions
      }
    }
  }, [
    activeReciter.name,
    activeTrack,
    isPlaying,
    nativeAndroid,
    playNextSurah,
    playPrevSurah,
    seekTo,
    skipBy,
    stopAudio,
    togglePlayPause,
  ]);

  useEffect(() => {
    if (nativeAndroid || !('mediaSession' in navigator) || !activeTrack || !duration) {
      return;
    }
    if (typeof navigator.mediaSession.setPositionState === 'function') {
      try {
        navigator.mediaSession.setPositionState({
          duration,
          playbackRate,
          position: Math.min(duration, Math.max(0, currentTime)),
        });
      } catch {
        // Ignore invalid position state errors
      }
    }
  }, [activeTrack, currentTime, duration, nativeAndroid, playbackRate]);

  return (
    <AudioContext.Provider
      value={{
        activeTrack,
        selectedReciterId,
        isPlaying,
        isBuffering,
        isRepeating,
        playbackRate,
        currentTime,
        duration,
        audioError,
        notificationTarget,
        clearNotificationTarget,
        prewarmSurahAudio,
        setSelectedReciterId,
        toggleRepeat,
        setPlaybackRate,
        cyclePlaybackRate,
        playOrToggleSurah,
        playSurahByNumber,
        playNextSurah,
        playPrevSurah,
        togglePlayPause,
        seekTo,
        skipBy,
        stopAudio,
      }}
    >
      {!nativeAndroid && (
        <audio
          ref={audioRef}
          preload="none"
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => {
            e.currentTarget.playbackRate = playbackRateRef.current;
            e.currentTarget.loop = isRepeatingRef.current;
            setDuration(e.currentTarget.duration);
          }}
          onWaiting={() => setIsBuffering(true)}
          onCanPlay={() => {
            setIsBuffering(false);
            setAudioError(null);
          }}
          onPlaying={() => {
            setIsPlaying(true);
            setIsBuffering(false);
            setAudioError(null);
          }}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => {
            if (isRepeatingRef.current) {
              const audio = audioRef.current;
              if (audio) {
                audio.currentTime = 0;
                void audio.play().catch(() => {});
              }
              return;
            }
            if (activeTrack && activeTrack.surahNumber < ALL_SURAHS.length) {
              void playNextSurah();
            } else {
              setIsPlaying(false);
              setCurrentTime(0);
            }
          }}
          onError={(e) => {
            if (!e.currentTarget.getAttribute('src') || !activeTrack) return;
            setIsPlaying(false);
            setIsBuffering(false);
            setAudioError(
              navigator.onLine === false
                ? 'Internet connection required to stream recitation.'
                : 'Unable to stream audio right now. Please tap Play again.',
            );
          }}
        />
      )}
      {children}
    </AudioContext.Provider>
  );
};

export function useAudio(): AudioContextValue {
  const ctx = useContext(AudioContext);
  if (!ctx) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return ctx;
}
