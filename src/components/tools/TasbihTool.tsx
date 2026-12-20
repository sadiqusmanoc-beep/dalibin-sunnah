import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  CheckCircle2,
  Minus,
  RotateCcw,
  Smartphone,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {useAuth} from '../../context/AuthContext';
import {syncTasbihToCloud} from '../../utils/cloudSync';

interface DhikrPreset {
  id: string;
  label: string;
  arabic: string;
  hausa: string;
  defaultTarget: number;
}

const PRESETS: DhikrPreset[] = [
  {
    id: 'subhanallah',
    label: 'Subhanallah',
    arabic: 'سُبْحَانَ اللَّهِ',
    hausa: 'Tsarki ya tabbata ga Allah',
    defaultTarget: 33,
  },
  {
    id: 'alhamdulillah',
    label: 'Alhamdulillah',
    arabic: 'الْحَمْدُ لِلَّهِ',
    hausa: 'Dukkan godiya ta Allah ce',
    defaultTarget: 33,
  },
  {
    id: 'allahuakbar',
    label: 'Allahu Akbar',
    arabic: 'اللَّهُ أَكْبَرُ',
    hausa: 'Allah ne Mafi girma',
    defaultTarget: 34,
  },
  {
    id: 'istighfar',
    label: 'Astaghfirullah',
    arabic: 'أَسْتَغْفِرُ اللَّهَ',
    hausa: 'Ina neman gafarar Allah',
    defaultTarget: 100,
  },
  {
    id: 'tahlil',
    label: 'La ilaha illAllah',
    arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ',
    hausa: 'Babu abin bautawa da gaskiya sai Allah',
    defaultTarget: 100,
  },
  {
    id: 'salawat',
    label: 'Salawat',
    arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ',
    hausa: 'Ya Allah Ka yi salati ga Muhammadu ﷺ',
    defaultTarget: 100,
  },
  {
    id: 'subhanallahi-wabihamdihi',
    label: 'Subhanallahi wa Bihamdihi',
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    hausa: 'Tsarki ya tabbata ga Allah tare da godiya gare Shi',
    defaultTarget: 100,
  },
  {
    id: 'hawqalah',
    label: 'La Hawla wa La Quwwata',
    arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    hausa: 'Babu dabara ko ƙarfi sai da taimakon Allah',
    defaultTarget: 33,
  },
];

const PRAYER_CHAIN: {id: string; target: number}[] = [
  {id: 'subhanallah', target: 33},
  {id: 'alhamdulillah', target: 33},
  {id: 'allahuakbar', target: 34},
];

const STORAGE_KEY = 'dalibin_tasbih_state_v1';

interface TasbihState {
  counts: Record<string, number>;
  totalLifetime: number;
  vibrate: boolean;
  sound?: boolean;
}

function loadTasbih(): TasbihState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as TasbihState;
      return {
        counts: parsed.counts ?? {},
        totalLifetime: Number(parsed.totalLifetime) || 0,
        vibrate: parsed.vibrate ?? true,
        sound: parsed.sound ?? true,
      };
    }
  } catch {
    // Ignore storage error
  }
  return {counts: {}, totalLifetime: 0, vibrate: true, sound: true};
}

