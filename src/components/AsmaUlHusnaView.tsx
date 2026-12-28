import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Pause, Play, Repeat1, Search, Volume2, X} from 'lucide-react';
import {
  ASMA_UL_HUSNA,
  ASMA_UL_HUSNA_AUDIO_SRC,
  ASMA_UL_HUSNA_HADITH,
} from '../data/asmaUlHusnaData';
import {useAudio} from '../context/AudioContext';
import {ShareButton} from './ShareButton';

function fmt(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const AsmaUlHusnaView: React.FC = () => {
  const {isPlaying: quranPlaying, togglePlayPause: toggleQuranPlayPause} = useAudio();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [looping, setLooping] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const audio = new Audio(ASMA_UL_HUSNA_AUDIO_SRC);
    audio.preload = 'metadata';
    audioRef.current = audio;

    const onTime = () => setCurrentTime(audio.currentTime || 0);
    const onMeta = () => setDuration(audio.duration || 0);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnded = () => {
      if (audio.loop) return;
      setPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('loadedmetadata', onMeta);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('loadedmetadata', onMeta);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.loop = looping;
  }, [looping]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
    } else {
      if (quranPlaying) void toggleQuranPlayPause();
      try {
        await audio.play();
      } catch {
        setPlaying(false);
      }
    }
  };

  const handleSeek = (val: number) => {
    if (audioRef.current && duration > 0) {
      audioRef.current.currentTime = val;
      setCurrentTime(val);
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ASMA_UL_HUSNA;
    return ASMA_UL_HUSNA.filter(
      (item) =>
        String(item.number) === q ||
        item.arabic.includes(q) ||
        item.transliteration.toLowerCase().includes(q) ||
        item.hausa.toLowerCase().includes(q),
    );
  }, [query]);

  const pct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="animate-view-in space-y-4">
      {/* Header + Offline Audio Player */}
      <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-[#C9A227]/35 space-y-4 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Asma’ul Husna
            </h1>
            <p className="mt-0.5 text-xs text-[#F3DC94] font-medium">
              Sunayen Allah 99 · Offline Audio
            </p>
          </div>
          <ShareButton
            variant="dark"
            title="Asma’ul Husna"
            text={`${ASMA_UL_HUSNA_HADITH.arabic}\n\n${ASMA_UL_HUSNA_HADITH.hausa}\n— ${ASMA_UL_HUSNA_HADITH.source}\n\nDaga Manhajar Ɗalibin Sunnah`}
          />
        </div>

        {/* Bundled Offline Audio Controls */}
        <div className="rounded-xl bg-white/8 border border-white/15 p-3.5 space-y-2.5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void togglePlay()}
              aria-label={playing ? 'Pause Asma’ul Husna' : 'Play Asma’ul Husna'}
              className="tap-press flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C9A227] text-[#061126] hover:bg-[#E2C15A] transition-colors"
            >
              {playing ? (
                <Pause className="h-4 w-4 fill-current" />
              ) : (
                <Play className="h-4 w-4 fill-current ml-0.5" />
              )}
            </button>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                <Volume2 className="h-3.5 w-3.5 text-[#F3DC94] shrink-0" />
                <span className="truncate">Sauraron Sunayen Allah 99</span>
              </div>
              <div className="mt-1.5 space-y-1">
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  value={duration ? currentTime : 0}
                  disabled={!duration}
                  onChange={(e) => handleSeek(Number(e.target.value))}
                  aria-label="Asma’ul Husna audio progress"
                  style={{
                    background: `linear-gradient(to right, #E2C15A ${pct}%, rgba(255,255,255,0.2) ${pct}%)`,
                  }}
                  className="silk-slider w-full"
                />
                <div className="flex justify-between text-[10px] text-slate-300 tabular-nums">
                  <span>{fmt(currentTime)}</span>
                  <span>{duration ? fmt(duration) : '--:--'}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setLooping((v) => !v)}
              aria-pressed={looping}
              aria-label={looping ? 'Disable repeat' : 'Repeat audio'}
              className={`tap-press h-10 w-10 shrink-0 rounded-xl border inline-flex items-center justify-center transition-colors ${
                looping
                  ? 'bg-[#C9A227] border-[#F3DC94] text-[#061126]'
                  : 'bg-white/10 border-white/15 text-slate-200 hover:bg-white/15'
              }`}
            >
              <Repeat1 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Authentic Hadith Virtue Card */}
      <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 border border-slate-200/85 dark:border-[#1A3361] space-y-2 shadow-xs">
        <p
          dir="rtl"
          className="text-right text-lg leading-[2] text-[#081732] dark:text-[#F3DC94]"
          style={{fontFamily: "'Amiri', 'Traditional Arabic', serif"}}
        >
          {ASMA_UL_HUSNA_HADITH.arabic}
        </p>
        <p className="font-reading text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 leading-relaxed">
          {ASMA_UL_HUSNA_HADITH.hausa}
        </p>
        <p className="text-[11px] font-semibold text-[#9A7815] dark:text-[#E2C15A]">
          {ASMA_UL_HUSNA_HADITH.source}
        </p>
      </section>

      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          type="text"
          inputMode="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, number, or Hausa meaning..."
          aria-label="Search 99 Names of Allah"
          className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-[#1A3361] bg-white dark:bg-[#0A1935] pl-10 pr-10 text-sm text-[#081732] dark:text-white placeholder:text-slate-400 focus:border-[#081732] dark:focus:border-[#C9A227] focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="tap-press absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9 inline-flex items-center justify-center rounded-lg text-slate-400"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* 99 Names Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#0A1935] p-8 text-center border border-slate-200/80 dark:border-[#1A3361] text-sm text-slate-500 dark:text-slate-400">
          No name matches “{query}”.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {filtered.map((item) => (
            <article
              key={item.number}
              className="rounded-2xl bg-white dark:bg-[#0A1935] p-3.5 border border-slate-200/85 dark:border-[#1A3361] hover:border-[#C9A227]/60 shadow-xs flex flex-col justify-between gap-2 text-center transition-colors"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="inline-flex h-6 min-w-[24px] px-1.5 items-center justify-center rounded-lg bg-[#081732] dark:bg-[#153166] text-[10px] font-bold text-[#F3DC94] tabular-nums">
                  {item.number}
                </span>
                <ShareButton
                  variant="subtle"
                  title={`${item.number}. ${item.transliteration}`}
                  text={`${item.arabic}\n${item.transliteration}\n${item.hausa}\n\n(Asma’ul Husna · Ɗalibin Sunnah)`}
                />
              </div>

              <p
                dir="rtl"
                className="text-2xl sm:text-[26px] leading-[1.6] text-[#081732] dark:text-[#F3DC94]"
                style={{fontFamily: "'Amiri', 'Traditional Arabic', serif"}}
              >
                {item.arabic}
              </p>

              <div className="space-y-0.5">
                <h2 className="text-xs sm:text-sm font-bold text-[#081732] dark:text-white leading-snug">
                  {item.transliteration}
                </h2>
                <p className="font-reading text-[11px] font-medium text-slate-600 dark:text-slate-300 leading-snug">
                  {item.hausa}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
