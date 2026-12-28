import React from 'react';
import {
  Loader2,
  Pause,
  Play,
  Repeat,
  Repeat1,
  SkipForward,
  X,
} from 'lucide-react';
import {useAudio} from '../context/AudioContext';
import {
  getRelativeAvailableSurah,
  QURAN_RECITERS,
} from '../data/recitersData';

interface MiniAudioPlayerProps {
  onOpenSurah: (surahNumber: number) => void;
  hasBottomNav?: boolean;
}

export const MiniAudioPlayer: React.FC<MiniAudioPlayerProps> = ({
  onOpenSurah,
  hasBottomNav = false,
}) => {
  const {
    activeTrack,
    selectedReciterId,
    isPlaying,
    isBuffering,
    isRepeating,
    playbackRate,
    currentTime,
    duration,
    togglePlayPause,
    toggleRepeat,
    cyclePlaybackRate,
    playNextSurah,
    stopAudio,
  } = useAudio();

  if (!activeTrack) return null;

  const reciter =
    QURAN_RECITERS.find((r) => r.id === selectedReciterId) ?? QURAN_RECITERS[0];
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const hasNextSurah =
    getRelativeAvailableSurah(reciter, activeTrack.surahNumber, 1) !== null;

  return (
    <div
      role="region"
      aria-label="Active Qur’an Recitation"
      className={`animate-player-in fixed left-0 right-0 lg:bottom-4 lg:left-auto lg:right-6 lg:w-[460px] z-[35] bg-[#081732]/96 dark:bg-[#0B1D3D]/96 backdrop-blur-md text-white border-t lg:border border-[#C9A227]/45 lg:rounded-2xl shadow-lg overflow-hidden ${
        hasBottomNav ? 'bottom-safe-dock-offset' : 'bottom-0 pb-safe lg:pb-0'
      }`}
    >
      {/* Thin gold progress indicator */}
      <div className="h-[2.5px] w-full bg-white/15">
        <div
          className="h-full bg-[#E2C15A] transition-[width] duration-300 ease-out"
          style={{width: `${progressPct}%`}}
        />
      </div>

      <div className="px-3 py-1.5 flex items-center justify-between gap-1">
        {/* Tap title to jump straight to the playing Surah */}
        <button
          type="button"
          onClick={() => onOpenSurah(activeTrack.surahNumber)}
          className="tap-press min-h-[44px] flex-1 min-w-0 text-left flex flex-col justify-center pr-1"
        >
          <span className="text-xs font-semibold text-white truncate">
            {activeTrack.surahName}
          </span>
          <span className="text-[10.5px] text-[#E2C15A] truncate">
            {reciter.name}
          </span>
        </button>

        {/* Playback Controls: Speed, Repeat, Play/Pause, Next Surah, Close */}
        <div className="flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            onClick={cyclePlaybackRate}
            aria-label={`Playback speed ${playbackRate}x. Tap to change`}
            className={`tap-press min-h-[40px] min-w-[36px] px-1.5 inline-flex items-center justify-center rounded-xl text-[11px] font-bold tabular-nums transition-colors ${
              playbackRate !== 1
                ? 'bg-[#C9A227]/25 text-[#F3DC94] border border-[#C9A227]/50'
                : 'text-slate-200 hover:bg-white/10'
            }`}
          >
            {playbackRate}x
          </button>

          <button
            type="button"
            onClick={toggleRepeat}
            aria-pressed={isRepeating}
            aria-label={isRepeating ? 'Disable repeat Surah' : 'Repeat Surah'}
            className={`tap-press min-h-[40px] min-w-[34px] inline-flex items-center justify-center rounded-xl transition-colors ${
              isRepeating
                ? 'bg-[#C9A227] text-[#061126]'
                : 'text-slate-200 hover:bg-white/10'
            }`}
          >
            {isRepeating ? (
              <Repeat1 className="h-4 w-4" />
            ) : (
              <Repeat className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => void togglePlayPause()}
            aria-label={isPlaying ? 'Pause recitation' : 'Play recitation'}
            className="tap-press min-h-[42px] min-w-[42px] mx-0.5 inline-flex items-center justify-center rounded-xl bg-[#C9A227] text-[#061126] hover:bg-[#E2C15A]"
          >
            {isBuffering ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : isPlaying ? (
              <Pause className="h-4 w-4 fill-current" />
            ) : (
              <Play className="h-4 w-4 fill-current ml-0.5" />
            )}
          </button>

          <button
            type="button"
            disabled={!hasNextSurah}
            onClick={() => void playNextSurah()}
            aria-label="Next Surah"
            className="tap-press min-h-[40px] min-w-[34px] inline-flex items-center justify-center rounded-xl text-[#F3DC94] hover:bg-white/10 disabled:opacity-35 disabled:pointer-events-none"
          >
            <SkipForward className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={stopAudio}
            aria-label="Stop and close audio player"
            className="tap-press min-h-[40px] min-w-[32px] inline-flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
