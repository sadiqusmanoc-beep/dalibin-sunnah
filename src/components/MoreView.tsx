import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  ArrowRight,
  AudioLines,
  BookOpen,
  Calculator,
  CalendarDays,
  Feather,
  Grid2x2,
  Landmark,
  Languages,
  MessageCircleQuestion,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {ARABIC_LESSONS} from '../data/arabicData';
import {getShortLessonTitle} from '../data/curriculumShortTitles';
import {
  LEARNING_MODULES,
  type LearningModuleId,
} from '../data/learningModulesData';
import {
  QA_CATEGORIES,
  QA_ITEMS,
  type QaCategoryId,
} from '../data/qaData';
import {getShortQaTitle} from '../data/qaShortTitles';
import {TAJWEEDI_LESSONS} from '../data/tajweediData';
import {TARIHI_LESSONS} from '../data/tarihiData';
import {TAUHIDI_LESSONS, type TauhidiLesson} from '../data/tauhidiData';
import {type UserLocation} from '../utils/prayerService';
import {recordLastRead, type BookmarkEntry} from '../utils/bookmarks';
import {restoreScroll, saveScroll, scrollToTopInstant} from '../utils/scrollMemory';
import {useReadingPositionMemory} from '../hooks/useReadingPositionMemory';
import {BookmarkButton} from './BookmarkButton';
import {ShareButton} from './ShareButton';
import {BookmarksTool} from './tools/BookmarksTool';
import {FastingRemindersTool} from './tools/FastingRemindersTool';
import {QiblaCompassTool} from './tools/QiblaCompassTool';
import {TasbihTool} from './tools/TasbihTool';
import {ZakatTool} from './tools/ZakatTool';

export type MoreToolId =
  | 'tasbih'
  | 'zakat'
  | 'qibla'
  | 'fasting'
  | 'bookmarks';

interface MoreViewProps {
  location: UserLocation;
  largeText: boolean;
  selectedModuleId: LearningModuleId | null;
  onSelectModuleId: (id: LearningModuleId | null) => void;
  selectedCurriculumLessonId: string | null;
  onSelectCurriculumLessonId: (id: string | null) => void;
  isQaOpen: boolean;
  onSetQaOpen: (open: boolean) => void;
  selectedQaId: string | null;
  onSelectQaId: (id: string | null) => void;
  activeTool: MoreToolId | null;
  onSelectTool: (tool: MoreToolId | null) => void;
  onOpenBookmark: (entry: BookmarkEntry) => void;
  onOpenLocationModal: () => void;
  onOpenHayatuka: () => void;
}

const MODULE_ICONS: Record<LearningModuleId, React.ReactNode> = {
  tauhidi: <ShieldCheck className="h-4 w-4" />,
  tarihi: <Landmark className="h-4 w-4" />,
  tajweedi: <AudioLines className="h-4 w-4" />,
  arabic: <Languages className="h-4 w-4" />,
};

interface DeepCurriculumMeta {
  lessons: TauhidiLesson[];
  hubEyebrow: string;
  hubTitle: string;
  searchPlaceholder: string;
  searchAriaLabel: string;
  badgeLabel: string;
  cardSubtitle: string;
  icon: React.ReactNode;
}

