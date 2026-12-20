import React, {useEffect, useMemo, useRef, useState} from 'react';
import {BookMarked, ChevronLeft, ChevronRight, Search, X} from 'lucide-react';
import {ARBAUN_HADITHS} from '../data/arbaunData';
import {BookmarkButton} from './BookmarkButton';
import {ShareButton} from './ShareButton';
import {recordLastRead} from '../utils/bookmarks';
import {restoreScroll, saveScroll} from '../utils/scrollMemory';
import {useReadingPositionMemory} from '../hooks/useReadingPositionMemory';

interface ArbaunViewProps {
  largeText: boolean;
  selectedHadithNumber: number | null;
  onSelectHadithNumber: (num: number | null) => void;
}

function formatHausaSource(source: string): string {
  return source
    .replaceAll('Sahih al-Bukhari & Muslim', 'Sahihul Bukhari da Muslim')
    .replaceAll('Sahih al-Bukhari', 'Sahihul Bukhari')
    .replaceAll('Sahih Muslim', 'Sahihul Muslim')
    .replaceAll('Jami at-Tirmidhi', 'Tirmizi')
    .replaceAll('Sunan an-Nasai', 'Nasa’i')
    .replaceAll('Sunan Ibn Majah', 'Ibn Majah')
    .replaceAll('Sunan Abi Dawud', 'Abu Dawud')
    .replaceAll('Sunan ad-Daraqutni', 'Daraƙuɗni')
    .replaceAll('Al-Bayhaqi', 'Baihaƙi')
    .replaceAll('Al-Muwatta', 'Muwaɗɗa')
    .replaceAll('Kitab al-Hujjah', 'Kitabul Hujjah')
    .replaceAll('Sharh as-Sunnah', 'Sharhus Sunnah');
}

function formatHausaNarrator(narrator: string): string {
  return narrator.replaceAll('(ra)', '(RA)');
}

