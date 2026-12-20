import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import {
  ALL_SURAHS,
  BUNDLED_SURAHS,
  type AyahItem,
  type SurahMeta,
} from '../data/quranData';
import {SurahAudioBar} from './SurahAudioBar';
import {BookmarkButton} from './BookmarkButton';
import {ShareButton} from './ShareButton';
import {recordLastRead} from '../utils/bookmarks';
import {restoreScroll, saveScroll} from '../utils/scrollMemory';
import {useReadingPositionMemory} from '../hooks/useReadingPositionMemory';

type RevelationFilter = 'All' | 'Meccan' | 'Medinan';

interface CompactSurahPayload {
  n: number;
  a: Array<{n: number; ar: string; ha: string; en: string}>;
}

const LAST_SURAH_KEY = 'dalibin_last_surah_v1';

interface QuranViewProps {
  largeText: boolean;
  selectedSurahNumber: number | null;
  onSelectSurahNumber: (surahNumber: number | null) => void;
  onAudioBarVisibilityChange?: (visible: boolean) => void;
}

export const QuranView: React.FC<QuranViewProps> = ({
  largeText,
  selectedSurahNumber,
  onSelectSurahNumber,
  onAudioBarVisibilityChange,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [revelationFilter, setRevelationFilter] =
    useState<RevelationFilter>('All');
  const [ayahs, setAyahs] = useState<AyahItem[]>([]);
  const [loadingSurah, setLoadingSurah] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const fullQuranCacheRef = useRef<Record<number, AyahItem[]> | null>(null);
  const prevSurahRef = useRef<number | null>(selectedSurahNumber);
  const surahHeaderCardRef = useRef<HTMLDivElement | null>(null);
  const [prevSurahForAnim, setPrevSurahForAnim] = useState<number | null>(
    selectedSurahNumber,
  );
  const [listAnim, setListAnim] = useState<
    'animate-view-in' | 'animate-view-back'
  >('animate-view-in');
  const [detailAnim, setDetailAnim] = useState<
    'animate-view-in' | 'animate-view-back'
  >('animate-view-in');
  if (prevSurahForAnim !== selectedSurahNumber) {
    setPrevSurahForAnim(selectedSurahNumber);
    if (prevSurahForAnim !== null && selectedSurahNumber === null) {
      setListAnim('animate-view-back');
    } else if (prevSurahForAnim === null && selectedSurahNumber !== null) {
      setListAnim('animate-view-in');
      setDetailAnim('animate-view-in');
    } else if (
      prevSurahForAnim !== null &&
      selectedSurahNumber !== null
    ) {
      setDetailAnim(
        selectedSurahNumber < prevSurahForAnim
          ? 'animate-view-back'
          : 'animate-view-in',
      );
    }
  }

  const [lastSurahNumber, setLastSurahNumber] = useState<number | null>(() => {
    try {
      const saved = localStorage.getItem(LAST_SURAH_KEY);
      return saved ? Number(saved) : null;
    } catch {
      return null;
    }
  });

  const selectedSurah = useMemo(
    () => ALL_SURAHS.find((s) => s.number === selectedSurahNumber) ?? null,
    [selectedSurahNumber],
  );

  const lastSurahMeta = useMemo(
    () => ALL_SURAHS.find((s) => s.number === lastSurahNumber) ?? null,
    [lastSurahNumber],
  );

  const filteredSurahs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_SURAHS.filter((s) => {
      const matchesRev =
        revelationFilter === 'All' || s.revelation === revelationFilter;
      const matchesQuery =
        !q ||
        s.englishName.toLowerCase().includes(q) ||
        s.meaning.toLowerCase().includes(q) ||
        s.arabicName.includes(q) ||
        String(s.number) === q;
      return matchesRev && matchesQuery;
    });
  }, [revelationFilter, searchQuery]);

  const loadFullOfflineQuran = async (): Promise<Record<number, AyahItem[]>> => {
    if (fullQuranCacheRef.current) {
      return fullQuranCacheRef.current;
    }
    const res = await fetch('/data/quran-complete.json');
    if (!res.ok) {
      throw new Error('Failed to load bundled Qur’an archive');
    }
    const payload = (await res.json()) as CompactSurahPayload[];
    const mapped: Record<number, AyahItem[]> = {};
    for (const surah of payload) {
      mapped[surah.n] = surah.a.map((item) => ({
        numberInSurah: item.n,
        arabic: item.ar,
        hausa: item.ha,
        translation: item.en,
      }));
    }
    fullQuranCacheRef.current = mapped;
    return mapped;
  };

  const loadSurahVerses = async (surah: SurahMeta) => {
    setFetchError(null);
    setLastSurahNumber(surah.number);
    try {
      localStorage.setItem(LAST_SURAH_KEY, String(surah.number));
    } catch {
      // Ignore storage error
    }

    if (fullQuranCacheRef.current?.[surah.number]) {
      setAyahs(fullQuranCacheRef.current[surah.number]);
      return;
    }

    setAyahs([]);
    setLoadingSurah(true);
    try {
      const archive = await loadFullOfflineQuran();
      if (archive[surah.number]) {
        setAyahs(archive[surah.number]);
      } else if (BUNDLED_SURAHS[surah.number]) {
        setAyahs(BUNDLED_SURAHS[surah.number]);
      } else {
        throw new Error('Surah not found');
      }
    } catch {
      if (BUNDLED_SURAHS[surah.number]) {
        setAyahs(BUNDLED_SURAHS[surah.number]);
      } else {
        setFetchError('Unable to load this Surah right now. Please try again.');
      }
    } finally {
      setLoadingSurah(false);
    }
  };

  useReadingPositionMemory({
    key: selectedSurah ? `surah:${selectedSurah.number}` : null,
    isReady: Boolean(selectedSurah) && !loadingSurah && !fetchError && ayahs.length > 0,
    anchorSelector: '[data-reading-anchor]',
    headerOffset: 76,
  });

  useEffect(() => {
    if (!selectedSurah) {
      onAudioBarVisibilityChange?.(false);
      return;
    }
    const el = surahHeaderCardRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      onAudioBarVisibilityChange?.(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        onAudioBarVisibilityChange?.(entry ? entry.isIntersecting : true);
      },
      {
        rootMargin: '-60px 0px 0px 0px',
        threshold: 0.05,
      },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      onAudioBarVisibilityChange?.(false);
    };
  }, [selectedSurah, onAudioBarVisibilityChange]);

  useEffect(() => {
    const prev = prevSurahRef.current;
    if (selectedSurah) {
      recordLastRead({
        kind: 'quran',
        targetId: String(selectedSurah.number),
        title: `Surah ${selectedSurah.englishName}`,
        subtitle: `${selectedSurah.meaning} · ${selectedSurah.versesCount} Verses`,
      });
      void loadSurahVerses(selectedSurah);
    } else if (prev !== null && selectedSurahNumber === null) {
      restoreScroll('quran:list');
    }
    prevSurahRef.current = selectedSurahNumber;
  }, [selectedSurah, selectedSurahNumber]);

  if (selectedSurah) {
    const prevSurahMeta =
      selectedSurah.number > 1
        ? ALL_SURAHS.find((s) => s.number === selectedSurah.number - 1) ?? null
        : null;
    const nextSurahMeta =
      selectedSurah.number < ALL_SURAHS.length
        ? ALL_SURAHS.find((s) => s.number === selectedSurah.number + 1) ?? null
        : null;

    return (
      <div
        key={`surah-${selectedSurah.number}`}
        className={`${detailAnim} space-y-4`}
      >
        <div
          ref={surahHeaderCardRef}
          className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white shadow-sm border border-transparent dark:border-[#1B3566]"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-[#E2C15A] tabular-nums">
                Surah {selectedSurah.number} · {selectedSurah.versesCount} Verses ·{' '}
                {selectedSurah.revelation}
              </p>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                {selectedSurah.englishName}
              </h1>
              <p className="text-xs text-slate-300 mt-0.5">
                {selectedSurah.meaning}
              </p>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
              <p dir="rtl" className="text-2xl sm:text-3xl font-medium text-[#F3DC94]">
                {selectedSurah.arabicName}
              </p>
              <BookmarkButton
                variant="dark"
                entry={{
                  kind: 'quran',
                  targetId: String(selectedSurah.number),
                  title: `Surah ${selectedSurah.englishName}`,
                  subtitle: `${selectedSurah.meaning} · ${selectedSurah.versesCount} Verses`,
                }}
              />
            </div>
          </div>

          <SurahAudioBar
            surahNumber={selectedSurah.number}
            surahName={selectedSurah.englishName}
            arabicName={selectedSurah.arabicName}
            onSelectSurahNumber={onSelectSurahNumber}
          />
        </div>

        {selectedSurah.number !== 9 &&
          selectedSurah.number !== 1 &&
          !loadingSurah &&
          !fetchError && (
            <div className="animate-fade-up rounded-2xl bg-white dark:bg-[#0A1935] py-5 px-5 text-center border border-slate-200/80 dark:border-[#1A3361] shadow-xs space-y-1.5">
              <p
                dir="rtl"
                className="text-2xl sm:text-[26px] font-normal text-[#081732] dark:text-[#F3DC94] leading-loose"
              >
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
              <p className="font-reading text-xs sm:text-[13px] text-slate-600 dark:text-slate-300">
                Da sũnan Allah, Mai rahama, Mai jin ƙai.
              </p>
              <p className="font-reading text-xs sm:text-[13px] text-slate-500 dark:text-slate-400">
                In the name of Allah, the Entirely Merciful, the Especially Merciful
              </p>
            </div>
          )}

        {loadingSurah ? (
          <div
            aria-label={`Loading Surah ${selectedSurah.englishName}`}
            className="rounded-2xl bg-white dark:bg-[#0A1935] border border-slate-200/80 dark:border-[#1A3361] divide-y divide-slate-100 dark:divide-[#1A3361] overflow-hidden"
          >
            {[0, 1, 2, 3].map((idx) => (
              <div key={idx} className="p-5 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="h-8 w-8 rounded-lg skeleton-shimmer shrink-0" />
                  <div className="flex-1 space-y-2.5 flex flex-col items-end">
                    <div className="h-5 w-4/5 rounded-lg skeleton-shimmer" />
                    <div className="h-5 w-3/5 rounded-lg skeleton-shimmer" />
                  </div>
                </div>
                <div className="pl-0 sm:pl-12 space-y-2">
                  <div className="h-3 w-36 rounded skeleton-shimmer" />
                  <div className="h-4 w-full rounded skeleton-shimmer" />
                  <div className="h-4 w-2/3 rounded skeleton-shimmer" />
                </div>
              </div>
            ))}
          </div>
        ) : fetchError ? (
          <div className="animate-fade-up rounded-2xl bg-white dark:bg-[#0A1935] p-8 text-center border border-slate-200/80 dark:border-[#1A3361] space-y-4">
            <BookOpen className="mx-auto h-8 w-8 text-[#9A7815] dark:text-[#E2C15A]" />
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
              {fetchError}
            </p>
            <button
              type="button"
              onClick={() => void loadSurahVerses(selectedSurah)}
              className="tap-press min-h-[44px] px-5 inline-flex items-center gap-2 rounded-xl bg-[#081732] dark:bg-[#C9A227] text-xs font-semibold text-white dark:text-[#061126] hover:bg-[#0E244D]"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Try Again</span>
            </button>
          </div>
        ) : (
          <div className="animate-fade-up space-y-4">
            <div className="rounded-2xl bg-white dark:bg-[#0A1935] border border-slate-200/80 dark:border-[#1A3361] divide-y divide-slate-100/90 dark:divide-[#1A3361]/80 shadow-xs overflow-hidden">
              {ayahs.map((ayah) => (
                <article
                  key={ayah.numberInSurah}
                  id={`ayah-${selectedSurah.number}-${ayah.numberInSurah}`}
                  data-reading-anchor={`ayah-${selectedSurah.number}-${ayah.numberInSurah}`}
                  className="scroll-mt-20 p-5 sm:p-6 space-y-3.5 transition-colors duration-200 hover:bg-[#F8FAFD]/70 dark:hover:bg-[#0D2146]/45"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-col items-center gap-1.5 shrink-0">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#081732] dark:bg-[#153166] text-xs font-semibold text-[#F3DC94] tabular-nums shadow-xs">
                        {ayah.numberInSurah}
                      </span>
                      <ShareButton
                        variant="subtle"
                        title={`Surah ${selectedSurah.englishName} (${ayah.numberInSurah})`}
                        text={`${ayah.arabic}\n\n${ayah.hausa}\n\n(Surah ${selectedSurah.englishName}, Aya ta ${ayah.numberInSurah})`}
                      />
                    </div>
                    <p
                      dir="rtl"
                      className={`text-right leading-[2.3] font-normal text-[#081732] dark:text-white flex-1 ${
                        largeText ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                      }`}
                    >
                      {ayah.arabic}
                    </p>
                  </div>

                  <div className="pl-0 sm:pl-12 space-y-1">
                    <div className="text-[11px] font-semibold text-[#9A7815] dark:text-[#E2C15A]">
                      Hausa
                    </div>
                    <p
                      className={`font-reading text-[#0A1931] dark:text-slate-100 ${
                        largeText ? 'text-base sm:text-lg' : 'text-[15px] sm:text-base'
                      }`}
                    >
                      {ayah.hausa}
                    </p>
                  </div>

                  <div className="pl-0 sm:pl-12 pt-2.5 border-t border-slate-100 dark:border-[#162D57]/80 space-y-1">
                    <div className="text-[11px] font-semibold text-slate-400 dark:text-slate-400">
                      English
                    </div>
                    <p
                      className={`font-reading text-slate-700 dark:text-slate-200 ${
                        largeText ? 'text-base sm:text-lg' : 'text-[15px] sm:text-base'
                      }`}
                    >
                      {ayah.translation}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Bottom Previous / Next Surah Navigation */}
            <div className="flex items-center justify-between gap-3 pt-1">
              <button
                type="button"
                disabled={!prevSurahMeta}
                onClick={() =>
                  prevSurahMeta && onSelectSurahNumber(prevSurahMeta.number)
                }
                className="tap-press min-h-[44px] max-w-[48%] px-4 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-[#1F3A6D] bg-white dark:bg-[#0A1935] text-xs font-semibold text-[#081732] dark:text-white hover:border-[#C9A227] disabled:opacity-40 disabled:pointer-events-none"
              >
                <ChevronLeft className="h-4 w-4 shrink-0" />
                <span className="truncate">
                  {prevSurahMeta ? prevSurahMeta.englishName : 'Start'}
                </span>
              </button>

              <button
                type="button"
                disabled={!nextSurahMeta}
                onClick={() =>
                  nextSurahMeta && onSelectSurahNumber(nextSurahMeta.number)
                }
                className="tap-press min-h-[44px] max-w-[48%] px-4 inline-flex items-center gap-1.5 rounded-xl bg-[#081732] dark:bg-[#C9A227] text-xs font-semibold text-[#F3DC94] dark:text-[#061126] hover:bg-[#0E244D] dark:hover:bg-[#E2C15A] disabled:opacity-40 disabled:pointer-events-none"
              >
                <span className="truncate">
                  {nextSurahMeta ? nextSurahMeta.englishName : 'Complete'}
                </span>
                <ChevronRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`${listAnim} space-y-4`}>
      <div className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white shadow-sm border border-transparent dark:border-[#1B3566] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            The Noble Qur’an
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm text-slate-300">
            114 Surahs
          </p>
        </div>

        {lastSurahMeta && (
          <button
            type="button"
            onClick={() => {
              saveScroll('quran:list');
              onSelectSurahNumber(lastSurahMeta.number);
            }}
            className="tap-press min-h-[44px] px-4 py-2 rounded-xl bg-[#C9A227] text-[#061126] text-xs font-semibold hover:bg-[#E2C15A] whitespace-nowrap shrink-0 shadow-xs"
          >
            Continue: {lastSurahMeta.englishName}
          </button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            inputMode="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Surah by name or number..."
            aria-label="Search Surah"
            className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-[#1A3361] bg-white dark:bg-[#0A1935] pl-10 pr-10 text-sm text-[#0A1931] dark:text-white placeholder:text-slate-400 transition-colors focus:border-[#081732] dark:focus:border-[#C9A227] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="tap-press absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-[#081732] dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {(['All', 'Meccan', 'Medinan'] as RevelationFilter[]).map((filter) => {
            const active = revelationFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setRevelationFilter(filter)}
                className={`tap-press min-h-[44px] px-3.5 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#081732] dark:bg-[#C9A227] text-[#F3DC94] dark:text-[#061126] font-semibold shadow-xs'
                    : 'bg-white dark:bg-[#0A1935] border border-slate-200 dark:border-[#1A3361] text-slate-600 dark:text-slate-300 hover:border-[#C9A227] hover:text-[#081732] dark:hover:text-white'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {filteredSurahs.length === 0 ? (
        <div className="animate-fade-up rounded-2xl bg-white dark:bg-[#0A1935] p-8 text-center border border-slate-200/80 dark:border-[#1A3361] space-y-2">
          <BookOpen className="mx-auto h-7 w-7 text-slate-300 dark:text-slate-500" />
          <p className="text-sm font-semibold text-[#081732] dark:text-white">
            No Surah matches “{searchQuery}”
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredSurahs.map((surah) => (
            <button
              key={surah.number}
              type="button"
              onClick={() => {
                saveScroll('quran:list');
                onSelectSurahNumber(surah.number);
              }}
              className="soft-card group flex items-center justify-between gap-4 rounded-2xl bg-white dark:bg-[#0A1935] p-4 border border-slate-200/85 dark:border-[#1A3361] hover:border-[#C9A227] text-left shadow-xs"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#081732] dark:bg-[#153166] text-xs font-bold text-[#F3DC94] tabular-nums transition-transform duration-200 group-hover:scale-105">
                  {surah.number}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#081732] dark:text-white truncate">
                    {surah.englishName}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 truncate tabular-nums">
                    {surah.meaning} · {surah.versesCount} Verses
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span
                  dir="rtl"
                  className="text-lg font-medium text-[#0E244D] dark:text-[#F3DC94]"
                >
                  {surah.arabicName}
                </span>
                <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-[#9A7815] dark:group-hover:text-[#E2C15A] group-hover:translate-x-0.5 transition-all duration-200" />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