const DEEP_CURRICULUM_MAP: Record<LearningModuleId, DeepCurriculumMeta> = {
  tauhidi: {
    lessons: TAUHIDI_LESSONS,
    hubEyebrow: `${TAUHIDI_LESSONS.length} Lessons`,
    hubTitle: 'Tawhid',
    searchPlaceholder: 'Search lesson...',
    searchAriaLabel: 'Search Tawhid lesson',
    badgeLabel: 'Tawhid',
    cardSubtitle: `${TAUHIDI_LESSONS.length} Lessons`,
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  tarihi: {
    lessons: TARIHI_LESSONS,
    hubEyebrow: `${TARIHI_LESSONS.length} Lessons`,
    hubTitle: 'Islamic History',
    searchPlaceholder: 'Search lesson...',
    searchAriaLabel: 'Search Islamic History lesson',
    badgeLabel: 'History',
    cardSubtitle: `${TARIHI_LESSONS.length} Lessons`,
    icon: <Landmark className="h-5 w-5" />,
  },
  tajweedi: {
    lessons: TAJWEEDI_LESSONS,
    hubEyebrow: `${TAJWEEDI_LESSONS.length} Lessons`,
    hubTitle: 'Tajweed',
    searchPlaceholder: 'Search lesson...',
    searchAriaLabel: 'Search Tajweed lesson',
    badgeLabel: 'Tajweed',
    cardSubtitle: `${TAJWEEDI_LESSONS.length} Lessons`,
    icon: <AudioLines className="h-5 w-5" />,
  },
  arabic: {
    lessons: ARABIC_LESSONS,
    hubEyebrow: `${ARABIC_LESSONS.length} Lessons`,
    hubTitle: 'Arabic Learning',
    searchPlaceholder: 'Search lesson...',
    searchAriaLabel: 'Search Arabic lesson',
    badgeLabel: 'Arabic',
    cardSubtitle: `${ARABIC_LESSONS.length} Lessons`,
    icon: <Languages className="h-5 w-5" />,
  },
};

export const MoreView: React.FC<MoreViewProps> = ({
  location,
  largeText,
  selectedModuleId,
  onSelectModuleId,
  selectedCurriculumLessonId,
  onSelectCurriculumLessonId,
  isQaOpen,
  onSetQaOpen,
  selectedQaId,
  onSelectQaId,
  activeTool,
  onSelectTool,
  onOpenBookmark,
  onOpenLocationModal,
  onOpenHayatuka,
}) => {
  const [lessonQuery, setLessonQuery] = useState('');
  const [qaQuery, setQaQuery] = useState('');
  const [qaCategory, setQaCategory] = useState<QaCategoryId>('all');

  useEffect(() => {
    setLessonQuery('');
  }, [selectedModuleId]);

  const deepCurriculum = selectedModuleId
    ? DEEP_CURRICULUM_MAP[selectedModuleId]
    : null;

  const selectedDeepLesson = useMemo(() => {
    if (!deepCurriculum || !selectedCurriculumLessonId) return null;
    return (
      deepCurriculum.lessons.find((l) => l.id === selectedCurriculumLessonId) ??
      null
    );
  }, [deepCurriculum, selectedCurriculumLessonId]);

  const filteredDeepLessons = useMemo(() => {
    if (!deepCurriculum) return [];
    const q = lessonQuery.trim().toLowerCase();
    if (!q) return deepCurriculum.lessons;
    return deepCurriculum.lessons.filter(
      (lesson) =>
        lesson.hausaTitle.toLowerCase().includes(q) ||
        lesson.englishSubtitle.toLowerCase().includes(q) ||
        lesson.summary.toLowerCase().includes(q) ||
        String(lesson.number) === q ||
        lesson.sections.some(
          (sec) =>
            sec.heading.toLowerCase().includes(q) ||
            sec.paragraphs.some((p) => p.toLowerCase().includes(q)),
        ),
    );
  }, [deepCurriculum, lessonQuery]);

  const selectedQaItem = useMemo(
    () => QA_ITEMS.find((item) => item.id === selectedQaId) ?? null,
    [selectedQaId],
  );

  const filteredQaItems = useMemo(() => {
    const q = qaQuery.trim().toLowerCase();
    return QA_ITEMS.filter((item) => {
      if (qaCategory !== 'all') {
        if (qaCategory === 'sarkakiya') {
          if (item.category !== 'sarkakiya' && !item.isComplex) return false;
        } else if (item.category !== qaCategory) {
          return false;
        }
      }
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.shortAnswer.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        String(item.number) === q ||
        item.detailedAnswer.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [qaCategory, qaQuery]);

  const currentViewKey = activeTool
    ? `tool:${activeTool}`
    : isQaOpen && selectedQaId
      ? 'qa:detail'
      : isQaOpen
        ? 'more:qa'
        : selectedModuleId && selectedCurriculumLessonId
          ? 'lesson:detail'
          : selectedModuleId
            ? `more:module:${selectedModuleId}`
            : 'more:home';

  const prevViewKeyRef = useRef<string>(currentViewKey);
  const [prevKeyForAnim, setPrevKeyForAnim] = useState<string>(currentViewKey);
  const [viewAnim, setViewAnim] = useState<
    'animate-view-in' | 'animate-view-back'
  >('animate-view-in');
  if (prevKeyForAnim !== currentViewKey) {
    const returningToHome = currentViewKey === 'more:home';
    const returningToQaList =
      currentViewKey === 'more:qa' && prevKeyForAnim === 'qa:detail';
    const returningToModuleList =
      currentViewKey.startsWith('more:module:') &&
      prevKeyForAnim === 'lesson:detail';
    setPrevKeyForAnim(currentViewKey);
    setViewAnim(
      returningToHome || returningToQaList || returningToModuleList
        ? 'animate-view-back'
        : 'animate-view-in',
    );
  }

  const [prevQaIdForAnim, setPrevQaIdForAnim] = useState<string | null>(selectedQaId);
  const [qaDetailAnim, setQaDetailAnim] = useState<
    'animate-view-in' | 'animate-view-back'
  >('animate-view-in');
  if (prevQaIdForAnim !== selectedQaId) {
    const prevIdx = prevQaIdForAnim
      ? QA_ITEMS.findIndex((item) => item.id === prevQaIdForAnim)
      : -1;
    const nextIdx = selectedQaId
      ? QA_ITEMS.findIndex((item) => item.id === selectedQaId)
      : -1;
    setPrevQaIdForAnim(selectedQaId);
    setQaDetailAnim(
      prevIdx >= 0 && nextIdx >= 0 && nextIdx < prevIdx
        ? 'animate-view-back'
        : 'animate-view-in',
    );
  }

  const [prevLessonIdForAnim, setPrevLessonIdForAnim] = useState<string | null>(
    selectedCurriculumLessonId,
  );
  const [lessonDetailAnim, setLessonDetailAnim] = useState<
    'animate-view-in' | 'animate-view-back'
  >('animate-view-in');
  if (prevLessonIdForAnim !== selectedCurriculumLessonId) {
    const lessonsList = deepCurriculum?.lessons ?? [];
    const prevIdx = prevLessonIdForAnim
      ? lessonsList.findIndex((l) => l.id === prevLessonIdForAnim)
      : -1;
    const nextIdx = selectedCurriculumLessonId
      ? lessonsList.findIndex((l) => l.id === selectedCurriculumLessonId)
      : -1;
    setPrevLessonIdForAnim(selectedCurriculumLessonId);
    setLessonDetailAnim(
      prevIdx >= 0 && nextIdx >= 0 && nextIdx < prevIdx
        ? 'animate-view-back'
        : 'animate-view-in',
    );
  }

  const readerMemoryKey =
    isQaOpen && selectedQaItem
      ? `qa:${selectedQaItem.id}`
      : deepCurriculum && selectedDeepLesson
        ? `lesson:${selectedDeepLesson.id}`
        : null;

  useReadingPositionMemory({
    key: readerMemoryKey,
    isReady: Boolean(readerMemoryKey),
    headerOffset: 76,
  });

  useEffect(() => {
    const prev = prevViewKeyRef.current;
    if (prev !== currentViewKey) {
      const returningToHome = currentViewKey === 'more:home';
      const returningToQaList =
        currentViewKey === 'more:qa' && prev === 'qa:detail';
      const returningToModuleList =
        currentViewKey.startsWith('more:module:') && prev === 'lesson:detail';
      const enteringReader =
        currentViewKey === 'qa:detail' || currentViewKey === 'lesson:detail';

      if (returningToHome || returningToQaList || returningToModuleList) {
        restoreScroll(currentViewKey);
      } else if (!enteringReader) {
        scrollToTopInstant();
      }
      prevViewKeyRef.current = currentViewKey;
    }
  }, [currentViewKey]);

  useEffect(() => {
    if (isQaOpen && selectedQaItem) {
      recordLastRead({
        kind: 'qa',
        targetId: selectedQaItem.id,
        title: `Tambaya ta ${selectedQaItem.number} · ${selectedQaItem.categoryLabel}`,
        subtitle: getShortQaTitle(selectedQaItem.id, selectedQaItem.question),
      });
    }
  }, [isQaOpen, selectedQaItem]);

  useEffect(() => {
    if (selectedModuleId && selectedDeepLesson && deepCurriculum) {
      recordLastRead({
        kind: 'lesson',
        moduleId: selectedModuleId,
        targetId: selectedDeepLesson.id,
        title: `${deepCurriculum.badgeLabel} · Darasi na ${selectedDeepLesson.number}`,
        subtitle: getShortLessonTitle(
          selectedDeepLesson.id,
          selectedDeepLesson.hausaTitle,
        ),
      });
    }
  }, [deepCurriculum, selectedDeepLesson, selectedModuleId]);

  // 0. Daily Utility Tools View
  if (activeTool === 'tasbih') {
    return (
      <div key="tool-tasbih" className={viewAnim}>
        <TasbihTool />
      </div>
    );
  }
  if (activeTool === 'zakat') {
    return (
      <div key="tool-zakat" className={viewAnim}>
        <ZakatTool />
      </div>
    );
  }
  if (activeTool === 'qibla') {
    return (
      <div key="tool-qibla" className={viewAnim}>
        <QiblaCompassTool
          location={location}
          onOpenLocationModal={onOpenLocationModal}
        />
      </div>
    );
  }
  if (activeTool === 'fasting') {
    return (
      <div key="tool-fasting" className={viewAnim}>
        <FastingRemindersTool />
      </div>
    );
  }
  if (activeTool === 'bookmarks') {
    return (
      <div key="tool-bookmarks" className={viewAnim}>
        <BookmarksTool onOpenBookmark={onOpenBookmark} />
      </div>
    );
  }

  // 1. Tambayoyi da Amsa — Single Q&A Detail View
  if (isQaOpen && selectedQaItem) {
    const currentIdx = QA_ITEMS.findIndex((x) => x.id === selectedQaItem.id);
    const prevItem = currentIdx > 0 ? QA_ITEMS[currentIdx - 1] : null;
    const nextItem =
      currentIdx < QA_ITEMS.length - 1 ? QA_ITEMS[currentIdx + 1] : null;

    return (
      <div
        key={`qa-detail-${selectedQaItem.id}`}
        className={`${qaDetailAnim} space-y-4`}
      >
        <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white shadow-sm border border-transparent dark:border-[#1B3566]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <span className="text-xs font-medium text-[#E2C15A] tabular-nums">
                Tambaya ta {selectedQaItem.number} cikin {QA_ITEMS.length} ·{' '}
                {selectedQaItem.categoryLabel}
                {selectedQaItem.isComplex ? ' · Mai Sarƙaƙiya' : ''}
              </span>
              <h1 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                {selectedQaItem.question}
              </h1>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <ShareButton
                variant="dark"
                title={`Tambaya ta ${selectedQaItem.number}`}
                text={`Tambaya: ${selectedQaItem.question}\n\nAmsa: ${selectedQaItem.shortAnswer}${
                  selectedQaItem.dalili
                    ? `\n\nDalili (${selectedQaItem.dalili.source}): ${selectedQaItem.dalili.hausaTranslation}`
                    : ''
                }`}
              />
              <BookmarkButton
                variant="dark"
                entry={{
                  kind: 'qa',
                  targetId: selectedQaItem.id,
                  title: `Tambaya ta ${selectedQaItem.number} · ${selectedQaItem.categoryLabel}`,
                  subtitle: getShortQaTitle(
                    selectedQaItem.id,
                    selectedQaItem.question,
                  ),
                }}
              />
            </div>
          </div>
        </section>

        {/* Quick Direct Answer */}
        <section className="rounded-2xl bg-[#F6F8FC] dark:bg-[#0B1D3D]/80 p-4 sm:p-5 border border-[#C9A227]/45 space-y-1.5 shadow-xs">
          <div className="text-xs font-semibold text-[#9A7815] dark:text-[#E2C15A]">
            Amsa a Taƙaice
          </div>
          <p
            className={`font-reading font-semibold text-[#081732] dark:text-white ${
              largeText ? 'text-base sm:text-lg' : 'text-[15px] sm:text-base'
            }`}
          >
            {selectedQaItem.shortAnswer}
          </p>
        </section>

        {/* Detailed Answer & Proof */}
        <article className="rounded-2xl bg-white dark:bg-[#0A1935] p-5 sm:p-6 border border-slate-200/90 dark:border-[#1A3361] space-y-5 shadow-xs">
          {selectedQaItem.dalili && (
            <div className="rounded-2xl bg-[#F6F8FC] dark:bg-[#061126] p-4 sm:p-5 border border-slate-200/75 dark:border-[#182F5B] space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-[#9A7815] dark:text-[#E2C15A]">
                <span>Dalili</span>
                <span className="text-slate-500 dark:text-slate-400 font-medium">
                  {selectedQaItem.dalili.source}
                </span>
              </div>
              <p
                dir="rtl"
                className={`text-right leading-[2.1] font-medium text-[#081732] dark:text-[#F3DC94] ${
                  largeText ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
                }`}
              >
                {selectedQaItem.dalili.arabic}
              </p>
              <p
                className={`font-reading text-slate-700 dark:text-slate-200 ${
                  largeText ? 'text-[15px] sm:text-base' : 'text-sm sm:text-[15px]'
                }`}
              >
                {selectedQaItem.dalili.hausaTranslation}
              </p>
            </div>
          )}

          <div className="space-y-3">
            <h2 className="text-xs font-semibold text-[#081732] dark:text-[#E2C15A]">
              Bayani
            </h2>
            {selectedQaItem.detailedAnswer.map((paragraph, idx) => (
              <p
                key={idx}
                className={`font-reading text-[#0A1931] dark:text-slate-100 ${
                  largeText ? 'text-base sm:text-lg' : 'text-[15px] sm:text-base'
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {selectedQaItem.nuanceNote && (
            <div className="rounded-xl bg-[#F6F8FC] dark:bg-[#07132B] p-4 border border-slate-200/75 dark:border-[#183160] space-y-1">
              <div className="text-xs font-semibold text-[#9A7815] dark:text-[#E2C15A]">
                Lura
              </div>
              <p
                className={`font-reading text-slate-700 dark:text-slate-200 ${
                  largeText ? 'text-[15px] sm:text-base' : 'text-sm sm:text-[15px]'
                }`}
              >
                {selectedQaItem.nuanceNote}
              </p>
            </div>
          )}
        </article>

        {/* Sequential Q&A Navigation */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <button
            type="button"
            disabled={!prevItem}
            onClick={() => prevItem && onSelectQaId(prevItem.id)}
            className="min-h-[44px] px-4 rounded-xl border border-slate-200 dark:border-[#1F3A6D] bg-white dark:bg-[#0A1935] text-xs font-semibold text-[#081732] dark:text-white hover:border-[#C9A227] disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap"
          >
            {prevItem ? `Question ${prevItem.number}` : 'Start'}
          </button>
          <button
            type="button"
            disabled={!nextItem}
            onClick={() => nextItem && onSelectQaId(nextItem.id)}
            className="min-h-[44px] px-4 rounded-xl bg-[#081732] dark:bg-[#C9A227] text-xs font-semibold text-[#F3DC94] dark:text-[#061126] hover:bg-[#0E244D] dark:hover:bg-[#E2C15A] disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap"
          >
            {nextItem ? `Question ${nextItem.number}` : 'End'}
          </button>
        </div>
      </div>
    );
  }

  // 2. Tambayoyi da Amsa — Index & Category Browser
  if (isQaOpen) {
    return (
      <div className={`${viewAnim} space-y-4`}>
        <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white shadow-sm border border-transparent dark:border-[#1B3566]">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                Q&A / Fatawa
              </h1>
              <p className="mt-0.5 text-xs text-[#E2C15A] tabular-nums">
                {QA_ITEMS.length} Questions
              </p>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F3DC94]">
              <MessageCircleQuestion className="h-5 w-5" />
            </div>
          </div>
        </section>

        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            inputMode="search"
            value={qaQuery}
            onChange={(e) => setQaQuery(e.target.value)}
            placeholder="Search question..."
            aria-label="Search question"
            className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-[#1A3361] bg-white dark:bg-[#0A1935] pl-10 pr-10 text-sm text-[#0A1931] dark:text-white placeholder:text-slate-400 transition-colors focus:border-[#081732] dark:focus:border-[#C9A227] focus:outline-none"
          />
          {qaQuery && (
            <button
              type="button"
              onClick={() => setQaQuery('')}
              aria-label="Clear search"
              className="tap-press absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-[#081732] dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div
          className="no-scrollbar flex gap-2 overflow-x-auto pb-1 -mx-1 px-1"
          role="tablist"
          aria-label="Q&A Categories"
        >
          {QA_CATEGORIES.map((cat) => {
            const active = qaCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setQaCategory(cat.id)}
                className={`tap-press min-h-[44px] px-3.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 border ${
                  active
                    ? 'bg-[#081732] dark:bg-[#C9A227] text-[#F3DC94] dark:text-[#061126] border-[#081732] dark:border-[#C9A227] shadow-xs'
                    : 'bg-white dark:bg-[#0A1935] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1A3361] hover:border-[#C9A227]'
                }`}
              >
                {cat.englishLabel}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredQaItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                saveScroll('more:qa');
                onSelectQaId(item.id);
              }}
              className="soft-card group flex items-center justify-between gap-3 rounded-2xl bg-white dark:bg-[#0A1935] p-3.5 sm:p-4 border border-slate-200/85 dark:border-[#1A3361] hover:border-[#C9A227] text-left shadow-xs"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#081732] dark:bg-[#153166] text-xs font-bold text-[#F3DC94] tabular-nums transition-transform duration-200 group-hover:scale-105">
                  {item.number}
                </span>
                <div className="min-w-0 space-y-0.5">
                  <h2 className="font-reading text-sm font-bold text-[#081732] dark:text-white leading-snug truncate">
                    {getShortQaTitle(item.id, item.question)}
                  </h2>
                  <div className="text-[11px] font-medium text-[#9A7815] dark:text-[#E2C15A] truncate">
                    {item.categoryLabel}
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#9A7815] dark:group-hover:text-[#E2C15A] group-hover:translate-x-0.5 transition-all duration-200 shrink-0" />
            </button>
          ))}
        </div>

        {filteredQaItems.length === 0 && (
          <div className="rounded-2xl bg-white dark:bg-[#0A1935] p-6 text-center border border-slate-200/90 dark:border-[#1A3361] text-sm text-slate-500 dark:text-slate-400">
            Ba a sami tambayar da ta dace da bincikenka ba.
          </div>
        )}
      </div>
    );
  }

  // 3. Deep Curriculum Lesson Reader View (Tauhidi, Tarihi, Tajweedi, Koyon Larabci)
  if (deepCurriculum && selectedDeepLesson) {
    const currentIdx = deepCurriculum.lessons.findIndex(
      (l) => l.id === selectedDeepLesson.id,
    );
    const prevLesson =
      currentIdx > 0 ? deepCurriculum.lessons[currentIdx - 1] : null;
    const nextLesson =
      currentIdx < deepCurriculum.lessons.length - 1
        ? deepCurriculum.lessons[currentIdx + 1]
        : null;

    return (
      <div
        key={`lesson-detail-${selectedDeepLesson.id}`}
        className={`${lessonDetailAnim} space-y-4`}
      >
        <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white shadow-sm border border-transparent dark:border-[#1B3566]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <span className="text-xs font-medium text-[#E2C15A] tabular-nums">
                Darasi na {selectedDeepLesson.number} cikin{' '}
                {deepCurriculum.lessons.length} · {deepCurriculum.badgeLabel}
              </span>
              <h1 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                {getShortLessonTitle(
                  selectedDeepLesson.id,
                  selectedDeepLesson.hausaTitle,
                )}
              </h1>
            </div>
            {selectedModuleId && (
              <div className="flex items-center gap-2 shrink-0">
                <ShareButton
                  variant="dark"
                  title={`${deepCurriculum.badgeLabel} · Darasi na ${selectedDeepLesson.number}`}
                  text={`${deepCurriculum.badgeLabel} · Darasi na ${selectedDeepLesson.number}: ${getShortLessonTitle(
                    selectedDeepLesson.id,
                    selectedDeepLesson.hausaTitle,
                  )}\n\nDalili (${selectedDeepLesson.mainDalili.source}):\n${selectedDeepLesson.mainDalili.hausaTranslation}`}
                />
                <BookmarkButton
                  variant="dark"
                  entry={{
                    kind: 'lesson',
                    moduleId: selectedModuleId,
                    targetId: selectedDeepLesson.id,
                    title: `${deepCurriculum.badgeLabel} · Darasi na ${selectedDeepLesson.number}`,
                    subtitle: getShortLessonTitle(
                      selectedDeepLesson.id,
                      selectedDeepLesson.hausaTitle,
                    ),
                  }}
                />
              </div>
            )}
          </div>
        </section>

        {/* Primary Qur'an / Sunnah Proof */}
        <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-3 shadow-xs">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#9A7815] dark:text-[#E2C15A]">
            <span>Dalili</span>
            <span className="text-slate-500 dark:text-slate-400 font-medium text-right">
              {selectedDeepLesson.mainDalili.source}
            </span>
          </div>
          <p
            dir="rtl"
            className={`rounded-2xl bg-[#F6F8FC] dark:bg-[#061126] p-4 sm:p-5 text-right leading-[2.15] font-medium text-[#081732] dark:text-[#F3DC94] border border-slate-200/70 dark:border-[#182F5B] ${
              largeText ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
            }`}
          >
            {selectedDeepLesson.mainDalili.arabic}
          </p>
          <p
            className={`font-reading text-[#0A1931] dark:text-slate-100 ${
              largeText ? 'text-base sm:text-lg' : 'text-[15px] sm:text-base'
            }`}
          >
            {selectedDeepLesson.mainDalili.hausaTranslation}
          </p>
        </section>

        {/* Thorough Sectioned Commentary */}
        <div className="space-y-4">
          {selectedDeepLesson.sections.map((section) => (
            <article
              key={section.heading}
              className="rounded-2xl bg-white dark:bg-[#0A1935] p-5 sm:p-6 border border-slate-200/90 dark:border-[#1A3361] space-y-4 shadow-xs"
            >
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#081732] dark:text-[#F3DC94] leading-snug">
                {section.heading}
              </h2>

              {section.dalili && (
                <div className="rounded-2xl bg-[#F6F8FC] dark:bg-[#061126] p-4 border border-slate-200/75 dark:border-[#182F5B] space-y-2">
                  <div className="text-[11px] font-semibold text-[#9A7815] dark:text-[#E2C15A]">
                    Dalili / Misali · {section.dalili.source}
                  </div>
                  <p
                    dir="rtl"
                    className={`text-right leading-[2.1] font-medium text-[#081732] dark:text-[#F3DC94] ${
                      largeText ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
                    }`}
                  >
                    {section.dalili.arabic}
                  </p>
                  <p
                    className={`font-reading text-slate-700 dark:text-slate-200 ${
                      largeText ? 'text-[15px] sm:text-base' : 'text-sm sm:text-[15px]'
                    }`}
                  >
                    {section.dalili.hausaTranslation}
                  </p>
                </div>
              )}

              {section.paragraphs.length > 0 && (
                <div className="space-y-3">
                  {section.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={`font-reading text-[#0A1931] dark:text-slate-100 ${
                        largeText
                          ? 'text-base sm:text-lg'
                          : 'text-[15px] sm:text-base'
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}

              {section.bullets && section.bullets.length > 0 && (
                <div className="space-y-2.5 pt-1">
                  {section.bullets.map((b) => (
                    <div
                      key={b.title}
                      className="rounded-xl bg-[#F6F8FC] dark:bg-[#07132B] p-3.5 sm:p-4 border border-slate-200/75 dark:border-[#183160] space-y-1.5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h3 className="text-xs sm:text-sm font-bold text-[#081732] dark:text-white">
                          {b.title}
                        </h3>
                        {b.arabic && (
                          <span
                            dir="rtl"
                            className="text-sm sm:text-base font-semibold text-[#9A7815] dark:text-[#F3DC94]"
                          >
                            {b.arabic}
                          </span>
                        )}
                      </div>
                      <p
                        className={`font-reading text-slate-700 dark:text-slate-200 ${
                          largeText ? 'text-[15px] sm:text-base' : 'text-sm sm:text-[15px]'
                        }`}
                      >
                        {b.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Practical Takeaways */}
        <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-transparent dark:border-[#1B3566] space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#E2C15A]">
            <BookOpen className="h-4 w-4" />
            <span>Darussa</span>
          </div>
          <ul className="space-y-2">
            {selectedDeepLesson.practicalTakeaways.map((tip, idx) => (
              <li
                key={idx}
                className={`font-reading flex items-start gap-2.5 text-slate-100 ${
                  largeText ? 'text-[15px] sm:text-base' : 'text-sm sm:text-[15px]'
                }`}
              >
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white/10 text-[11px] font-bold text-[#F3DC94] tabular-nums">
                  {idx + 1}
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Sequential Lesson Navigation */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <button
            type="button"
            disabled={!prevLesson}
            onClick={() =>
              prevLesson && onSelectCurriculumLessonId(prevLesson.id)
            }
            className="min-h-[44px] px-4 rounded-xl border border-slate-200 dark:border-[#1F3A6D] bg-white dark:bg-[#0A1935] text-xs font-semibold text-[#081732] dark:text-white hover:border-[#C9A227] disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap"
          >
            {prevLesson ? `Lesson ${prevLesson.number}` : 'Start'}
          </button>
          <button
            type="button"
            disabled={!nextLesson}
            onClick={() =>
              nextLesson && onSelectCurriculumLessonId(nextLesson.id)
            }
            className="min-h-[44px] px-4 rounded-xl bg-[#081732] dark:bg-[#C9A227] text-xs font-semibold text-[#F3DC94] dark:text-[#061126] hover:bg-[#0E244D] dark:hover:bg-[#E2C15A] disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap"
          >
            {nextLesson ? `Lesson ${nextLesson.number}` : 'End'}
          </button>
        </div>
      </div>
    );
  }

  // 4. Deep Curriculum Hub (14-Lesson Index for all 4 modules)
  if (deepCurriculum) {
    return (
      <div className={`${viewAnim} space-y-4`}>
        <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white shadow-sm border border-transparent dark:border-[#1B3566]">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                {deepCurriculum.hubTitle}
              </h1>
              <p className="mt-0.5 text-xs text-[#E2C15A] tabular-nums">
                {deepCurriculum.hubEyebrow}
              </p>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F3DC94]">
              {deepCurriculum.icon}
            </div>
          </div>
        </section>

        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            inputMode="search"
            value={lessonQuery}
            onChange={(e) => setLessonQuery(e.target.value)}
            placeholder={deepCurriculum.searchPlaceholder}
            aria-label={deepCurriculum.searchAriaLabel}
            className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-[#1A3361] bg-white dark:bg-[#0A1935] pl-10 pr-10 text-sm text-[#0A1931] dark:text-white placeholder:text-slate-400 transition-colors focus:border-[#081732] dark:focus:border-[#C9A227] focus:outline-none"
          />
          {lessonQuery && (
            <button
              type="button"
              onClick={() => setLessonQuery('')}
              aria-label="Clear search"
              className="tap-press absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-[#081732] dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredDeepLessons.map((lesson) => (
            <button
              key={lesson.id}
              type="button"
              onClick={() => {
                if (selectedModuleId) {
                  saveScroll(`more:module:${selectedModuleId}`);
                }
                onSelectCurriculumLessonId(lesson.id);
              }}
              className="soft-card group flex items-center justify-between gap-3 rounded-2xl bg-white dark:bg-[#0A1935] p-3.5 sm:p-4 border border-slate-200/85 dark:border-[#1A3361] hover:border-[#C9A227] text-left shadow-xs"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#081732] dark:bg-[#153166] text-xs font-bold text-[#F3DC94] tabular-nums transition-transform duration-200 group-hover:scale-105">
                  {lesson.number}
                </span>
                <h2 className="font-reading text-sm font-bold text-[#081732] dark:text-white leading-snug truncate">
                  {getShortLessonTitle(lesson.id, lesson.hausaTitle)}
                </h2>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#9A7815] dark:group-hover:text-[#E2C15A] group-hover:translate-x-0.5 transition-all duration-200 shrink-0" />
            </button>
          ))}
        </div>

        {filteredDeepLessons.length === 0 && (
          <div className="rounded-2xl bg-white dark:bg-[#0A1935] p-6 text-center border border-slate-200/90 dark:border-[#1A3361] text-sm text-slate-500 dark:text-slate-400">
            Ba a sami darasin da ya dace da bincikenka ba.
          </div>
        )}
      </div>
    );
  }

  // 5. More Features Landing Screen (2x2 Grid + Tambayoyi da Amsa + Tools)
  return (
    <div className={`${viewAnim} space-y-4`}>
      <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white shadow-sm border border-transparent dark:border-[#1B3566]">
        <div className="flex items-center justify-between gap-3">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            More Features
          </h1>
          <Grid2x2 className="h-6 w-6 text-[#E2C15A] shrink-0" />
        </div>
      </section>

      {/* 2x2 Grid: Tawhid, Islamic History, Tajweed, Arabic Learning */}
      <section
        aria-label="Learning Modules"
        className="grid grid-cols-2 gap-2.5 sm:gap-3"
      >
        {LEARNING_MODULES.map((mod, idx) => {
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => {
                saveScroll('more:home');
                onSelectModuleId(mod.id);
              }}
              style={{animationDelay: `${idx * 22}ms`}}
              className="animate-card-enter soft-card group text-left rounded-2xl bg-white dark:bg-[#0A1935] p-3.5 sm:p-4 border border-slate-200/85 dark:border-[#1A3361] hover:border-[#C9A227] shadow-xs flex flex-col justify-between gap-3 min-h-[100px]"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#081732] dark:bg-[#153166] text-[#F3DC94] group-hover:scale-105 transition-transform">
                  {MODULE_ICONS[mod.id]}
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#9A7815] dark:group-hover:text-[#E2C15A] group-hover:translate-x-0.5 transition-all shrink-0" />
              </div>

              <h2 className="text-sm sm:text-base font-bold text-[#081732] dark:text-white leading-snug truncate">
                {mod.title}
              </h2>
            </button>
          );
        })}
      </section>

      {/* Q&A / Fatawa Full-Width Row */}
      <section aria-label="Q&A and Fatawa">
        <button
          type="button"
          onClick={() => {
            saveScroll('more:home');
            onSetQaOpen(true);
          }}
          className="animate-card-enter soft-card group w-full text-left rounded-2xl bg-white dark:bg-[#0A1935] p-3.5 sm:p-4 border border-slate-200/85 dark:border-[#1A3361] hover:border-[#C9A227] shadow-xs flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#081732] dark:bg-[#153166] text-[#F3DC94] group-hover:scale-105 transition-transform">
              <MessageCircleQuestion className="h-4 w-4" />
            </div>
            <h2 className="text-sm sm:text-base font-bold text-[#081732] dark:text-white leading-snug truncate">
              Q&amp;A / Fatawa
            </h2>
          </div>
          <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#9A7815] dark:group-hover:text-[#E2C15A] group-hover:translate-x-0.5 transition-all shrink-0" />
        </button>
      </section>

      {/* 2x2 Daily Tools Grid (Hayatuka Ya Ghulam at bottom-right; Bookmarks stays in Menu drawer) */}
      <section aria-label="Daily Worship Tools" className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {(
          [
            {
              id: 'tasbih' as const,
              title: 'Tasbih',
              subtitle: 'Dhikr Counter',
              icon: <Sparkles className="h-4 w-4" />,
              onClick: () => {
                saveScroll('more:home');
                onSelectTool('tasbih');
              },
            },
            {
              id: 'zakat' as const,
              title: 'Zakat',
              subtitle: 'Calculator · 2.5%',
              icon: <Calculator className="h-4 w-4" />,
              onClick: () => {
                saveScroll('more:home');
                onSelectTool('zakat');
              },
            },
            {
              id: 'fasting' as const,
              title: 'Sunnah Fasting',
              subtitle: '8 Types',
              icon: <CalendarDays className="h-4 w-4" />,
              onClick: () => {
                saveScroll('more:home');
                onSelectTool('fasting');
              },
            },
            {
              id: 'hayatuka' as const,
              title: 'Hayatuka Ya Ghulam',
              subtitle: 'Book',
              icon: <Feather className="h-4 w-4" />,
              onClick: () => {
                saveScroll('more:home');
                onOpenHayatuka();
              },
            },
          ] as const
        ).map((tool, idx) => (
          <button
            key={tool.id}
            type="button"
            onClick={tool.onClick}
            style={{animationDelay: `${idx * 18}ms`}}
            className="animate-card-enter soft-card group text-left rounded-2xl bg-white dark:bg-[#0A1935] p-3.5 sm:p-4 border border-slate-200/85 dark:border-[#1A3361] hover:border-[#C9A227] shadow-xs flex flex-col justify-between gap-3 min-h-[100px]"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#081732] dark:bg-[#153166] text-[#F3DC94] group-hover:scale-105 transition-transform">
                {tool.icon}
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#9A7815] dark:group-hover:text-[#E2C15A] group-hover:translate-x-0.5 transition-all shrink-0" />
            </div>
            <h2 className="text-sm font-bold text-[#081732] dark:text-white leading-snug truncate">
              {tool.title}
            </h2>
          </button>
        ))}
      </section>
    </div>
  );
};
