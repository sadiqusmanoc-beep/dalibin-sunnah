import React, {useEffect, useRef, useState} from 'react';
import {Pause, Play, Repeat1, Volume2} from 'lucide-react';
import {useAudio} from '../context/AudioContext';
import {OFFLINE_KHUSHUI_DUAS} from '../data/ramadanData';

interface OfflineDuasPlayerProps {
  largeText?: boolean;
}

function fmt(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const OfflineDuasPlayer: React.FC<OfflineDuasPlayerProps> = ({
  largeText = false,
}) => {
  const {isPlaying: quranPlaying, togglePlayPause: toggleQuranPlayPause} = useAudio();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [looping, setLooping] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = new Audio();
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
    if (audioRef.current) {
      audioRef.current.loop = looping;
    }
  }, [looping]);

  const toggleDua = async (id: string, src: string) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (activeId === id) {
      if (playing) {
        audio.pause();
      } else {
        if (quranPlaying) void toggleQuranPlayPause();
        try {
          await audio.play();
        } catch {
          // Ignore playback interruption
        }
      }
      return;
    }

    if (quranPlaying) void toggleQuranPlayPause();
    setActiveId(id);
    setCurrentTime(0);
    setDuration(0);
    audio.src = src;
    audio.loop = looping;
    audio.load();
    try {
      await audio.play();
    } catch {
      setPlaying(false);
    }
  };

  const handleSeek = (val: number) => {
    if (audioRef.current && duration > 0) {
      audioRef.current.currentTime = val;
      setCurrentTime(val);
    }
  };

  return (
    <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-4 sm:p-5 text-white border border-[#C9A227]/35 space-y-3.5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#F3DC94]">
            <Volume2 className="h-3.5 w-3.5" />
            <span>Sauraron Addu’o’i · Offline (Babu Data)</span>
          </div>
          <h2 className="mt-1 font-display text-lg font-bold text-white">
            Addu’o’in Khushu’i 5 (Mishary Alafasy)
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setLooping((v) => !v)}
          aria-pressed={looping}
          aria-label={looping ? 'Disable repeat dua' : 'Repeat dua'}
          title={looping ? 'Repeat: On' : 'Repeat'}
          className={`tap-press min-h-[38px] min-w-[38px] rounded-xl border inline-flex items-center justify-center shrink-0 transition-colors ${
            looping
              ? 'bg-[#C9A227] border-[#F3DC94] text-[#061126]'
              : 'bg-white/10 border-white/15 text-slate-200 hover:bg-white/15'
          }`}
        >
          <Repeat1 className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-2.5">
        {OFFLINE_KHUSHUI_DUAS.map((dua, idx) => {
          const isActive = activeId === dua.id;
          const isPlayingThis = isActive && playing;
          const pct =
            isActive && duration > 0
              ? Math.min(100, (currentTime / duration) * 100)
              : 0;

          return (
            <div
              key={dua.id}
              className={`rounded-xl border p-3.5 space-y-2.5 transition-colors ${
                isActive
                  ? 'bg-white/10 border-[#C9A227]/70'
                  : 'bg-white/5 border-white/10'
              }`}
            >
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => void toggleDua(dua.id, dua.audioSrc)}
                  aria-label={isPlayingThis ? `Pause ${dua.title}` : `Play ${dua.title}`}
                  className={`tap-press mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    isPlayingThis
                      ? 'bg-[#C9A227] text-[#061126]'
                      : 'bg-white/15 text-[#F3DC94] hover:bg-[#C9A227] hover:text-[#061126]'
                  }`}
                >
                  {isPlayingThis ? (
                    <Pause className="h-4 w-4 fill-current" />
                  ) : (
                    <Play className="h-4 w-4 fill-current ml-0.5" />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-semibold text-[#F3DC94] tabular-nums">
                    {idx + 1}. {dua.occasion}
                  </div>
                  <div className="text-sm font-bold text-white leading-snug">
                    {dua.title}
                  </div>
                  <div className="text-[11px] text-slate-300">{dua.source}</div>
                </div>
              </div>

              {isActive && (
                <div className="space-y-1">
                  <input
                    type="range"
                    min={0}
                    max={duration || 100}
                    value={duration ? currentTime : 0}
                    disabled={!duration}
                    onChange={(e) => handleSeek(Number(e.target.value))}
                    aria-label={`Progress for ${dua.title}`}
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
              )}

              <p
                dir="rtl"
                className={`text-right leading-[2] text-[#FBE8A6] ${
                  largeText ? 'text-xl' : 'text-lg'
                }`}
                style={{fontFamily: "'Amiri', 'Traditional Arabic', serif"}}
              >
                {dua.arabic}
              </p>
              <p
                className={`font-reading font-medium text-slate-100 leading-relaxed ${
                  largeText ? 'text-sm' : 'text-xs'
                }`}
              >
                {dua.hausa}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
