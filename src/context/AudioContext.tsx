import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {ALL_SURAHS} from '../data/quranData';
import {getSurahAudioUrl, QURAN_RECITERS} from '../data/recitersData';

export interface ActiveAudioTrack {
  surahNumber: number;
  surahName: string;
  arabicName: string;
}

interface AudioContextValue {
  activeTrack: ActiveAudioTrack | null;
  selectedReciterId: string;
  isPlaying: boolean;
  isBuffering: boolean;
  currentTime: number;
  duration: number;
  audioError: string | null;
  setSelectedReciterId: (reciterId: string) => void;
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

const AudioContext = createContext<AudioContextValue | null>(null);

export const AudioProvider: React.FC<{children: React.ReactNode}> = ({
  children,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const requestSeqRef = useRef(0);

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

  const [activeTrack, setActiveTrack] = useState<ActiveAudioTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioError, setAudioError] = useState<string | null>(null);

  const activeReciter =
    QURAN_RECITERS.find((r) => r.id === selectedReciterId) ?? QURAN_RECITERS[0];

  useEffect(() => {
    try {
      localStorage.setItem(RECITER_STORAGE_KEY, selectedReciterId);
    } catch {
      // Ignore storage error
    }
  }, [selectedReciterId]);

  const skipBy = useCallback((deltaSeconds: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const maxTime = Number.isFinite(audio.duration) ? audio.duration : Infinity;
    const target = Math.max(0, Math.min(maxTime, audio.currentTime + deltaSeconds));
    audio.currentTime = target;
    setCurrentTime(target);
  }, []);

  const seekTo = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const maxTime = Number.isFinite(audio.duration) ? audio.duration : Infinity;
    const target = Math.max(0, Math.min(maxTime, seconds));
    audio.currentTime = target;
    setCurrentTime(target);
  }, []);

  const startPlaybackForTrack = useCallback(
    async (track: ActiveAudioTrack, reciterServer: string) => {
      const audio = audioRef.current;
      if (!audio) return;

      const reqId = ++requestSeqRef.current;
      const nextUrl = getSurahAudioUrl(reciterServer, track.surahNumber);

      setAudioError(null);
      setCurrentTime(0);
      setDuration(0);
      setIsBuffering(true);
      setActiveTrack(track);

      // Manage audio.src exclusively imperatively so React re-renders never
      // re-apply the src attribute and abort an in-flight play() request.
      if (audio.src !== nextUrl) {
        audio.src = nextUrl;
      }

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
    [],
  );

  const togglePlayPause = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !activeTrack) return;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    const reqId = ++requestSeqRef.current;
    const targetUrl = getSurahAudioUrl(activeReciter.server, activeTrack.surahNumber);
    if (!audio.getAttribute('src') || audio.src !== targetUrl) {
      audio.src = targetUrl;
    }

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
  }, [activeReciter.server, activeTrack]);

  const playOrToggleSurah = useCallback(
    async (track: ActiveAudioTrack) => {
      if (activeTrack && activeTrack.surahNumber === track.surahNumber) {
        await togglePlayPause();
        return;
      }
      await startPlaybackForTrack(track, activeReciter.server);
    },
    [activeReciter.server, activeTrack, startPlaybackForTrack, togglePlayPause],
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
        activeReciter.server,
      );
    },
    [activeReciter.server, startPlaybackForTrack],
  );

  const playNextSurah = useCallback(async () => {
    if (!activeTrack) return;
    const nextNumber = activeTrack.surahNumber + 1;
    if (nextNumber > ALL_SURAHS.length) return;
    await playSurahByNumber(nextNumber);
  }, [activeTrack, playSurahByNumber]);

  const playPrevSurah = useCallback(async () => {
    if (!activeTrack) return;
    const prevNumber = activeTrack.surahNumber - 1;
    if (prevNumber < 1) return;
    await playSurahByNumber(prevNumber);
  }, [activeTrack, playSurahByNumber]);

  const setSelectedReciterId = useCallback(
    (reciterId: string) => {
      setSelectedReciterIdState(reciterId);
      const audio = audioRef.current;
      if (!audio || !activeTrack) return;

      const nextReciter =
        QURAN_RECITERS.find((r) => r.id === reciterId) ?? QURAN_RECITERS[0];
      const wasPlaying = !audio.paused;

      audio.pause();
      setCurrentTime(0);
      setDuration(0);
      setAudioError(null);

      const nextUrl = getSurahAudioUrl(nextReciter.server, activeTrack.surahNumber);
      audio.src = nextUrl;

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
    [activeTrack],
  );

  const stopAudio = useCallback(() => {
    requestSeqRef.current++;
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    setActiveTrack(null);
    setIsPlaying(false);
    setIsBuffering(false);
    setCurrentTime(0);
    setDuration(0);
    setAudioError(null);
  }, []);

  // Configure OS / Lock-Screen / Background MediaSession controls
  useEffect(() => {
    if (!('mediaSession' in navigator)) return;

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
      [
        'seekbackward',
        (details) => skipBy(-(details.seekOffset ?? 10)),
      ],
      [
        'seekforward',
        (details) => skipBy(details.seekOffset ?? 10),
      ],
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
    playNextSurah,
    playPrevSurah,
    seekTo,
    skipBy,
    stopAudio,
    togglePlayPause,
  ]);

  useEffect(() => {
    if (!('mediaSession' in navigator) || !activeTrack || !duration) return;
    if (typeof navigator.mediaSession.setPositionState === 'function') {
      try {
        navigator.mediaSession.setPositionState({
          duration,
          playbackRate: 1,
          position: Math.min(duration, Math.max(0, currentTime)),
        });
      } catch {
        // Ignore invalid position state errors
      }
    }
  }, [activeTrack, currentTime, duration]);

  return (
    <AudioContext.Provider
      value={{
        activeTrack,
        selectedReciterId,
        isPlaying,
        isBuffering,
        currentTime,
        duration,
        audioError,
        setSelectedReciterId,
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
      <audio
        ref={audioRef}
        preload="none"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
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
