import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BUNDLED_HISN_CHAPTER_ONE,
  HISN_CHAPTERS,
  type HisnChapter,
  type HisnSection,
} from '../data/hisnulMuslimData';
import {getShortAdhkarTitle} from '../data/hisnShortTitles';
import {BookmarkButton} from './BookmarkButton';
import {ShareButton} from './ShareButton';
import {recordLastRead} from '../utils/bookmarks';
import {restoreScroll, saveScroll} from '../utils/scrollMemory';
import {useReadingPositionMemory} from '../hooks/useReadingPositionMemory';

type SectionFilter = 'All' | HisnSection;

const SECTION_FILTERS: SectionFilter[] = [
  'All',
  'Virtues',
  'Daily Routine',
  'Mosque & Prayer',
  'Morning & Evening',
  'Protection & Trials',
  'Family & Food',
  'Travel & Social',
  'Travel & Hajj',
];

interface AdhkarViewProps {
  largeText: boolean;
  selectedChapterId: string | null;
  onSelectChapterId: (id: string | null) => void;
}

export const AdhkarView: React.FC<AdhkarViewProps> = ({
  largeText,
  selectedChapterId,
  onSelectChapterId,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sectionFilter, setSectionFilter] = useState<SectionFilter>('All');
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [archiveMap, setArchiveMap] = useState<Record<string, HisnChapter>>({
    [BUNDLED_HISN_CHAPTER_ONE.id]: BUNDLED_HISN_CHAPTER_ONE,
  });
  const [loadingArchive, setLoadingArchive] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const archiveLoadedRef = useRef(false);
  const prevChapterRef = useRef<string | null>(selectedChapterId);
  const [prevChapterForAnim, setPrevChapterForAnim] = useState<string | null>(
    selectedChapterId,
  );
  const [listAnim, setListAnim] = useState<
    'animate-view-in' | 'animate-view-back'
  >('animate-view-in');
  const [detailAnim, setDetailAnim] = useState<
    'animate-view-in' | 'animate-view-back'
  >('animate-view-in');
  if (prevChapterForAnim !== selectedChapterId) {
    setPrevChapterForAnim(selectedChapterId);
    if (prevChapterForAnim !== null && selectedChapterId === null) {
      setListAnim('animate-view-back');
    } else if (prevChapterForAnim === null && selectedChapterId !== null) {
      setListAnim('animate-view-in');
      setDetailAnim('animate-view-in');
    } else if (prevChapterForAnim !== null && selectedChapterId !== null) {
      const prevIdx = HISN_CHAPTERS.findIndex((c) => c.id === prevChapterForAnim);
      const nextIdx = HISN_CHAPTERS.findIndex((c) => c.id === selectedChapterId);
      setDetailAnim(
        nextIdx !== -1 && prevIdx !== -1 && nextIdx < prevIdx
          ? 'animate-view-back'
          : 'animate-view-in',
      );
    }
  }

  const loadFullHisnArchive = async () => {
    if (archiveLoadedRef.current) return;
    setLoadingArchive(true);
    setFetchError(null);
    try {
      const res = await fetch('/data/hisnul-muslim-complete.json');
      if (!res.ok) {
        throw new Error('Failed to load Hisn al-Muslim archive');
      }
      const payload = (await res.json()) as HisnChapter[];
      const map: Record<string, HisnChapter> = {};
      for (const ch of payload) {
        map[ch.id] = ch;
      }
      archiveLoadedRef.current = true;
      setArchiveMap(map);
    } catch {
      setFetchError('Unable to load all supplications right now. Please try again.');
    } finally {
      setLoadingArchive(false);
    }
  };

  useEffect(() => {
    void loadFullHisnArchive();
  }, []);

  useEffect(() => {
    const prev = prevChapterRef.current;
    if (selectedChapterId !== null) {
      if (!archiveLoadedRef.current) {
        void loadFullHisnArchive();
      }
    } else if (prev !== null && selectedChapterId === null) {
      restoreScroll('adhkar:list');
    }
    prevChapterRef.current = selectedChapterId;
  }, [selectedChapterId]);

  const selectedMeta = useMemo(
    () => HISN_CHAPTERS.find((c) => c.id === selectedChapterId) ?? null,
    [selectedChapterId],
  );

  useEffect(() => {
    if (selectedMeta) {
      const shortTitle = getShortAdhkarTitle(
        selectedMeta.number,
        selectedMeta.hausaTitle,
      );
      recordLastRead({
        kind: 'adhkar',
        targetId: selectedMeta.id,
        title: shortTitle,
        subtitle: `Babi na ${selectedMeta.number}`,
      });
    }
  }, [selectedMeta]);

  const selectedChapter = selectedChapterId
    ? archiveMap[selectedChapterId] ?? null
    : null;

  useReadingPositionMemory({
    key: selectedMeta ? `adhkar:${selectedMeta.id}` : null,
    isReady: Boolean(selectedMeta && selectedChapter),
    anchorSelector: '[data-reading-anchor]',
    headerOffset: 76,
  });

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HISN_CHAPTERS.filter((ch) => {
      const matchesSection =
        sectionFilter === 'All' || ch.section === sectionFilter;
      if (!matchesSection) return false;
      if (!q) return true;

      const shortTitle = getShortAdhkarTitle(ch.number, ch.hausaTitle);
      if (
        shortTitle.toLowerCase().includes(q) ||
        ch.hausaTitle.toLowerCase().includes(q) ||
        ch.title.toLowerCase().includes(q) ||
        String(ch.number) === q
      ) {
        return true;
      }

      const loaded = archiveMap[ch.id];
      if (loaded) {
        return loaded.items.some(
          (item) =>
            item.hausa.toLowerCase().includes(q) ||
            item.english.toLowerCase().includes(q) ||
            item.arabic.includes(q),
        );
      }
      return false;
    });
  }, [archiveMap, searchQuery, sectionFilter]);

  const incrementCount = (id: string, target: number) => {
    setCounts((prev) => {
      const current = prev[id] ?? 0;
      if (current >= target) return prev;
      return {...prev, [id]: current + 1};
    });
  };

  const resetCount = (id: string) => {
    setCounts((prev) => ({...prev, [id]: 0}));
  };

  if (selectedMeta) {
    const chapterIndex = HISN_CHAPTERS.findIndex(
      (c) => c.id === selectedMeta.id,
    );
    const prevChapter = chapterIndex > 0 ? HISN_CHAPTERS[chapterIndex - 1] : null;
    const nextChapter =
      chapterIndex < HISN_CHAPTERS.length - 1
        ? HISN_CHAPTERS[chapterIndex + 1]
        : null;

    return (
      <div
        key={`adhkar-${selectedMeta.id}`}
        className={`${detailAnim} space-y-4`}
      >
        {/* Chapter Header Card */}
        <div className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white shadow-sm border border-transparent dark:border-[#1B3566]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <span className="text-xs font-medium text-[#E2C15A] tabular-nums">
                Babi na {selectedMeta.number} daga {HISN_CHAPTERS.length}
              </span>

              <h1 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                {getShortAdhkarTitle(selectedMeta.number, selectedMeta.hausaTitle)}
              </h1>
            </div>
            <BookmarkButton
              variant="dark"
              entry={{
                kind: 'adhkar',
                targetId: selectedMeta.id,
                title: getShortAdhkarTitle(
                  selectedMeta.number,
                  selectedMeta.hausaTitle,
                ),
                subtitle: `Babi na ${selectedMeta.number}`,
              }}
            />
          </div>
        </div>

        {!selectedChapter && loadingArchive ? (
          <div className="space-y-4" aria-label={`Loading Chapter ${selectedMeta.number}`}>
            {[0, 1].map((idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white dark:bg-[#0A1935] p-5 sm:p-6 border border-slate-200/80 dark:border-[#1A3361] space-y-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="h-3.5 w-36 rounded skeleton-shimmer" />
                  <div className="h-10 w-20 rounded-xl skeleton-shimmer" />
                </div>
                <div className="h-24 w-full rounded-2xl skeleton-shimmer" />
                <div className="space-y-2">
                  <div className="h-3 w-32 rounded skeleton-shimmer" />
                  <div className="h-4 w-full rounded skeleton-shimmer" />
                  <div className="h-4 w-3/4 rounded skeleton-shimmer" />
                </div>
              </div>
            ))}
          </div>
        ) : !selectedChapter && fetchError ? (
          <div className="animate-fade-up rounded-2xl bg-white dark:bg-[#0A1935] p-8 text-center border border-slate-200/80 dark:border-[#1A3361] space-y-4">
            <Sparkles className="mx-auto h-8 w-8 text-[#9A7815] dark:text-[#E2C15A]" />
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
              {fetchError}
            </p>
            <button
              type="button"
              onClick={() => void loadFullHisnArchive()}
              className="tap-press min-h-[44px] px-5 inline-flex items-center gap-2 rounded-xl bg-[#081732] dark:bg-[#C9A227] text-xs font-semibold text-white dark:text-[#061126]"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Try Again</span>
            </button>
          </div>
        ) : (
          <div className="animate-fade-up space-y-4">
            {(selectedChapter?.items ?? []).map((item, idx) => {
              const count = counts[item.id] ?? 0;
              const completed = count >= item.repeat;
              const pct =
                item.repeat > 0 ? Math.min(100, (count / item.repeat) * 100) : 0;
              return (
                <article
                  key={item.id}
                  id={`adhkar-${selectedMeta.id}-${item.id}`}
                  data-reading-anchor={`adhkar-${selectedMeta.id}-${item.id}`}
                  className="scroll-mt-20 rounded-2xl bg-white dark:bg-[#0A1935] p-5 sm:p-6 border border-slate-200/85 dark:border-[#1A3361] space-y-5 shadow-xs transition-colors duration-200"
                >
                  {/* Item Index & Tasbih Counter */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-[#9A7815] dark:text-[#E2C15A] tabular-nums">
                        Addu’a ta {String(idx + 1).padStart(2, '0')} · Maimaita{' '}
                        {item.repeat}x
                      </span>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <ShareButton
                          variant="subtle"
                          title={getShortAdhkarTitle(
                            selectedMeta.number,
                            selectedMeta.hausaTitle,
                          )}
                          text={`${getShortAdhkarTitle(
                            selectedMeta.number,
                            selectedMeta.hausaTitle,
                          )}\n\n${item.arabic}\n\n${item.hausa}`}
                        />

                        {count > 0 && (
                          <button
                            type="button"
                            onClick={() => resetCount(item.id)}
                            aria-label={`Reset supplication ${idx + 1} count`}
                            className="tap-press min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-[#1F3A6D] text-slate-500 dark:text-slate-300 hover:border-[#C9A227]"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                          </button>
                        )}

                        <button
                          key={completed ? 'done' : 'counting'}
                          type="button"
                          onClick={() => incrementCount(item.id, item.repeat)}
                          className={`tap-press min-h-[44px] px-3.5 inline-flex items-center gap-1.5 rounded-xl text-xs font-semibold tabular-nums whitespace-nowrap ${
                            completed
                              ? 'animate-pop bg-[#C9A227] text-[#061126] shadow-xs'
                              : 'bg-[#081732] dark:bg-[#153166] text-[#F3DC94] hover:bg-[#0E244D]'
                          }`}
                        >
                          {completed && <Check className="h-3.5 w-3.5" />}
                          <span>
                            {count}/{item.repeat}
                          </span>
                        </button>
                      </div>
                    </div>

                    {item.repeat > 1 && (
                      <div className="h-1 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#112752]">
                        <div
                          className={`h-full rounded-full transition-[width] duration-300 ease-out ${
                            completed
                              ? 'bg-[#C9A227]'
                              : 'bg-[#081732] dark:bg-[#E2C15A]'
                          }`}
                          style={{width: `${pct}%`}}
                        />
                      </div>
                    )}
                  </div>

                  {/* 1. Complete Authentic Arabic Text */}
                  <section className="space-y-2">
                    <div className="text-xs font-semibold text-[#081732] dark:text-[#E2C15A]">
                      Arabic
                    </div>
                    <p
                      dir="rtl"
                      className={`rounded-2xl bg-[#F6F8FC] dark:bg-[#061126] p-4 sm:p-5 text-right leading-[2.2] font-medium text-[#081732] dark:text-[#F3DC94] border border-slate-200/70 dark:border-[#182F5B] whitespace-pre-line ${
                        largeText ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
                      }`}
                    >
                      {item.arabic}
                    </p>
                  </section>

                  {/* 2. Hausa Translation & Detailed Commentary */}
                  <section className="pt-4 border-t border-slate-100 dark:border-[#162D57] space-y-3.5">
                    <div className="space-y-1.5">
                      <div className="text-xs font-semibold text-[#9A7815] dark:text-[#E2C15A]">
                        Hausa
                      </div>
                      <p
                        className={`font-reading text-[#0A1931] dark:text-slate-100 whitespace-pre-line ${
                          largeText
                            ? 'text-base sm:text-lg'
                            : 'text-[15px] sm:text-base'
                        }`}
                      >
                        {item.hausa}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#F6F8FC] dark:bg-[#07132B] p-4 border border-slate-200/75 dark:border-[#183160] space-y-1.5">
                      <div className="text-xs font-semibold text-[#081732] dark:text-[#F3DC94]">
                        Bayani
                      </div>
                      <p
                        className={`font-reading text-slate-700 dark:text-slate-200 whitespace-pre-line ${
                          largeText
                            ? 'text-base sm:text-lg'
                            : 'text-[15px] sm:text-base'
                        }`}
                      >
                        {item.hausaExplanation}
                      </p>
                    </div>
                  </section>

                  {/* 3. Complete English Translation */}
                  <section className="pt-4 border-t border-slate-100 dark:border-[#162D57] space-y-1.5">
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      English
                    </div>
                    <p
                      className={`font-reading text-slate-700 dark:text-slate-200 whitespace-pre-line ${
                        largeText
                          ? 'text-base sm:text-lg'
                          : 'text-[15px] sm:text-base'
                      }`}
                    >
                      {item.english}
                    </p>
                    {item.transliteration && (
                      <p className="pt-1 font-reading text-xs sm:text-[13px] italic text-slate-500 dark:text-slate-400">
                        {item.transliteration}
                      </p>
                    )}
                  </section>
                </article>
              );
            })}
          </div>
        )}

        {/* Previous / Next Chapter Navigation */}
        <div className="flex items-center justify-between gap-3 pt-2">
          <button
            type="button"
            disabled={!prevChapter}
            onClick={() => prevChapter && onSelectChapterId(prevChapter.id)}
            className="tap-press min-h-[44px] px-4 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-[#1F3A6D] bg-white dark:bg-[#0A1935] text-xs font-semibold text-[#081732] dark:text-white hover:border-[#C9A227] disabled:opacity-40 disabled:pointer-events-none"
          >
            <ChevronLeft className="h-4 w-4 shrink-0" />
            <span>Previous Chapter</span>
          </button>
          <button
            type="button"
            disabled={!nextChapter}
            onClick={() => nextChapter && onSelectChapterId(nextChapter.id)}
            className="tap-press min-h-[44px] px-4 inline-flex items-center gap-1.5 rounded-xl bg-[#081732] dark:bg-[#C9A227] text-xs font-semibold text-[#F3DC94] dark:text-[#061126] hover:bg-[#0E244D] dark:hover:bg-[#E2C15A] disabled:opacity-40 disabled:pointer-events-none"
          >
            <span>Next Chapter</span>
            <ChevronRight className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`${listAnim} space-y-4`}>
      <div className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white shadow-sm border border-transparent dark:border-[#1B3566]">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Adhkar & Hisn al-Muslim
            </h1>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-300">
              132 Chapters
            </p>
          </div>
          <Sparkles className="h-6 w-6 text-[#E2C15A] shrink-0" />
        </div>
      </div>

      <div className="space-y-3">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            inputMode="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search chapter, Hausa title, Arabic, or English..."
            aria-label="Search Adhkar"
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

        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1">
          {SECTION_FILTERS.map((sec) => {
            const active = sectionFilter === sec;
            return (
              <button
                key={sec}
                type="button"
                onClick={() => setSectionFilter(sec)}
                className={`tap-press min-h-[44px] px-3.5 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#081732] dark:bg-[#C9A227] text-[#F3DC94] dark:text-[#061126] font-semibold shadow-xs'
                    : 'bg-white dark:bg-[#0A1935] border border-slate-200 dark:border-[#1A3361] text-slate-600 dark:text-slate-300 hover:border-[#C9A227] hover:text-[#081732] dark:hover:text-white'
                }`}
              >
                {sec}
              </button>
            );
          })}
        </div>
      </div>

      {filteredChapters.length === 0 ? (
        <div className="animate-fade-up rounded-2xl bg-white dark:bg-[#0A1935] p-8 text-center border border-slate-200/80 dark:border-[#1A3361] space-y-2">
          <Sparkles className="mx-auto h-7 w-7 text-slate-300 dark:text-slate-500" />
          <p className="text-sm font-semibold text-[#081732] dark:text-white">
            No chapter matches “{searchQuery}”
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredChapters.map((chapter) => (
            <button
              key={chapter.id}
              type="button"
              onClick={() => {
                saveScroll('adhkar:list');
                onSelectChapterId(chapter.id);
              }}
              className="soft-card group flex items-center justify-between gap-3 rounded-2xl bg-white dark:bg-[#0A1935] p-4 border border-slate-200/85 dark:border-[#1A3361] hover:border-[#C9A227] text-left shadow-xs"
            >
              <div className="flex items-start gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#081732] dark:bg-[#153166] text-xs font-bold text-[#F3DC94] tabular-nums mt-0.5 transition-transform duration-200 group-hover:scale-105">
                  {String(chapter.number).padStart(2, '0')}
                </span>
                <div className="min-w-0 space-y-0.5">
                  <div className="font-reading text-sm font-bold text-[#081732] dark:text-white leading-snug">
                    {getShortAdhkarTitle(chapter.number, chapter.hausaTitle)}
                  </div>
                  <div className="text-[11px] font-medium text-[#9A7815] dark:text-[#E2C15A] tabular-nums">
                    {chapter.itemsCount}{' '}
                    {chapter.itemsCount === 1 ? 'Addu’a' : 'Addu’o’i'}
                  </div>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-[#9A7815] dark:group-hover:text-[#E2C15A] group-hover:translate-x-0.5 transition-all duration-200 shrink-0" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