export const ArbaunView: React.FC<ArbaunViewProps> = ({
  largeText,
  selectedHadithNumber,
  onSelectHadithNumber,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const prevHadithRef = useRef<number | null>(selectedHadithNumber);
  const [prevHadithForAnim, setPrevHadithForAnim] = useState<number | null>(
    selectedHadithNumber,
  );
  const [listAnim, setListAnim] = useState<
    'animate-view-in' | 'animate-view-back'
  >('animate-view-in');
  const [detailAnim, setDetailAnim] = useState<
    'animate-view-in' | 'animate-view-back'
  >('animate-view-in');
  if (prevHadithForAnim !== selectedHadithNumber) {
    setPrevHadithForAnim(selectedHadithNumber);
    if (prevHadithForAnim !== null && selectedHadithNumber === null) {
      setListAnim('animate-view-back');
    } else if (prevHadithForAnim === null && selectedHadithNumber !== null) {
      setListAnim('animate-view-in');
      setDetailAnim('animate-view-in');
    } else if (prevHadithForAnim !== null && selectedHadithNumber !== null) {
      setDetailAnim(
        selectedHadithNumber < prevHadithForAnim
          ? 'animate-view-back'
          : 'animate-view-in',
      );
    }
  }

  const selectedHadith = useMemo(
    () =>
      ARBAUN_HADITHS.find((h) => h.number === selectedHadithNumber) ?? null,
    [selectedHadithNumber],
  );

  useReadingPositionMemory({
    key: selectedHadith ? `hadith:${selectedHadith.number}` : null,
    isReady: Boolean(selectedHadith),
    headerOffset: 76,
  });

  useEffect(() => {
    const prev = prevHadithRef.current;
    if (selectedHadith) {
      recordLastRead({
        kind: 'hadith',
        targetId: String(selectedHadith.number),
        title: `Hadisi na ${selectedHadith.number} · ${selectedHadith.hausaTitle}`,
        subtitle: `${formatHausaNarrator(selectedHadith.narrator)} · ${formatHausaSource(selectedHadith.source)}`,
      });
    } else if (prev !== null && selectedHadithNumber === null) {
      restoreScroll('hadith:list');
    }
    prevHadithRef.current = selectedHadithNumber;
  }, [selectedHadith, selectedHadithNumber]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return ARBAUN_HADITHS;
    return ARBAUN_HADITHS.filter(
      (h) =>
        h.hausaTitle.toLowerCase().includes(q) ||
        h.title.toLowerCase().includes(q) ||
        h.narrator.toLowerCase().includes(q) ||
        h.hausa.toLowerCase().includes(q) ||
        h.source.toLowerCase().includes(q) ||
        String(h.number) === q,
    );
  }, [searchQuery]);

  if (selectedHadith) {
    const currentIndex = ARBAUN_HADITHS.findIndex(
      (h) => h.number === selectedHadith.number,
    );
    const prevHadith = currentIndex > 0 ? ARBAUN_HADITHS[currentIndex - 1] : null;
    const nextHadith =
      currentIndex < ARBAUN_HADITHS.length - 1
        ? ARBAUN_HADITHS[currentIndex + 1]
        : null;
    const hausaSource = formatHausaSource(selectedHadith.source);
    const hausaNarrator = formatHausaNarrator(selectedHadith.narrator);

    return (
      <div
        key={`hadith-${selectedHadith.number}`}
        className={`${detailAnim} space-y-4`}
      >
        {/* Top Hadith Header Card */}
        <div className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white shadow-sm border border-transparent dark:border-[#1B3566]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <span className="text-xs font-medium text-[#E2C15A] tabular-nums">
                Hadisi na {selectedHadith.number} daga cikin {ARBAUN_HADITHS.length}
              </span>

              <h1 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                {selectedHadith.hausaTitle}
              </h1>
              <p className="mt-2 text-xs text-slate-300">
                An karɓo daga {hausaNarrator} · {hausaSource}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <ShareButton
                variant="dark"
                title={`Hadisi na ${selectedHadith.number} · ${selectedHadith.hausaTitle}`}
                text={`Hadisi na ${selectedHadith.number}: ${selectedHadith.hausaTitle}\n\n${selectedHadith.arabic}\n\nFassara:\n${selectedHadith.hausa}\n\n(An karɓo daga ${hausaNarrator} · ${hausaSource})`}
              />
              <BookmarkButton
                variant="dark"
                entry={{
                  kind: 'hadith',
                  targetId: String(selectedHadith.number),
                  title: `Hadisi na ${selectedHadith.number} · ${selectedHadith.hausaTitle}`,
                  subtitle: `${hausaNarrator} · ${hausaSource}`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Reading Container: 1. Larabci, 2. Hausa + Bayani, 3. Turanci */}
        <article className="rounded-2xl bg-white dark:bg-[#0A1935] p-5 sm:p-6 border border-slate-200/90 dark:border-[#1A3361] space-y-6">
          {/* 1. Authentic Arabic Text */}
          <section className="space-y-2.5">
            <div className="text-xs font-semibold text-[#081732] dark:text-[#E2C15A]">
              Larabci
            </div>
            <p
              dir="rtl"
              className={`rounded-2xl bg-[#F6F8FC] dark:bg-[#061126] p-4 sm:p-5 text-right leading-[2.2] font-medium text-[#081732] dark:text-[#F3DC94] border border-slate-200/70 dark:border-[#182F5B] whitespace-pre-line ${
                largeText ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
              }`}
            >
              {selectedHadith.arabic}
            </p>
          </section>

          {/* 2. Hausa Translation & Detailed Commentary */}
          <section className="pt-5 border-t border-slate-100 dark:border-[#162D57] space-y-4">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[#9A7815] dark:text-[#E2C15A]">
                Fassara da Hausa
              </div>
              <p
                className={`font-reading text-[#0A1931] dark:text-slate-100 whitespace-pre-line ${
                  largeText ? 'text-base sm:text-lg' : 'text-[15px] sm:text-base'
                }`}
              >
                {selectedHadith.hausa}
              </p>
            </div>

            <div className="rounded-2xl bg-[#F6F8FC] dark:bg-[#07132B] p-4 sm:p-5 border border-slate-200/75 dark:border-[#183160] space-y-1.5">
              <div className="text-xs font-semibold text-[#081732] dark:text-[#F3DC94]">
                Bayani
              </div>
              <p
                className={`font-reading text-slate-700 dark:text-slate-200 whitespace-pre-line ${
                  largeText ? 'text-base sm:text-lg' : 'text-[15px] sm:text-base'
                }`}
              >
                {selectedHadith.hausaExplanation}
              </p>
            </div>
          </section>

          {/* 3. English Translation */}
          <section className="pt-5 border-t border-slate-100 dark:border-[#162D57] space-y-1.5">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Turanci
            </div>
            <p
              className={`font-reading text-slate-700 dark:text-slate-200 whitespace-pre-line ${
                largeText ? 'text-base sm:text-lg' : 'text-[15px] sm:text-base'
              }`}
            >
              {selectedHadith.english}
            </p>
          </section>

          {/* Previous / Next Hadith Navigation */}
          <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-[#1A3361]">
            <button
              type="button"
              disabled={!prevHadith}
              onClick={() => prevHadith && onSelectHadithNumber(prevHadith.number)}
              className="tap-press min-h-[44px] px-4 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-[#1F3A6D] text-xs font-semibold text-[#081732] dark:text-white hover:border-[#C9A227] disabled:opacity-40 disabled:pointer-events-none"
            >
              <ChevronLeft className="h-4 w-4 shrink-0" />
              <span>Previous Hadith</span>
            </button>
            <button
              type="button"
              disabled={!nextHadith}
              onClick={() => nextHadith && onSelectHadithNumber(nextHadith.number)}
              className="tap-press min-h-[44px] px-4 inline-flex items-center gap-1.5 rounded-xl bg-[#081732] dark:bg-[#C9A227] text-xs font-semibold text-[#F3DC94] dark:text-[#061126] hover:bg-[#0E244D] dark:hover:bg-[#E2C15A] disabled:opacity-40 disabled:pointer-events-none"
            >
              <span>Next Hadith</span>
              <ChevronRight className="h-4 w-4 shrink-0" />
            </button>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className={`${listAnim} space-y-4`}>
      <div className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white shadow-sm border border-transparent dark:border-[#1B3566]">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              40 Hadith Nawawi
            </h1>
            <p className="mt-0.5 text-xs sm:text-sm text-[#F3DC94] tabular-nums">
              {ARBAUN_HADITHS.length} Hadiths
            </p>
          </div>
          <BookMarked className="h-6 w-6 text-[#E2C15A] shrink-0" />
        </div>
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          type="text"
          inputMode="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search hadith by topic, narrator or number..."
          aria-label="Search 40 Hadith Nawawi"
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

      {filtered.length === 0 ? (
        <div className="animate-fade-up rounded-2xl bg-white dark:bg-[#0A1935] p-8 text-center border border-slate-200/80 dark:border-[#1A3361] space-y-2">
          <BookMarked className="mx-auto h-7 w-7 text-slate-300 dark:text-slate-500" />
          <p className="text-sm font-semibold text-[#081732] dark:text-white">
            Babu hadisin da ya dace da “{searchQuery}”
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filtered.map((hadith) => (
            <button
              key={hadith.number}
              type="button"
              onClick={() => {
                saveScroll('hadith:list');
                onSelectHadithNumber(hadith.number);
              }}
              className="soft-card group flex items-center justify-between gap-3 rounded-2xl bg-white dark:bg-[#0A1935] p-4 border border-slate-200/85 dark:border-[#1A3361] hover:border-[#C9A227] text-left shadow-xs"
            >
              <div className="flex items-start gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#081732] dark:bg-[#153166] text-xs font-bold text-[#F3DC94] tabular-nums mt-0.5 transition-transform duration-200 group-hover:scale-105">
                  {hadith.number}
                </span>
                <div className="min-w-0 space-y-1">
                  <div className="font-reading text-sm font-bold text-[#081732] dark:text-white leading-snug">
                    {hadith.hausaTitle}
                  </div>
                  <div className="text-[11px] font-medium text-[#9A7815] dark:text-[#E2C15A] truncate">
                    {formatHausaNarrator(hadith.narrator)} · {formatHausaSource(hadith.source)}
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
