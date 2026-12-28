import React, {useEffect} from 'react';
import {
  Loader2,
  Pause,
  Play,
  Repeat,
  Repeat1,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  Volume2,
  WifiOff,
} from 'lucide-react';
import {PLAYBACK_SPEEDS, useAudio} from '../context/AudioContext';
import {
  getRelativeAvailableSurah,
  isSurahAvailableForReciter,
  QURAN_RECITERS,
} from '../data/recitersData';

interface SurahAudioBarProps {
  surahNumber: number;
  surahName: string;
  arabicName: string;
  onSelectSurahNumber?: (surahNumber: number) => void;
}

function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const SurahAudioBar: React.FC<SurahAudioBarProps> = ({
  surahNumber,
  surahName,
  arabicName,
  onSelectSurahNumber,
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
    audioError,
    prewarmSurahAudio,
    setSelectedReciterId,
    toggleRepeat,
    setPlaybackRate,
    playOrToggleSurah,
    playSurahByNumber,
    seekTo,
    skipBy,
  } = useAudio();

  useEffect(() => {
    prewarmSurahAudio(surahNumber);
  }, [prewarmSurahAudio, surahNumber, selectedReciterId]);

  const isThisSurahActive = activeTrack?.surahNumber === surahNumber;
  const activePlaying = isThisSurahActive && isPlaying;
  const activeBuffering = isThisSurahActive && isBuffering;
  const shownTime = isThisSurahActive ? currentTime : 0;
  const shownDuration = isThisSurahActive ? duration : 0;

  const activeReciter =
    QURAN_RECITERS.find((r) => r.id === selectedReciterId) ?? QURAN_RECITERS[0];

  const prevSurahTarget = getRelativeAvailableSurah(activeReciter, surahNumber, -1);
  const nextSurahTarget = getRelativeAvailableSurah(activeReciter, surahNumber, 1);
  const hasPrevSurah = prevSurahTarget !== null;
  const hasNextSurah = nextSurahTarget !== null;
  const isAvailableForReciter = isSurahAvailableForReciter(
    activeReciter,
    surahNumber,
  );

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isThisSurahActive) return;
    seekTo(Number(e.target.value));
  };

  const handleSwitchSurah = (targetNumber: number | null) => {
    if (!targetNumber || targetNumber < 1 || targetNumber > 114) return;
    onSelectSurahNumber?.(targetNumber);
    void playSurahByNumber(targetNumber);
  };

  return (
    <div className="space-y-3">
      {/* Reciter Selector */}
      <div className="flex items-center gap-2">
        <Volume2
          className="h-4 w-4 text-[#E2C15A] shrink-0"
          aria-hidden="true"
        />
        <label htmlFor="surah-reciter-select" className="sr-only">
          Select Qur’an Reciter
        </label>
        <select
          id="surah-reciter-select"
          value={selectedReciterId}
          onChange={(e) => setSelectedReciterId(e.target.value)}
          className="tap-press min-h-[44px] w-full rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 px-3 text-xs font-medium text-white focus:border-[#E2C15A] focus:outline-none truncate"
        >
          {QURAN_RECITERS.map((reciter) => (
            <option
              key={reciter.id}
              value={reciter.id}
              className="bg-[#081732] text-white"
            >
              {reciter.name} · {reciter.style}
            </option>
          ))}
        </select>
      </div>

      {/* Seek Bar & Timestamps */}
      <div className="space-y-1.5">
        <input
          type="range"
          min={0}
          max={shownDuration || 100}
          value={shownDuration ? shownTime : 0}
          disabled={!shownDuration}
          onChange={handleSeek}
          aria-label="Audio playback progress"
          style={{
            background: `linear-gradient(to right, #E2C15A ${
              shownDuration > 0
                ? Math.min(100, (shownTime / shownDuration) * 100)
                : 0
            }%, rgba(255, 255, 255, 0.2) ${
              shownDuration > 0
                ? Math.min(100, (shownTime / shownDuration) * 100)
                : 0
            }%)`,
          }}
          className="silk-slider w-full disabled:opacity-50"
        />
        <div className="flex items-center justify-between text-[11px] text-slate-300 tabular-nums">
          <span>{formatAudioTime(shownTime)}</span>
          <span>{shownDuration ? formatAudioTime(shownDuration) : 'Stream'}</span>
        </div>
      </div>

      {/* Transport Controls: Prev Surah, -10s, Play/Pause, +10s, Next Surah */}
      <div className="flex items-center justify-between sm:justify-center gap-2 sm:gap-3">
        <button
          type="button"
          disabled={!hasPrevSurah}
          onClick={() => handleSwitchSurah(prevSurahTarget)}
          aria-label="Previous Surah"
          className="tap-press min-h-[44px] min-w-[44px] px-2.5 inline-flex items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/15 disabled:opacity-35 disabled:pointer-events-none"
        >
          <SkipBack className="h-4 w-4" />
        </button>

        <button
          type="button"
          disabled={!isThisSurahActive}
          onClick={() => skipBy(-10)}
          aria-label="Rewind 10 seconds"
          className="tap-press relative min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/15 disabled:opacity-40 disabled:pointer-events-none"
        >
          <RotateCcw className="h-4 w-4" />
          <span className="absolute text-[8px] font-bold tabular-nums mt-0.5">
            10
          </span>
        </button>

        <button
          type="button"
          onClick={() =>
            void playOrToggleSurah({
              surahNumber,
              surahName,
              arabicName,
            })
          }
          aria-label={
            activePlaying
              ? `Pause ${surahName} by ${activeReciter.name}`
              : `Play ${surahName} by ${activeReciter.name}`
          }
          className="tap-press min-h-[44px] min-w-[58px] inline-flex items-center justify-center rounded-xl bg-[#C9A227] text-[#061126] hover:bg-[#E2C15A] shadow-sm"
        >
          {activeBuffering ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : activePlaying ? (
            <Pause className="h-5 w-5 fill-current" />
          ) : (
            <Play className="h-5 w-5 fill-current ml-0.5" />
          )}
        </button>

        <button
          type="button"
          disabled={!isThisSurahActive}
          onClick={() => skipBy(10)}
          aria-label="Forward 10 seconds"
          className="tap-press relative min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/15 disabled:opacity-40 disabled:pointer-events-none"
        >
          <RotateCw className="h-4 w-4" />
          <span className="absolute text-[8px] font-bold tabular-nums mt-0.5">
            10
          </span>
        </button>

        <button
          type="button"
          disabled={!hasNextSurah}
          onClick={() => handleSwitchSurah(nextSurahTarget)}
          aria-label="Next Surah"
          className="tap-press min-h-[44px] min-w-[44px] px-2.5 inline-flex items-center justify-center gap-1 rounded-xl bg-white/10 text-[#F3DC94] hover:bg-white/15 disabled:opacity-35 disabled:pointer-events-none"
        >
          <SkipForward className="h-4 w-4" />
        </button>
      </div>

      {/* Repeat Surah & Playback Speed Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <button
          type="button"
          onClick={toggleRepeat}
          aria-pressed={isRepeating}
          aria-label={isRepeating ? 'Disable repeat Surah' : 'Repeat Surah'}
          title={isRepeating ? 'Repeat: On' : 'Repeat Surah'}
          className={`tap-press min-h-[38px] min-w-[38px] px-2.5 rounded-xl border inline-flex items-center justify-center transition-colors ${
            isRepeating
              ? 'bg-[#C9A227] border-[#F3DC94] text-[#061126]'
              : 'bg-white/8 border-white/15 text-slate-200 hover:bg-white/15'
          }`}
        >
          {isRepeating ? (
            <Repeat1 className="h-4 w-4" />
          ) : (
            <Repeat className="h-4 w-4" />
          )}
        </button>

        <div
          className="flex items-center gap-1 rounded-xl bg-white/8 border border-white/15 p-1"
          role="group"
          aria-label="Playback speed"
        >
          {PLAYBACK_SPEEDS.map((spd) => {
            const active = playbackRate === spd;
            return (
              <button
                key={spd}
                type="button"
                onClick={() => setPlaybackRate(spd)}
                className={`tap-press min-h-[30px] px-2 rounded-lg text-[11px] font-bold tabular-nums transition-colors ${
                  active
                    ? 'bg-[#C9A227] text-[#061126]'
                    : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                {spd}x
              </button>
            );
          })}
        </div>
      </div>

      {(!isAvailableForReciter || (isThisSurahActive && audioError)) && (
        <div className="flex items-center gap-1.5 text-[11px] text-[#F3DC94]">
          <WifiOff className="h-3.5 w-3.5 shrink-0" />
          <span>
            {isThisSurahActive && audioError
              ? audioError
              : 'Wannan surar ba ta samuwa a wannan riwayar. Za ka iya zaɓar Hafs ko wani malami.'}
          </span>
        </div>
      )}
    </div>
  );
};
