import React from 'react';
import {
  Loader2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  SkipForward,
  X,
} from 'lucide-react';
import {useAudio} from '../context/AudioContext';
import {QURAN_RECITERS} from '../data/recitersData';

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
    currentTime,
    duration,
    togglePlayPause,
    playNextSurah,
    skipBy,
    stopAudio,
  } = useAudio();

  if (!activeTrack) return null;

  const reciter =
    QURAN_RECITERS.find((r) => r.id === selectedReciterId) ?? QURAN_RECITERS[0];
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const hasNextSurah = activeTrack.surahNumber < 114;

  return (
    <div
      role="region"
      aria-label="Active Qur’an Recitation"
      className={`animate-player-in fixed left-0 right-0 lg:bottom-4 lg:left-auto lg:right-6 lg:w-[440px] z-[35] bg-[#081732]/95 dark:bg-[#0B1D3D]/95 backdrop-blur-md text-white border-t lg:border border-[#C9A227]/40 lg:rounded-2xl shadow-lg overflow-hidden ${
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

      <div className="px-3 py-2 flex items-center justify-between gap-1.5">
        {/* Tap title to jump straight to the playing Surah */}
        <button
          type="button"
          onClick={() => onOpenSurah(activeTrack.surahNumber)}
          className="tap-press min-h-[44px] flex-1 min-w-0 text-left flex flex-col justify-center pr-1"
        >
          <span className="text-xs font-semibold text-white truncate">
            {activeTrack.surahName}
          </span>
          <span className="text-[11px] text-[#E2C15A] truncate">
            {reciter.name}
          </span>
        </button>

        {/* Playback Controls: -10s, Play/Pause, +10s, Next Surah, Close */}
        <div className="flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            onClick={() => skipBy(-10)}
            aria-label="Rewind 10 seconds"
            className="tap-press relative min-h-[44px] min-w-[36px] inline-flex items-center justify-center rounded-xl text-slate-200 hover:bg-white/10"
          >
            <RotateCcw className="h-4 w-4" />
            <span className="absolute text-[8px] font-bold tabular-nums mt-0.5">
              10
            </span>
          </button>

          <button
            type="button"
            onClick={() => void togglePlayPause()}
            aria-label={isPlaying ? 'Pause recitation' : 'Play recitation'}
            className="tap-press min-h-[44px] min-w-[42px] inline-flex items-center justify-center rounded-xl bg-[#C9A227] text-[#061126] hover:bg-[#E2C15A]"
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
            onClick={() => skipBy(10)}
            aria-label="Forward 10 seconds"
            className="tap-press relative min-h-[44px] min-w-[36px] inline-flex items-center justify-center rounded-xl text-slate-200 hover:bg-white/10"
          >
            <RotateCw className="h-4 w-4" />
            <span className="absolute text-[8px] font-bold tabular-nums mt-0.5">
              10
            </span>
          </button>

          <button
            type="button"
            disabled={!hasNextSurah}
            onClick={() => void playNextSurah()}
            aria-label="Next Surah"
            className="tap-press min-h-[44px] min-w-[36px] inline-flex items-center justify-center rounded-xl text-[#F3DC94] hover:bg-white/10 disabled:opacity-35 disabled:pointer-events-none"
          >
            <SkipForward className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={stopAudio}
            aria-label="Stop and close audio player"
            className="tap-press min-h-[44px] min-w-[36px] inline-flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