function playSoftClick(accent: boolean, audioCtxRef: React.MutableRefObject<AudioContext | null>) {
  try {
    const Ctx = window.AudioContext || (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new Ctx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = accent ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(accent ? 880 : 620, now);
    osc.frequency.exponentialRampToValueAtTime(accent ? 440 : 280, now + 0.045);
    gain.gain.setValueAtTime(accent ? 0.14 : 0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  } catch {
    // Ignore Web Audio errors
  }
}

export const TasbihTool: React.FC = () => {
  const {user, authReady} = useAuth();
  const [state, setState] = useState<TasbihState>(loadTasbih);
  const [selectedId, setSelectedId] = useState<string>(PRESETS[0].id);
  const [target, setTarget] = useState<number>(PRESETS[0].defaultTarget);
  const [sallahChainMode, setSallahChainMode] = useState(false);
  const [chainStep, setChainStep] = useState(0);
  const [chainCount, setChainCount] = useState(0);
  const [chainDone, setChainDone] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);
  const dirtyRef = useRef(false);
  const syncTimerRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const activeChainSpec = PRAYER_CHAIN[chainStep];
  const effectiveId = sallahChainMode ? activeChainSpec.id : selectedId;
  const effectiveTarget = sallahChainMode ? activeChainSpec.target : target;

  const preset = useMemo(
    () => PRESETS.find((p) => p.id === effectiveId) ?? PRESETS[0],
    [effectiveId],
  );

  const count = state.counts[effectiveId] ?? 0;

  useEffect(() => {
    const onHydrated = () => {
      dirtyRef.current = false;
      setState(loadTasbih());
    };
    window.addEventListener('dalibin:tasbih-hydrated', onHydrated);
    return () => window.removeEventListener('dalibin:tasbih-hydrated', onHydrated);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage error
    }
    if (!dirtyRef.current || !authReady || !user || !user.emailVerified) return;
    if (syncTimerRef.current !== null) {
      window.clearTimeout(syncTimerRef.current);
    }
    const uid = user.uid;
    syncTimerRef.current = window.setTimeout(() => {
      dirtyRef.current = false;
      void syncTasbihToCloud(uid, {
        subhanallah: state.counts.subhanallah ?? 0,
        alhamdulillah: state.counts.alhamdulillah ?? 0,
        allahuakbar: state.counts.allahuakbar ?? 0,
        istighfar: state.counts.istighfar ?? 0,
        tahlil: state.counts.tahlil ?? 0,
        salawat: state.counts.salawat ?? 0,
        totalLifetime: state.totalLifetime,
      });
    }, 1800);
    return () => {
      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current);
      }
    };
  }, [state, authReady, user]);

  // Display value inside the ring
  const displayCount = sallahChainMode ? chainCount : count;
  const rounds =
    !sallahChainMode && effectiveTarget > 0 ? Math.floor(count / effectiveTarget) : 0;
  const inRoundCount = useMemo(() => {
    if (sallahChainMode) return chainCount;
    if (effectiveTarget <= 0) return count;
    if (count === 0) return 0;
    const rem = count % effectiveTarget;
    return rem === 0 ? effectiveTarget : rem;
  }, [sallahChainMode, chainCount, effectiveTarget, count]);

  const progress =
    effectiveTarget > 0 ? Math.min(1, inRoundCount / effectiveTarget) : 0;

  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - progress);

  const handleSelectPreset = (p: DhikrPreset) => {
    setSallahChainMode(false);
    setChainDone(false);
    setSelectedId(p.id);
    setTarget(p.defaultTarget);
    setJustCompleted(false);
  };

  const toggleSallahChainMode = () => {
    if (sallahChainMode) {
      setSallahChainMode(false);
      setChainDone(false);
      setJustCompleted(false);
    } else {
      setSallahChainMode(true);
      setChainStep(0);
      setChainCount(0);
      setChainDone(false);
      setJustCompleted(false);
    }
  };

  const handleTap = useCallback(() => {
    if (sallahChainMode) {
      const nextStepCount = chainCount + 1;
      const stepTarget = PRAYER_CHAIN[chainStep].target;
      const completedStep = nextStepCount >= stepTarget;

      if (state.sound) {
        playSoftClick(completedStep, audioCtxRef);
      }
      if (state.vibrate && 'vibrate' in navigator) {
        try {
          navigator.vibrate(completedStep ? [35, 35, 65] : 15);
        } catch {
          // Ignore vibrate errors
        }
      }

      dirtyRef.current = true;
      setState((prev) => ({
        ...prev,
        counts: {
          ...prev.counts,
          [effectiveId]: (prev.counts[effectiveId] ?? 0) + 1,
        },
        totalLifetime: prev.totalLifetime + 1,
      }));

      if (completedStep) {
        if (chainStep < PRAYER_CHAIN.length - 1) {
          setChainStep((s) => s + 1);
          setChainCount(0);
          setChainDone(false);
          setJustCompleted(true);
        } else {
          // Finished full 100 Tasbihin Bayan Sallah -> stay on 34 briefly or reset cleanly on next tap
          setChainCount(stepTarget);
          setChainDone(true);
          setJustCompleted(true);
          window.setTimeout(() => {
            setChainStep(0);
            setChainCount(0);
            setChainDone(false);
          }, 1200);
        }
      } else {
        setChainCount(nextStepCount);
        setChainDone(false);
        setJustCompleted(false);
      }
      return;
    }

    const next = count + 1;
    const hitTarget = effectiveTarget > 0 && next % effectiveTarget === 0;

    if (state.sound) {
      playSoftClick(hitTarget, audioCtxRef);
    }
    if (state.vibrate && 'vibrate' in navigator) {
      try {
        navigator.vibrate(hitTarget ? [35, 35, 65] : 15);
      } catch {
        // Ignore vibrate errors
      }
    }

    dirtyRef.current = true;
    setJustCompleted(hitTarget);
    setState((prev) => ({
      ...prev,
      counts: {...prev.counts, [effectiveId]: next},
      totalLifetime: prev.totalLifetime + 1,
    }));
  }, [
    sallahChainMode,
    chainCount,
    chainStep,
    state.sound,
    state.vibrate,
    effectiveId,
    count,
    effectiveTarget,
  ]);

  const handleUndo = () => {
    if (sallahChainMode) {
      if (chainCount <= 0) return;
      dirtyRef.current = true;
      setChainCount((c) => Math.max(0, c - 1));
      setChainDone(false);
      setJustCompleted(false);
      setState((prev) => ({
        ...prev,
        counts: {
          ...prev.counts,
          [effectiveId]: Math.max(0, (prev.counts[effectiveId] ?? 0) - 1),
        },
        totalLifetime: Math.max(0, prev.totalLifetime - 1),
      }));
      return;
    }
    if (count <= 0) return;
    dirtyRef.current = true;
    setJustCompleted(false);
    setState((prev) => ({
      ...prev,
      counts: {...prev.counts, [effectiveId]: Math.max(0, count - 1)},
      totalLifetime: Math.max(0, prev.totalLifetime - 1),
    }));
  };

  const handleReset = () => {
    dirtyRef.current = true;
    setJustCompleted(false);
    setChainDone(false);
    if (sallahChainMode) {
      setChainStep(0);
      setChainCount(0);
      return;
    }
    setState((prev) => ({
      ...prev,
      counts: {...prev.counts, [effectiveId]: 0},
    }));
  };

  return (
    <div className="animate-view-in space-y-4">
      {/* Header Banner */}
      <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-transparent dark:border-[#1B3566] shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Tasbih
            </h1>
            <p className="mt-0.5 text-xs font-medium text-[#E2C15A] tabular-nums">
              Jimilla: {state.totalLifetime.toLocaleString()}
            </p>
          </div>
          <button
            type="button"
            onClick={toggleSallahChainMode}
            className={`tap-press min-h-[40px] px-3.5 rounded-xl text-xs font-semibold border whitespace-nowrap ${
              sallahChainMode
                ? 'bg-[#C9A227] border-[#C9A227] text-[#061126]'
                : 'bg-white/10 border-white/15 text-[#F3DC94] hover:bg-white/15'
            }`}
          >
            After Prayer (33-33-34)
          </button>
        </div>
      </section>

      {/* Preset Selector */}
      {!sallahChainMode && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {PRESETS.map((p) => {
            const active = p.id === selectedId;
            const pCount = state.counts[p.id] ?? 0;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectPreset(p)}
                className={`tap-press min-h-[44px] rounded-xl px-3 py-2 text-left border ${
                  active
                    ? 'bg-[#081732] dark:bg-[#C9A227] text-white dark:text-[#061126] border-[#081732] dark:border-[#C9A227] shadow-xs'
                    : 'bg-white dark:bg-[#0A1935] text-[#081732] dark:text-slate-100 border-slate-200 dark:border-[#1A3361] hover:border-[#C9A227]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold truncate">{p.label}</span>
                  <span
                    className={`text-[11px] font-semibold tabular-nums shrink-0 ${
                      active
                        ? 'text-[#F3DC94] dark:text-[#061126]'
                        : 'text-[#9A7815] dark:text-[#E2C15A]'
                    }`}
                  >
                    {pCount}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Guided Bayan Sallah Stepper */}
      {sallahChainMode && (
        <div className="grid grid-cols-3 gap-2">
          {PRAYER_CHAIN.map((step, idx) => {
            const stepPreset = PRESETS.find((p) => p.id === step.id)!;
            const current = idx === chainStep;
            const finished = idx < chainStep || (idx === 2 && chainDone);
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => {
                  setChainStep(idx);
                  setChainCount(0);
                  setChainDone(false);
                }}
                className={`tap-press min-h-[44px] rounded-xl px-2.5 py-2 border text-center ${
                  current
                    ? 'bg-[#081732] dark:bg-[#C9A227] border-[#C9A227] text-white dark:text-[#061126]'
                    : finished
                      ? 'bg-[#C9A227]/15 border-[#C9A227]/60 text-[#9A7815] dark:text-[#F3DC94]'
                      : 'bg-white dark:bg-[#0A1935] border-slate-200 dark:border-[#1A3361] text-slate-600 dark:text-slate-300'
                }`}
              >
                <div className="text-[11px] font-bold truncate">
                  {stepPreset.label}
                </div>
                <div className="text-[10px] font-semibold tabular-nums opacity-85">
                  {finished ? `${step.target}/${step.target}` : current ? `${chainCount}/${step.target}` : `0/${step.target}`}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Main Tactile Counter Surface */}
      <section className="animate-card-enter rounded-2xl bg-white dark:bg-[#0A1935] p-5 sm:p-6 border border-slate-200/90 dark:border-[#1A3361] flex flex-col items-center text-center space-y-5 shadow-xs">
        <div className="space-y-1">
          <p
            dir="rtl"
            className="text-2xl sm:text-3xl font-semibold text-[#081732] dark:text-[#F3DC94] leading-relaxed"
          >
            {preset.arabic}
          </p>
          <p className="font-reading text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            {preset.hausa}
          </p>
        </div>

        {/* Big Progress Ring Tap Target */}
        <button
          type="button"
          onClick={handleTap}
          aria-label={`Count ${preset.label}`}
          className={`relative flex h-56 w-56 items-center justify-center rounded-full active:scale-[0.94] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] select-none touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227] ${
            justCompleted || chainDone
              ? 'shadow-[0_0_36px_-8px_rgba(201,162,39,0.5)]'
              : ''
          }`}
        >
          <svg
            className="h-full w-full -rotate-90"
            viewBox="0 0 200 200"
            aria-hidden="true"
          >
            <circle
              cx="100"
              cy="100"
              r={radius}
              stroke="currentColor"
              strokeWidth="10"
              fill="none"
              className="text-slate-100 dark:text-[#112752]"
            />
            <circle
              cx="100"
              cy="100"
              r={radius}
              stroke="currentColor"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeOffset}
              className={`transition-[stroke-dashoffset,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                justCompleted || chainDone
                  ? 'text-[#C9A227]'
                  : 'text-[#081732] dark:text-[#E2C15A]'
              }`}
            />
          </svg>

          <div
            className={`absolute inset-0 flex flex-col items-center justify-center rounded-full ${
              justCompleted ? 'animate-pop' : ''
            }`}
          >
            {chainDone ? (
              <CheckCircle2 className="h-12 w-12 text-[#C9A227]" />
            ) : (
              <span className="text-5xl font-bold text-[#081732] dark:text-white tabular-nums tracking-tight">
                {effectiveTarget > 0 && !sallahChainMode ? inRoundCount : displayCount}
              </span>
            )}
            <span className="mt-1.5 text-xs font-semibold text-[#9A7815] dark:text-[#E2C15A] tabular-nums">
              {chainDone
                ? 'An Kammala 100'
                : effectiveTarget > 0
                  ? `${inRoundCount} / ${effectiveTarget}`
                  : 'Ba iyaka · Danna'}
            </span>
            {!sallahChainMode && rounds > 0 && (
              <span className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                Zagaye: {rounds} · Jimilla: {count}
              </span>
            )}
          </div>
        </button>

        {/* Controls: Target Selector & Quick Actions */}
        <div className="w-full space-y-3 pt-2 border-t border-slate-100 dark:border-[#162D57]">
          {!sallahChainMode && (
            <div className="grid grid-cols-4 gap-2">
              {[
                {label: '33', value: 33},
                {label: '34', value: 34},
                {label: '100', value: 100},
                {label: 'Unlimited', value: 0},
              ].map((opt) => {
                const active = target === opt.value;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => {
                      setTarget(opt.value);
                      setJustCompleted(false);
                    }}
                    className={`tap-press min-h-[44px] rounded-xl text-xs font-semibold border whitespace-nowrap ${
                      active
                        ? 'bg-[#081732] dark:bg-[#C9A227] text-[#F3DC94] dark:text-[#061126] border-[#081732] dark:border-[#C9A227]'
                        : 'bg-[#F6F8FC] dark:bg-[#061126] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1A3361] hover:border-[#C9A227]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}

          <div className="grid grid-cols-4 gap-2">
            <button
              type="button"
              onClick={() =>
                setState((prev) => ({...prev, sound: !prev.sound}))
              }
              aria-label="Tap sound"
              className={`tap-press min-h-[44px] px-2 inline-flex items-center justify-center gap-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap ${
                state.sound
                  ? 'border-[#C9A227]/60 text-[#081732] dark:text-[#F3DC94]'
                  : 'border-slate-200 dark:border-[#1F3A6D] text-slate-500 dark:text-slate-400'
              }`}
            >
              {state.sound ? (
                <Volume2 className="h-4 w-4 text-[#C9A227]" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
              <span>Sound</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setState((prev) => ({...prev, vibrate: !prev.vibrate}))
              }
              aria-label="Vibration"
              className={`tap-press min-h-[44px] px-2 inline-flex items-center justify-center gap-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap ${
                state.vibrate
                  ? 'border-[#C9A227]/60 text-[#081732] dark:text-[#F3DC94]'
                  : 'border-slate-200 dark:border-[#1F3A6D] text-slate-500 dark:text-slate-400'
              }`}
            >
              <Smartphone
                className={`h-4 w-4 ${state.vibrate ? 'text-[#C9A227]' : ''}`}
              />
              <span>Vibrate</span>
            </button>

            <button
              type="button"
              onClick={handleUndo}
              disabled={displayCount <= 0}
              aria-label="Subtract one"
              className="tap-press min-h-[44px] px-2 inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 dark:border-[#1F3A6D] text-xs font-semibold text-[#081732] dark:text-white hover:border-[#C9A227] disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap"
            >
              <Minus className="h-4 w-4 text-[#9A7815] dark:text-[#E2C15A]" />
              <span>-1</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset counter"
              className="tap-press min-h-[44px] px-2 inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 dark:border-[#1F3A6D] text-xs font-semibold text-[#081732] dark:text-white hover:border-[#C9A227] whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4 text-[#9A7815] dark:text-[#E2C15A]" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
