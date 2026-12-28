import React, {useEffect, useMemo, useState} from 'react';
import {CheckCircle2, Clock, RotateCcw, Search, X} from 'lucide-react';
import {ALL_SURAHS} from '../data/quranData';

type HifzStatus = 'none' | 'reviewing' | 'memorized';
type HifzFilter = 'all' | 'juz-amma' | 'memorized' | 'reviewing' | 'remaining';

const HIFZ_STORAGE_KEY = 'dalibin_hifz_v1';
const TOTAL_QURAN_AYAHS = ALL_SURAHS.reduce((sum, s) => sum + s.versesCount, 0);

function loadHifzMap(): Record<number, HifzStatus> {
  try {
    const raw = localStorage.getItem(HIFZ_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object'
      ? (parsed as Record<number, HifzStatus>)
      : {};
  } catch {
    return {};
  }
}

export const HifzTrackerView: React.FC = () => {
  const [statusMap, setStatusMap] = useState<Record<number, HifzStatus>>(() =>
    loadHifzMap(),
  );
  const [filter, setFilter] = useState<HifzFilter>('all');
  const [query, setQuery] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(HIFZ_STORAGE_KEY, JSON.stringify(statusMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [statusMap]);

  const cycleStatus = (surahNum: number) => {
    setStatusMap((prev) => {
      const curr: HifzStatus = prev[surahNum] ?? 'none';
      const next: HifzStatus =
        curr === 'none'
          ? 'reviewing'
          : curr === 'reviewing'
            ? 'memorized'
            : 'none';
      return {...prev, [surahNum]: next};
    });
  };

  const stats = useMemo(() => {
    let memorizedSurahs = 0;
    let reviewingSurahs = 0;
    let memorizedAyahs = 0;

    for (const s of ALL_SURAHS) {
      const st = statusMap[s.number] ?? 'none';
      if (st === 'memorized') {
        memorizedSurahs += 1;
        memorizedAyahs += s.versesCount;
      } else if (st === 'reviewing') {
        reviewingSurahs += 1;
      }
    }

    const ayahPct =
      TOTAL_QURAN_AYAHS > 0
        ? Math.round((memorizedAyahs / TOTAL_QURAN_AYAHS) * 100)
        : 0;

    return {memorizedSurahs, reviewingSurahs, memorizedAyahs, ayahPct};
  }, [statusMap]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_SURAHS.filter((s) => {
      const st: HifzStatus = statusMap[s.number] ?? 'none';
      if (filter === 'juz-amma' && s.number < 78) return false;
      if (filter === 'memorized' && st !== 'memorized') return false;
      if (filter === 'reviewing' && st !== 'reviewing') return false;
      if (filter === 'remaining' && st === 'memorized') return false;
      if (!q) return true;
      return (
        String(s.number) === q ||
        s.englishName.toLowerCase().includes(q) ||
        s.arabicName.includes(q)
      );
    });
  }, [filter, query, statusMap]);

  const filters: {id: HifzFilter; label: string}[] = [
    {id: 'all', label: 'All'},
    {id: 'juz-amma', label: 'Juz Amma'},
    {id: 'memorized', label: 'An Haddace'},
    {id: 'reviewing', label: 'Ana Bita'},
    {id: 'remaining', label: 'Sauran'},
  ];

  return (
    <div className="animate-view-in space-y-4">
      {/* Summary Header Card */}
      <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-[#C9A227]/35 space-y-4 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Hifz Tracker
            </h1>
            <p className="mt-0.5 text-xs text-[#F3DC94] font-medium">
              Lissafin Haddar Alƙur’ani
            </p>
          </div>
          <span className="text-2xl font-bold text-[#F3DC94] tabular-nums">
            {stats.ayahPct}%
          </span>
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-[#C9A227] transition-all duration-300"
            style={{width: `${stats.ayahPct}%`}}
          />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-xl bg-white/8 p-2.5 text-center border border-white/10">
            <div className="text-base sm:text-lg font-bold text-[#F3DC94] tabular-nums">
              {stats.memorizedSurahs}/114
            </div>
            <div className="text-[10px] text-slate-300">Surori</div>
          </div>
          <div className="rounded-xl bg-white/8 p-2.5 text-center border border-white/10">
            <div className="text-base sm:text-lg font-bold text-white tabular-nums">
              {stats.memorizedAyahs.toLocaleString()}
            </div>
            <div className="text-[10px] text-slate-300">Ayoyi</div>
          </div>
          <div className="rounded-xl bg-white/8 p-2.5 text-center border border-white/10">
            <div className="text-base sm:text-lg font-bold text-amber-300 tabular-nums">
              {stats.reviewingSurahs}
            </div>
            <div className="text-[10px] text-slate-300">Ana Bita</div>
          </div>
        </div>
      </section>

      {/* Search & Reset */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            inputMode="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Surah or number..."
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

        <button
          type="button"
          onClick={() => setConfirmReset((v) => !v)}
          aria-label="Reset progress"
          className="tap-press min-h-[44px] px-3 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-[#1A3361] bg-white dark:bg-[#0A1935] text-xs font-semibold text-[#081732] dark:text-slate-200 hover:border-rose-400 shrink-0"
        >
          <RotateCcw className="h-4 w-4 text-[#C9A227]" />
          <span>Reset</span>
        </button>
      </div>

      {confirmReset && (
        <div className="rounded-xl bg-rose-50 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-800/70 p-3 flex items-center justify-between gap-2">
          <span className="text-xs text-rose-900 dark:text-rose-200 font-medium">
            Clear all Hifz progress?
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setStatusMap({});
                setConfirmReset(false);
              }}
              className="tap-press min-h-[36px] px-3 rounded-lg bg-rose-600 text-xs font-semibold text-white"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="tap-press min-h-[36px] px-3 rounded-lg border border-slate-300 dark:border-[#1F3A6D] text-xs font-semibold text-[#081732] dark:text-slate-200"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1">
        {filters.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`tap-press min-h-[40px] px-3.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 border ${
                active
                  ? 'bg-[#081732] dark:bg-[#C9A227] text-[#F3DC94] dark:text-[#061126] border-[#C9A227]'
                  : 'bg-white dark:bg-[#0A1935] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1A3361]'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Tap Legend */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-medium text-slate-500 dark:text-slate-400 px-1">
        <span>Taɓa sura don canzawa:</span>
        <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
          <Clock className="h-3 w-3" /> Ana Bita
        </span>
        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-3 w-3" /> An Haddace
        </span>
      </div>

      {/* Surah List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {filtered.map((surah) => {
          const st: HifzStatus = statusMap[surah.number] ?? 'none';
          return (
            <button
              key={surah.number}
              type="button"
              onClick={() => cycleStatus(surah.number)}
              className={`tap-press rounded-2xl p-3.5 border text-left flex items-center justify-between gap-3 transition-colors shadow-xs ${
                st === 'memorized'
                  ? 'bg-[#081732] dark:bg-[#132C5C] border-[#C9A227] text-white'
                  : st === 'reviewing'
                    ? 'bg-amber-50/70 dark:bg-[#142542] border-amber-400/70 text-[#081732] dark:text-white'
                    : 'bg-white dark:bg-[#0A1935] border-slate-200/85 dark:border-[#1A3361] text-[#081732] dark:text-white hover:border-[#C9A227]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold tabular-nums ${
                    st === 'memorized'
                      ? 'bg-[#C9A227] text-[#061126]'
                      : st === 'reviewing'
                        ? 'bg-amber-400 text-[#061126]'
                        : 'bg-[#081732] dark:bg-[#153166] text-[#F3DC94]'
                  }`}
                >
                  {surah.number}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-bold truncate">
                    {surah.englishName}
                  </div>
                  <div
                    className={`text-[11px] tabular-nums ${
                      st === 'memorized'
                        ? 'text-slate-300'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {surah.versesCount} Ayoyi
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span
                  dir="rtl"
                  className={`text-base font-medium ${
                    st === 'memorized'
                      ? 'text-[#F3DC94]'
                      : 'text-[#0E244D] dark:text-[#F3DC94]'
                  }`}
                >
                  {surah.arabicName}
                </span>
                {st === 'memorized' ? (
                  <CheckCircle2 className="h-5 w-5 text-[#C9A227]" />
                ) : st === 'reviewing' ? (
                  <Clock className="h-5 w-5 text-amber-500" />
                ) : (
                  <span className="h-5 w-5 rounded-full border-2 border-slate-300 dark:border-slate-600" />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
