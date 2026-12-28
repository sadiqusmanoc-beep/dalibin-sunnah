import React, {useEffect, useMemo, useState} from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpenText,
  Calculator,
  CalendarHeart,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Download,
  HeartHandshake,
  History,
  ImageDown,
  Layers,
  MapPin,
  Minus,
  Moon,
  Plus,
  Search,
  Share2,
  ShieldAlert,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import {
  FASTING_EXCUSE_CATEGORIES,
  ITIKAF_CHECKLIST,
  KHATAM_JUZ_LIST,
  KHATAM_PLANS,
  KHATAM_PRACTICAL_TIPS,
  LAILATUL_QADR_SIGNS,
  LAST_TEN_DUAS,
  LAST_TEN_MISCONCEPTIONS,
  LAST_TEN_SCHEDULE,
  RAMADAN_COMMON_MISTAKES,
  RAMADAN_DUAS,
  RAMADAN_FIQH_TOPICS,
  RAMADAN_HISTORY_EVENTS,
  RAMADAN_STATUS_CARDS_30,
  SHAWWAL_GUIDE_POINTS,
} from '../data/ramadanData';
import type {CalcMethodKey, UserLocation} from '../utils/prayerService';
import {
  computeSahurIftar,
  getRamadanStatus,
  loadKhatamState,
  loadLastTenState,
  loadQadaState,
  loadShawwalState,
  saveKhatamState,
  saveLastTenState,
  saveQadaState,
  saveShawwalState,
  type QadaState,
} from '../utils/ramadanStorage';
import {saveScroll} from '../utils/scrollMemory';
import {
  STATUS_CARD_PALETTES,
  downloadOrShareStatusCard,
  type StatusCardThemeId,
} from '../utils/statusCardCanvas';
import {BrandEmblem} from './BrandEmblem';
import {OfflineDuasPlayer} from './OfflineDuasPlayer';
import {ShareButton} from './ShareButton';
import {ZakatFitrCard} from './tools/ZakatFitrCard';

export type RamadanSubPage =
  | 'status'
  | 'khatam'
  | 'fiqh'
  | 'duas'
  | 'last-ten'
  | 'shawwal'
  | 'excuses'
  | 'fitr';

export const RAMADAN_SUBPAGE_TITLES: Record<RamadanSubPage, string> = {
  status: 'Katunan Status (1–30)',
  khatam: 'Tsarin Sauke Alƙur’ani',
  fiqh: 'Fiƙihun Azumi & Tarihi',
  duas: 'Addu’o’in Ramadan',
  'last-ten': 'Goma na Ƙarshe',
  shawwal: 'Azumin 6 na Shawwal',
  excuses: 'Masu Uzuri da Ramuwa',
  fitr: 'Zakatul Fitr',
};

interface RamadanViewProps {
  now: Date;
  location: UserLocation;
  calcMethod: CalcMethodKey;
  use24h: boolean;
  largeText: boolean;
  activeSubPage: RamadanSubPage | null;
  onSelectSubPage: (page: RamadanSubPage | null) => void;
  onOpenLocationModal: () => void;
}

type StatusFilter = 'all' | '1-10' | '11-20' | '21-30' | 'odd';

const RAMADAN_HERO_IMAGE = '/src/assets/images/ramadan_hub_hero_1798124673325.jpg';
const ODD_NIGHTS = [21, 23, 25, 27, 29];
const ITIKAF_STORAGE_KEY = 'dalibin_itikaf_checklist_v1';

function loadItikafChecklist(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(ITIKAF_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object'
      ? (parsed as Record<string, boolean>)
      : {};
  } catch {
    return {};
  }
}

export const RamadanView: React.FC<RamadanViewProps> = ({
  now,
  location,
  calcMethod,
  use24h,
  largeText,
  activeSubPage,
  onSelectSubPage,
  onOpenLocationModal,
}) => {
  const status = useMemo(() => getRamadanStatus(now), [now]);
  const times = useMemo(
    () => computeSahurIftar(now, location, calcMethod, use24h),
    [now, location, calcMethod, use24h],
  );

  const activeYear = status.activeTrackerYear;
  const initialDay = status.isRamadan ? status.ramadanDay : 1;

  // Persistent state
  const [khatamMap, setKhatamMap] = useState<Record<number, boolean[]>>(() =>
    loadKhatamState(),
  );
  const [lastTen, setLastTen] = useState<Record<number, boolean>>(() =>
    loadLastTenState(),
  );
  const [shawwal, setShawwal] = useState<boolean[]>(() => loadShawwalState());
  const [qada, setQada] = useState<QadaState>(() => loadQadaState());
  const [itikafMap, setItikafMap] = useState<Record<string, boolean>>(() =>
    loadItikafChecklist(),
  );

  // Local UI state
  const [statusDay, setStatusDay] = useState<number>(initialDay);
  const [statusTheme, setStatusTheme] = useState<StatusCardThemeId>('navy');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [statusSearch, setStatusSearch] = useState('');
  const [exporting, setExporting] = useState<'download' | 'share' | null>(null);
  const [exportNote, setExportNote] = useState<string | null>(null);

  const [selectedPlanId, setSelectedPlanId] = useState<string>(KHATAM_PLANS[0].id);

  const [fiqhMode, setFiqhMode] = useState<'fiqh' | 'mistakes' | 'history'>('fiqh');
  const [fiqhSearch, setFiqhSearch] = useState('');
  const [expandedFiqhIds, setExpandedFiqhIds] = useState<Record<string, boolean>>({
    [RAMADAN_FIQH_TOPICS[0].id]: true,
  });

  const [duasSearch, setDuasSearch] = useState('');

  const [prevSubPageForAnim, setPrevSubPageForAnim] =
    useState<RamadanSubPage | null>(activeSubPage);
  const [subPageAnim, setSubPageAnim] = useState<
    'animate-view-in' | 'animate-view-back'
  >('animate-view-in');
  if (prevSubPageForAnim !== activeSubPage) {
    const returningToHub = activeSubPage === null;
    setPrevSubPageForAnim(activeSubPage);
    setSubPageAnim(returningToHub ? 'animate-view-back' : 'animate-view-in');
  }

  const [prevStatusDayForAnim, setPrevStatusDayForAnim] =
    useState<number>(statusDay);
  const [statusCardAnim, setStatusCardAnim] = useState<
    'animate-view-in' | 'animate-view-back'
  >('animate-view-in');
  if (prevStatusDayForAnim !== statusDay) {
    setStatusCardAnim(
      statusDay < prevStatusDayForAnim ? 'animate-view-back' : 'animate-view-in',
    );
    setPrevStatusDayForAnim(statusDay);
  }

  useEffect(() => saveKhatamState(khatamMap), [khatamMap]);
  useEffect(() => saveLastTenState(lastTen), [lastTen]);
  useEffect(() => saveShawwalState(shawwal), [shawwal]);
  useEffect(() => saveQadaState(qada), [qada]);
  useEffect(() => {
    try {
      localStorage.setItem(ITIKAF_STORAGE_KEY, JSON.stringify(itikafMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [itikafMap]);

  // Continuously record current Ramadan sub-page scroll position for the active app session
  useEffect(() => {
    const key = activeSubPage ? `ramadan:${activeSubPage}` : 'ramadan:home';
    let timer: number | null = null;
    const onScroll = () => {
      if (timer !== null) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        saveScroll(key);
      }, 120);
    };
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => {
      if (timer !== null) window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [activeSubPage]);

  const juzDone = useMemo(() => {
    const arr = khatamMap[activeYear];
    if (Array.isArray(arr) && arr.length === 30) return arr;
    return Array(30).fill(false) as boolean[];
  }, [activeYear, khatamMap]);

  const completedJuzCount = juzDone.filter(Boolean).length;
  const khatamPct = Math.round((completedJuzCount / 30) * 100);
  const nextUnfinishedJuz = useMemo(() => {
    const idx = juzDone.findIndex((v) => !v);
    return idx >= 0 ? KHATAM_JUZ_LIST[idx] : null;
  }, [juzDone]);

  const toggleJuz = (index: number) => {
    setKhatamMap((prev) => {
      const current =
        Array.isArray(prev[activeYear]) && prev[activeYear].length === 30
          ? [...prev[activeYear]]
          : (Array(30).fill(false) as boolean[]);
      current[index] = !current[index];
      return {...prev, [activeYear]: current};
    });
  };

  const oddDoneCount = ODD_NIGHTS.filter((n) => lastTen[n]).length;
  const itikafDoneCount = ITIKAF_CHECKLIST.filter((i) => itikafMap[i.id]).length;
  const shawwalDoneCount = shawwal.filter(Boolean).length;
  const remainingQada = Math.max(0, qada.owed - qada.completed);

  const activeCard =
    RAMADAN_STATUS_CARDS_30.find((c) => c.day === statusDay) ??
    RAMADAN_STATUS_CARDS_30[0];
  const activePalette = STATUS_CARD_PALETTES[statusTheme];
  const activeCardIsOdd = ODD_NIGHTS.includes(activeCard.day);

  const activePlan =
    KHATAM_PLANS.find((p) => p.id === selectedPlanId) ?? KHATAM_PLANS[0];

  const handleCardExport = async (mode: 'download' | 'share') => {
    setExporting(mode);
    setExportNote(null);
    try {
      const result = await downloadOrShareStatusCard(activeCard, statusTheme, mode);
      setExportNote(
        result === 'shared'
          ? 'An buɗe wurin raba hoton cikin nasara!'
          : `An sauke hoton Kwana na ${activeCard.day} zuwa wayarka!`,
      );
    } catch (err) {
      const isAbort = err instanceof DOMException && err.name === 'AbortError';
      if (!isAbort) {
        setExportNote('Ba a samu fitar da hoton ba. Sake gwadawa.');
      }
    } finally {
      setExporting(null);
    }
  };

  const filteredStatusCards = useMemo(() => {
    const q = statusSearch.trim().toLowerCase();
    return RAMADAN_STATUS_CARDS_30.filter((item) => {
      if (statusFilter === '1-10' && item.day > 10) return false;
      if (statusFilter === '11-20' && (item.day < 11 || item.day > 20)) return false;
      if (statusFilter === '21-30' && item.day < 21) return false;
      if (statusFilter === 'odd' && !ODD_NIGHTS.includes(item.day)) return false;
      if (!q) return true;
      return (
        String(item.day).includes(q) ||
        item.theme.toLowerCase().includes(q) ||
        item.hausa.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q)
      );
    });
  }, [statusFilter, statusSearch]);

  const filteredFiqhTopics = useMemo(() => {
    const q = fiqhSearch.trim().toLowerCase();
    if (!q) return RAMADAN_FIQH_TOPICS;
    return RAMADAN_FIQH_TOPICS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.points.some((pt) => pt.toLowerCase().includes(q)),
    );
  }, [fiqhSearch]);

  const filteredDuas = useMemo(() => {
    const q = duasSearch.trim().toLowerCase();
    if (!q) return RAMADAN_DUAS;
    return RAMADAN_DUAS.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.occasion.toLowerCase().includes(q) ||
        d.hausa.toLowerCase().includes(q) ||
        d.source.toLowerCase().includes(q),
    );
  }, [duasSearch]);

  const openFiqhTopic = (id: string) => {
    setExpandedFiqhIds((prev) => ({...prev, [id]: !prev[id]}));
  };

  const allFiqhExpanded =
    filteredFiqhTopics.length > 0 &&
    filteredFiqhTopics.every((t) => Boolean(expandedFiqhIds[t.id]));

  const toggleAllFiqh = () => {
    if (allFiqhExpanded) {
      setExpandedFiqhIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const t of filteredFiqhTopics) next[t.id] = true;
      setExpandedFiqhIds(next);
    }
  };

  // ========================================================================
  // SUB-PAGE 1: KATUNAN STATUS NA WHATSAPP (DAY 1 TO DAY 30)
  // ========================================================================
  if (activeSubPage === 'status') {
    const filterTabs: {id: StatusFilter; label: string}[] = [
      {id: 'all', label: 'Duka 30'},
      {id: '1-10', label: '1–10'},
      {id: '11-20', label: '11–20'},
      {id: '21-30', label: '21–30'},
      {id: 'odd', label: 'Mara'},
    ];

    return (
      <div key="ramadan-status" className={`${subPageAnim} space-y-4`}>
        <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-[#C9A227]/35 shadow-sm">
          <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
            Katunan Status na WhatsApp
          </h1>
        </section>

        {/* Theme Switch */}
        <div className="grid grid-cols-3 gap-2">
          {(Object.keys(STATUS_CARD_PALETTES) as StatusCardThemeId[]).map((id) => {
            const pal = STATUS_CARD_PALETTES[id];
            const active = statusTheme === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setStatusTheme(id)}
                className={`tap-press min-h-[44px] rounded-xl px-2 text-xs font-semibold border flex items-center justify-center gap-2 transition-colors ${
                  active
                    ? 'bg-[#081732] dark:bg-[#C9A227] text-[#F3DC94] dark:text-[#061126] border-[#C9A227]'
                    : 'bg-white dark:bg-[#0A1935] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#1A3361] hover:border-[#C9A227]'
                }`}
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-white/40 shrink-0"
                  style={{backgroundColor: pal.bgBottom}}
                  aria-hidden="true"
                />
                <span className="truncate">{pal.label}</span>
              </button>
            );
          })}
        </div>

        {/* Live Luxury Card Preview (matches exported 1080x1350 PNG — name only, NO link!) */}
        <div className="mx-auto max-w-[430px]">
          <div
            key={`status-card-${activeCard.day}`}
            className={`${statusCardAnim} relative overflow-hidden rounded-2xl p-3 shadow-lg transition-colors duration-300`}
            style={{
              background: `linear-gradient(155deg, ${activePalette.bgTop}, ${activePalette.bgBottom})`,
            }}
          >
            <div
              className="pointer-events-none absolute -top-12 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full blur-2xl"
              style={{backgroundColor: activePalette.glow}}
              aria-hidden="true"
            />
            <div
              className="relative rounded-xl p-1.5"
              style={{border: `2px solid ${activePalette.frameOuter}`}}
            >
              <span
                className="absolute -top-1 -left-1 h-2.5 w-2.5 rotate-45"
                style={{backgroundColor: activePalette.frameOuter}}
                aria-hidden="true"
              />
              <span
                className="absolute -top-1 -right-1 h-2.5 w-2.5 rotate-45"
                style={{backgroundColor: activePalette.frameOuter}}
                aria-hidden="true"
              />
              <span
                className="absolute -bottom-1 -left-1 h-2.5 w-2.5 rotate-45"
                style={{backgroundColor: activePalette.frameOuter}}
                aria-hidden="true"
              />
              <span
                className="absolute -bottom-1 -right-1 h-2.5 w-2.5 rotate-45"
                style={{backgroundColor: activePalette.frameOuter}}
                aria-hidden="true"
              />

              <div
                className="rounded-lg px-5 py-7 flex flex-col items-center justify-between text-center min-h-[430px] gap-4"
                style={{border: `1px solid ${activePalette.frameInner}`}}
              >
                <div className="flex flex-col items-center gap-2">
                  <BrandEmblem size={40} />
                  <div
                    className="text-[11px] font-bold tracking-[0.14em]"
                    style={{color: activePalette.titleColor}}
                  >
                    {activeCardIsOdd
                      ? `RAMADAN · DAREN MARA (${activeCard.day} CIKIN 30)`
                      : `RAMADAN · KWANA NA ${activeCard.day} CIKIN 30`}
                  </div>
                  <h2
                    className="font-display text-lg sm:text-xl font-bold leading-snug"
                    style={{color: activePalette.brandColor}}
                  >
                    {activeCard.theme}
                  </h2>
                </div>

                <div className="space-y-3.5 w-full">
                  <p
                    dir="rtl"
                    className="text-xl sm:text-2xl leading-[1.95] font-medium"
                    style={{
                      color: activePalette.arabicColor,
                      fontFamily: "'Amiri', 'Traditional Arabic', serif",
                    }}
                  >
                    {activeCard.arabic}
                  </p>
                  <div className="flex items-center justify-center gap-2" aria-hidden="true">
                    <span
                      className="h-[1px] w-12"
                      style={{backgroundColor: activePalette.frameInner}}
                    />
                    <span
                      className="h-2 w-2 rotate-45"
                      style={{backgroundColor: activePalette.frameOuter}}
                    />
                    <span
                      className="h-[1px] w-12"
                      style={{backgroundColor: activePalette.frameInner}}
                    />
                  </div>
                  <p
                    className="font-reading text-sm font-medium leading-relaxed"
                    style={{color: activePalette.bodyColor}}
                  >
                    “{activeCard.hausa}”
                  </p>
                  <p
                    className="text-xs font-semibold"
                    style={{color: activePalette.titleColor}}
                  >
                    — {activeCard.source}
                  </p>
                </div>

                <div
                  className="rounded-lg px-6 py-2.5"
                  style={{
                    backgroundColor: activePalette.badgeBg,
                    border: `1px solid ${activePalette.frameInner}`,
                  }}
                >
                  <div
                    className="font-display text-sm font-bold"
                    style={{color: activePalette.brandColor}}
                  >
                    Ɗalibin Sunnah
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Prev / Next */}
          <div className="mt-3 flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={statusDay <= 1}
              onClick={() => {
                setExportNote(null);
                setStatusDay((d) => Math.max(1, d - 1));
              }}
              className="tap-press min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-[#1A3361] bg-white dark:bg-[#0A1935] text-xs font-semibold text-[#081732] dark:text-white inline-flex items-center gap-1 disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Baya</span>
            </button>
            <span className="text-xs font-bold text-[#9A7815] dark:text-[#E2C15A] tabular-nums">
              Kwana {statusDay} / 30{activeCardIsOdd ? ' · Mara' : ''}
            </span>
            <button
              type="button"
              disabled={statusDay >= 30}
              onClick={() => {
                setExportNote(null);
                setStatusDay((d) => Math.min(30, d + 1));
              }}
              className="tap-press min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-[#1A3361] bg-white dark:bg-[#0A1935] text-xs font-semibold text-[#081732] dark:text-white inline-flex items-center gap-1 disabled:opacity-40"
            >
              <span>Gaba</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Export Actions */}
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              disabled={exporting !== null}
              onClick={() => void handleCardExport('share')}
              className="tap-press min-h-[46px] rounded-xl bg-[#C9A227] hover:bg-[#E2C15A] text-[#061126] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <Share2 className="h-4 w-4" />
              <span>{exporting === 'share' ? 'Ana shiryawa...' : 'Raba Hoto'}</span>
            </button>
            <button
              type="button"
              disabled={exporting !== null}
              onClick={() => void handleCardExport('download')}
              className="tap-press min-h-[46px] rounded-xl bg-[#081732] dark:bg-[#153166] text-[#F3DC94] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 border border-[#C9A227]/40 disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              <span>{exporting === 'download' ? 'Ana saukewa...' : 'Sauke PNG'}</span>
            </button>
          </div>

          <div className="mt-2 flex items-center justify-center">
            <ShareButton
              variant="light"
              title={`Ramadan · Kwana na ${activeCard.day}`}
              text={`RAMADAN · KWANA NA ${activeCard.day} CIKIN 30\n${activeCard.theme}\n\n${activeCard.arabic}\n\n«${activeCard.hausa}»\n— ${activeCard.source}\n\nDaga Manhajar Ɗalibin Sunnah`}
            />
          </div>

          {exportNote && (
            <p className="mt-2 text-center text-xs font-medium text-[#081732] dark:text-[#F3DC94]">
              {exportNote}
            </p>
          )}
        </div>

        {/* All 30 Days Filterable List & Selector */}
        <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-3 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-[#081732] dark:text-white">
              Dukkan Katunan Ramadan (1 – 30)
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {filteredStatusCards.length} / 30
            </span>
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={statusSearch}
              onChange={(e) => setStatusSearch(e.target.value)}
              placeholder="Bincika maudu’i ko lambar rana (misali: 27, sahur, sadaƙa)..."
              className="min-h-[42px] w-full rounded-xl border border-slate-200 dark:border-[#1A3361] bg-[#F6F8FC] dark:bg-[#061126] pl-9 pr-9 text-xs text-[#081732] dark:text-white placeholder:text-slate-400 focus:border-[#081732] dark:focus:border-[#C9A227] focus:outline-none"
            />
            {statusSearch && (
              <button
                type="button"
                aria-label="Share bincike"
                onClick={() => setStatusSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-5 gap-1.5">
            {filterTabs.map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`tap-press min-h-[36px] rounded-lg text-[11px] font-bold border transition-colors ${
                    active
                      ? 'bg-[#081732] dark:bg-[#C9A227] text-[#F3DC94] dark:text-[#061126] border-[#C9A227]'
                      : 'bg-[#F6F8FC] dark:bg-[#061126] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1A3361]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {filteredStatusCards.length === 0 ? (
            <p className="py-4 text-center text-xs text-slate-500 dark:text-slate-400">
              Ba a samu katin da ya dace da bincikenka ba.
            </p>
          ) : (
            <div className="space-y-2 max-h-[360px] overflow-y-auto pr-0.5 overscroll-contain">
              {filteredStatusCards.map((item) => {
                const selected = item.day === statusDay;
                const isOdd = ODD_NIGHTS.includes(item.day);
                return (
                  <button
                    key={item.day}
                    type="button"
                    onClick={() => {
                      setExportNote(null);
                      setStatusDay(item.day);
                      window.scrollTo({top: 0, behavior: 'smooth'});
                    }}
                    className={`tap-press w-full rounded-xl p-3 border text-left flex items-center gap-3 transition-colors ${
                      selected
                        ? 'bg-[#081732] dark:bg-[#153166] text-white border-[#C9A227]'
                        : isOdd
                          ? 'bg-[#F6F8FC] dark:bg-[#0D2144] text-[#081732] dark:text-white border-[#C9A227]/45 hover:border-[#C9A227]'
                          : 'bg-[#F6F8FC] dark:bg-[#061126] text-[#081732] dark:text-slate-200 border-slate-200 dark:border-[#1A3361] hover:border-[#C9A227]'
                    }`}
                  >
                    <span
                      className={`h-9 w-9 rounded-lg flex items-center justify-center text-xs font-bold tabular-nums shrink-0 ${
                        selected
                          ? 'bg-[#C9A227] text-[#061126]'
                          : isOdd
                            ? 'bg-[#C9A227]/20 text-[#9A7815] dark:text-[#F3DC94]'
                            : 'bg-white dark:bg-[#0B1D3D] text-[#081732] dark:text-[#F3DC94] border border-slate-200 dark:border-[#1A3361]'
                      }`}
                    >
                      {item.day}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold truncate">
                        {item.theme}
                        {isOdd ? ' · Daren Mara' : ''}
                      </div>
                      <div
                        className={`text-[11px] truncate ${
                          selected ? 'text-slate-200' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {item.source}
                      </div>
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 shrink-0 ${
                        selected ? 'text-[#F3DC94]' : 'text-slate-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </div>
    );
  }

  // ========================================================================
  // SUB-PAGE 2: TSARIN SAUKE ALƘUR'ANI (7 STEP-BY-STEP PLANS + 30 JUZ)
  // ========================================================================
  if (activeSubPage === 'khatam') {
    return (
      <div key="ramadan-khatam" className={`${subPageAnim} space-y-4`}>
        <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-[#C9A227]/35 shadow-sm space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
                Tsarin Sauke Alƙur’ani
              </h1>
            </div>
            <div className="text-right shrink-0">
              <div className="text-lg font-bold text-[#F3DC94] tabular-nums">
                {completedJuzCount}/30
              </div>
              <div className="text-[10px] text-slate-300 tabular-nums">{khatamPct}%</div>
            </div>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[#C9A227] transition-all duration-300"
              style={{width: `${khatamPct}%`}}
            />
          </div>
          <div className="text-xs text-slate-200">
            {nextUnfinishedJuz
              ? `Juzu’i na gaba: Na ${nextUnfinishedJuz.juz} (${nextUnfinishedJuz.startRef})`
              : 'Alhamdulillah! Ka kammala dukkan Juzu’ai 30!'}
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="text-xs font-bold text-slate-600 dark:text-slate-300 px-1">
            Zaɓi Tsarin Sauka ({KHATAM_PLANS.length})
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {KHATAM_PLANS.map((plan) => {
              const active = plan.id === selectedPlanId;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`tap-press rounded-2xl p-3 border text-left transition-colors min-h-[70px] flex flex-col justify-between ${
                    active
                      ? 'bg-[#081732] dark:bg-[#C9A227] text-white dark:text-[#061126] border-[#C9A227]'
                      : 'bg-white dark:bg-[#0A1935] text-[#081732] dark:text-white border-slate-200 dark:border-[#1A3361] hover:border-[#C9A227]'
                  }`}
                >
                  <div className="text-sm font-bold leading-tight">{plan.daysLabel}</div>
                  <div
                    className={`text-[11px] ${
                      active
                        ? 'text-[#F3DC94] dark:text-[#061126]/80'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {plan.khatamsCount}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <article className="rounded-2xl bg-white dark:bg-[#0A1935] p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-4 shadow-xs">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-[#9A7815] dark:text-[#E2C15A]">
              {activePlan.khatamsCount} · {activePlan.dailyLoad}
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#081732] dark:text-white">
              {activePlan.title}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Ya fi dacewa da: {activePlan.bestFor}
            </p>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-[#182F5B] border-y border-slate-100 dark:border-[#182F5B]">
            {activePlan.breakdown.map((row) => (
              <div
                key={row.prayer}
                className="py-2.5 flex items-center justify-between gap-3 text-sm"
              >
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  {row.prayer}
                </span>
                <span className="font-bold text-[#081732] dark:text-[#F3DC94] tabular-nums text-right">
                  {row.amount}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-bold text-[#081732] dark:text-white">
              Matakan Aiwatarwa
            </h3>
            <ol className="space-y-2">
              {activePlan.steps.map((step, i) => (
                <li
                  key={i}
                  className={`font-reading flex items-start gap-2.5 text-slate-700 dark:text-slate-200 ${
                    largeText ? 'text-[15px]' : 'text-sm'
                  }`}
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#081732] dark:bg-[#153166] text-[11px] font-bold text-[#F3DC94] tabular-nums">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {activePlan.note && (
            <div className="rounded-xl bg-[#F6F8FC] dark:bg-[#061126] p-3 border border-[#C9A227]/35 text-xs leading-relaxed text-[#9A7815] dark:text-[#E2C15A]">
              Lura: {activePlan.note}
            </div>
          )}
        </article>

        <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-3 shadow-xs">
          <h3 className="text-sm font-bold text-[#081732] dark:text-white">
            Shawarwari Masu Amfani Domin Nasara
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {KHATAM_PRACTICAL_TIPS.map((tip) => (
              <div
                key={tip.id}
                className="rounded-xl bg-[#F6F8FC] dark:bg-[#061126] p-3.5 border border-slate-200/75 dark:border-[#182F5B] space-y-1"
              >
                <div className="text-xs font-bold text-[#081732] dark:text-[#F3DC94]">
                  {tip.title}
                </div>
                <p
                  className={`font-reading leading-relaxed text-slate-600 dark:text-slate-300 ${
                    largeText ? 'text-sm' : 'text-xs'
                  }`}
                >
                  {tip.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 px-1">
            <h3 className="text-sm font-bold text-[#081732] dark:text-white">
              Alamar Juzu’ai 30 ({activeYear} AH)
            </h3>
            <span className="text-xs font-semibold text-[#9A7815] dark:text-[#E2C15A] tabular-nums">
              {completedJuzCount} / 30 ({khatamPct}%)
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {KHATAM_JUZ_LIST.map((item, idx) => {
              const done = juzDone[idx];
              return (
                <button
                  key={item.juz}
                  type="button"
                  onClick={() => toggleJuz(idx)}
                  className={`tap-press rounded-2xl p-3 border flex items-center justify-between gap-3 text-left transition-colors ${
                    done
                      ? 'bg-[#081732] dark:bg-[#153166] border-[#C9A227] text-white'
                      : 'bg-white dark:bg-[#0A1935] border-slate-200/85 dark:border-[#1A3361] text-[#081732] dark:text-white hover:border-[#C9A227]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`h-8 w-8 rounded-xl flex items-center justify-center text-xs font-bold tabular-nums shrink-0 ${
                        done
                          ? 'bg-[#C9A227] text-[#061126]'
                          : 'bg-[#F6F8FC] dark:bg-[#061126] text-[#081732] dark:text-[#F3DC94] border border-slate-200 dark:border-[#1A3361]'
                      }`}
                    >
                      {done ? <Check className="h-4 w-4 stroke-[3]" /> : item.juz}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate">
                        Juzu’i na {item.juz} ·{' '}
                        <span
                          dir="rtl"
                          className={`font-normal ${
                            done
                              ? 'text-[#F3DC94]'
                              : 'text-[#9A7815] dark:text-[#F3DC94]'
                          }`}
                        >
                          {item.arabicName}
                        </span>
                      </div>
                      <div
                        className={`text-[11px] truncate ${
                          done ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        Fara: {item.startRef}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // ========================================================================
  // SUB-PAGE 3: FIƘIHUN AZUMI (14), KUSKURE DA GYARA (6), & TARIHI (5)
  // ========================================================================
  if (activeSubPage === 'fiqh') {
    return (
      <div key="ramadan-fiqh" className={`${subPageAnim} space-y-4`}>
        <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-[#C9A227]/35 shadow-sm">
          <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
            Fiƙihun Azumi &amp; Tarihin Ramadan
          </h1>
        </section>

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => setFiqhMode('fiqh')}
            className={`tap-press min-h-[44px] rounded-xl px-2 text-xs font-bold border ${
              fiqhMode === 'fiqh'
                ? 'bg-[#081732] dark:bg-[#C9A227] text-[#F3DC94] dark:text-[#061126] border-[#C9A227]'
                : 'bg-white dark:bg-[#0A1935] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#1A3361]'
            }`}
          >
            Fiƙihu ({RAMADAN_FIQH_TOPICS.length})
          </button>
          <button
            type="button"
            onClick={() => setFiqhMode('mistakes')}
            className={`tap-press min-h-[44px] rounded-xl px-2 text-xs font-bold border inline-flex items-center justify-center gap-1 ${
              fiqhMode === 'mistakes'
                ? 'bg-[#081732] dark:bg-[#C9A227] text-[#F3DC94] dark:text-[#061126] border-[#C9A227]'
                : 'bg-white dark:bg-[#0A1935] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#1A3361]'
            }`}
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Gyara ({RAMADAN_COMMON_MISTAKES.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setFiqhMode('history')}
            className={`tap-press min-h-[44px] rounded-xl px-2 text-xs font-bold border inline-flex items-center justify-center gap-1 ${
              fiqhMode === 'history'
                ? 'bg-[#081732] dark:bg-[#C9A227] text-[#F3DC94] dark:text-[#061126] border-[#C9A227]'
                : 'bg-white dark:bg-[#0A1935] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#1A3361]'
            }`}
          >
            <History className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Tarihi ({RAMADAN_HISTORY_EVENTS.length})</span>
          </button>
        </div>

        {fiqhMode === 'fiqh' && (
          <div key="tab-fiqh" className="animate-fade-up space-y-3">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={fiqhSearch}
                  onChange={(e) => setFiqhSearch(e.target.value)}
                  placeholder="Bincika hukunci (misali: allura, niyya, haila, fidya)..."
                  className="min-h-[42px] w-full rounded-xl border border-slate-200 dark:border-[#1A3361] bg-white dark:bg-[#0A1935] pl-9 pr-9 text-xs text-[#081732] dark:text-white placeholder:text-slate-400 focus:border-[#081732] dark:focus:border-[#C9A227] focus:outline-none"
                />
                {fiqhSearch && (
                  <button
                    type="button"
                    aria-label="Share bincike"
                    onClick={() => setFiqhSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={toggleAllFiqh}
                className="tap-press min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-[#1A3361] bg-white dark:bg-[#0A1935] text-[11px] font-bold text-[#081732] dark:text-[#F3DC94] shrink-0"
              >
                {allFiqhExpanded ? 'Rufe' : 'Buɗe'}
              </button>
            </div>

            {filteredFiqhTopics.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                Ba a samu darasin da ya dace da “{fiqhSearch}” ba.
              </p>
            ) : (
              <div className="space-y-2.5">
                {filteredFiqhTopics.map((topic) => {
                  const open = Boolean(expandedFiqhIds[topic.id]);
                  return (
                    <article
                      key={topic.id}
                      className="rounded-2xl bg-white dark:bg-[#0A1935] border border-slate-200/90 dark:border-[#1A3361] overflow-hidden shadow-xs"
                    >
                      <button
                        type="button"
                        onClick={() => openFiqhTopic(topic.id)}
                        className="w-full p-4 flex items-center justify-between gap-3 text-left"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="h-8 w-8 rounded-xl bg-[#081732] dark:bg-[#153166] text-[#F3DC94] text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                            {topic.number}
                          </span>
                          <div className="min-w-0">
                            <h2 className="text-sm font-bold text-[#081732] dark:text-white leading-snug">
                              {topic.title}
                            </h2>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                              {topic.summary}
                            </p>
                          </div>
                        </div>
                        {open ? (
                          <ChevronUp className="h-4 w-4 text-[#9A7815] dark:text-[#E2C15A] shrink-0" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" />
                        )}
                      </button>
                      {open && (
                        <div className="animate-fade-up px-4 pb-4 pt-3 border-t border-slate-100 dark:border-[#182F5B] space-y-3">
                          <ul className="space-y-2.5">
                            {topic.points.map((pt, idx) => (
                              <li
                                key={idx}
                                className={`font-reading flex items-start gap-2.5 text-slate-700 dark:text-slate-200 ${
                                  largeText ? 'text-[15px]' : 'text-sm'
                                }`}
                              >
                                <span className="mt-0.5 text-xs font-bold text-[#9A7815] dark:text-[#E2C15A] tabular-nums shrink-0">
                                  {idx + 1}.
                                </span>
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                          {topic.daliliArabic && (
                            <div className="rounded-xl bg-[#F6F8FC] dark:bg-[#061126] p-3.5 border border-slate-200/75 dark:border-[#182F5B] space-y-1.5">
                              <div className="text-[11px] font-semibold text-[#9A7815] dark:text-[#E2C15A]">
                                Dalili · {topic.daliliSource}
                              </div>
                              <p
                                dir="rtl"
                                className="text-right text-base sm:text-lg leading-[2] text-[#081732] dark:text-[#F3DC94]"
                                style={{fontFamily: "'Amiri', 'Traditional Arabic', serif"}}
                              >
                                {topic.daliliArabic}
                              </p>
                              <p className="font-reading text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
                                {topic.daliliHausa}
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {fiqhMode === 'mistakes' && (
          <div key="tab-mistakes" className="animate-fade-up space-y-3">
            {RAMADAN_COMMON_MISTAKES.map((item, idx) => (
              <article
                key={item.id}
                className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-2.5 shadow-xs"
              >
                <div className="text-[11px] font-bold text-[#9A7815] dark:text-[#E2C15A] tabular-nums">
                  Kuskure na {idx + 1}
                </div>
                <p
                  className={`font-reading font-semibold text-slate-800 dark:text-white ${
                    largeText ? 'text-[15px]' : 'text-sm'
                  }`}
                >
                  ✕ {item.mistake}
                </p>
                <div className="rounded-xl bg-[#F6F8FC] dark:bg-[#061126] p-3 border border-[#C9A227]/35 space-y-1">
                  <div className="text-[11px] font-bold text-[#081732] dark:text-[#F3DC94]">
                    ✓ Gyara (Sunnah)
                  </div>
                  <p
                    className={`font-reading text-slate-700 dark:text-slate-200 leading-relaxed ${
                      largeText ? 'text-[15px]' : 'text-xs sm:text-sm'
                    }`}
                  >
                    {item.correction}
                  </p>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Madogara: {item.reference}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {fiqhMode === 'history' && (
          <div key="tab-history" className="animate-fade-up relative space-y-3 pl-5 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[#C9A227]/35">
            {RAMADAN_HISTORY_EVENTS.map((ev) => (
              <article
                key={ev.id}
                className="relative rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-2 shadow-xs"
              >
                <span
                  className="absolute -left-[22px] top-5 h-3 w-3 rounded-full bg-[#C9A227] ring-4 ring-[#F6F8FC] dark:ring-[#061126]"
                  aria-hidden="true"
                />
                <div className="text-xs font-semibold text-[#9A7815] dark:text-[#E2C15A]">
                  {ev.dateLabel}
                </div>
                <h2 className="font-display text-base sm:text-lg font-bold text-[#081732] dark:text-white">
                  {ev.title}
                </h2>
                <p
                  className={`font-reading text-slate-700 dark:text-slate-200 leading-relaxed ${
                    largeText ? 'text-[15px]' : 'text-sm'
                  }`}
                >
                  {ev.summary}
                </p>
                <p className="pt-2 border-t border-slate-100 dark:border-[#182F5B] text-xs font-medium text-[#081732] dark:text-[#F3DC94]">
                  Darasi: {ev.lesson}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ========================================================================
  // SUB-PAGE 4: ADDU'O'IN RAMADAN (WITH 5 OFFLINE KHUSHU'I AUDIO DUAS!)
  // ========================================================================
  if (activeSubPage === 'duas') {
    return (
      <div key="ramadan-duas" className={`${subPageAnim} space-y-4`}>
        <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-[#C9A227]/35 shadow-sm">
          <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
            Addu’o’in Ramadan
          </h1>
        </section>

        {/* 5 Offline Audio Duas Player */}
        <OfflineDuasPlayer largeText={largeText} />

        <div className="pt-1 space-y-3">
          <h2 className="text-sm font-bold text-[#081732] dark:text-white px-1">
            Addu’o’in Rubutu ({RAMADAN_DUAS.length})
          </h2>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={duasSearch}
              onChange={(e) => setDuasSearch(e.target.value)}
              placeholder="Bincika addu’a (misali: buɗa-baki, sahur, qunut, wata)..."
              className="min-h-[42px] w-full rounded-xl border border-slate-200 dark:border-[#1A3361] bg-white dark:bg-[#0A1935] pl-9 pr-9 text-xs text-[#081732] dark:text-white placeholder:text-slate-400 focus:border-[#081732] dark:focus:border-[#C9A227] focus:outline-none"
            />
            {duasSearch && (
              <button
                type="button"
                aria-label="Share bincike"
                onClick={() => setDuasSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {filteredDuas.length === 0 ? (
            <p className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
              Ba a samu addu’ar da ta dace da “{duasSearch}” ba.
            </p>
          ) : (
            <div className="space-y-3">
              {filteredDuas.map((dua, idx) => (
                <article
                  key={dua.id}
                  className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-2.5 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-[#9A7815] dark:text-[#E2C15A] tabular-nums">
                        Addu’a ta {idx + 1} · {dua.occasion}
                      </div>
                      <h3 className="mt-0.5 text-sm sm:text-base font-bold text-[#081732] dark:text-white">
                        {dua.title}
                      </h3>
                    </div>
                    <ShareButton
                      variant="light"
                      title={dua.title}
                      text={`${dua.title}\n\n${dua.arabic}\n\n${dua.hausa}\n\n— ${dua.source}\n\n(Daga Manhajar Ɗalibin Sunnah)`}
                    />
                  </div>
                  <p
                    dir="rtl"
                    className={`rounded-xl bg-[#F6F8FC] dark:bg-[#061126] p-4 text-right leading-[2.1] text-[#081732] dark:text-[#F3DC94] border border-slate-200/70 dark:border-[#182F5B] ${
                      largeText ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
                    }`}
                    style={{fontFamily: "'Amiri', 'Traditional Arabic', serif"}}
                  >
                    {dua.arabic}
                  </p>
                  <p
                    className={`font-reading font-medium text-slate-800 dark:text-slate-100 leading-relaxed ${
                      largeText ? 'text-base' : 'text-sm'
                    }`}
                  >
                    {dua.hausa}
                  </p>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Madogara: {dua.source}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ========================================================================
  // SUB-PAGE 5: GOMA NA ƘARSHE & LAILATUL QADR
  // ========================================================================
  if (activeSubPage === 'last-ten') {
    const oddPct = Math.round((oddDoneCount / ODD_NIGHTS.length) * 100);
    return (
      <div key="ramadan-last-ten" className={`${subPageAnim} space-y-4`}>
        <section className="rounded-2xl bg-gradient-to-br from-[#081732] via-[#0B1F42] to-[#0F2A56] p-5 text-white border border-[#C9A227]/45 space-y-3 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#F3DC94]">
              Goma na Ƙarshe · Lailatul Qadr
            </span>
            <span className="text-xs font-bold text-[#F3DC94] tabular-nums">
              {oddDoneCount}/5 ({oddPct}%)
            </span>
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
            Daren da Ya Fi Watanni Dubu Alheri
          </h1>
          <p className="text-xs text-slate-200 leading-relaxed">
            Watanni 1,000 = fiye da <strong className="text-[#F3DC94]">shekaru 83 da watanni 4</strong>! Dukkan ibada cikin wannan dare tana da lada mafi girma.
          </p>
          <div className="rounded-xl bg-black/25 border border-[#C9A227]/30 p-3.5 space-y-1.5">
            <p
              dir="rtl"
              className="text-right text-xl sm:text-2xl leading-[2] text-[#FBE8A6]"
              style={{fontFamily: "'Amiri', 'Traditional Arabic', serif"}}
            >
              اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي
            </p>
            <p className="font-reading text-xs sm:text-sm text-slate-100">
              “Ya Allah! Lallai Kai Mai afuwa ne, Kuma Kana son afuwa, don haka Ka yi min afuwa.” — Tirmizi (3513)
            </p>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[#C9A227] transition-all duration-300"
              style={{width: `${oddPct}%`}}
            />
          </div>
        </section>

        <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-3 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[#081732] dark:text-white">
              Dararen Mara (Yi Alama ga Wanda Ka Raya)
            </h2>
            <span className="text-xs font-bold text-[#9A7815] dark:text-[#E2C15A] tabular-nums">
              {oddDoneCount}/5
            </span>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {ODD_NIGHTS.map((night) => {
              const done = Boolean(lastTen[night]);
              return (
                <button
                  key={night}
                  type="button"
                  onClick={() =>
                    setLastTen((prev) => ({...prev, [night]: !prev[night]}))
                  }
                  className={`tap-press min-h-[64px] rounded-xl border flex flex-col items-center justify-center gap-1 transition-colors ${
                    done
                      ? 'bg-[#081732] dark:bg-[#C9A227] text-[#F3DC94] dark:text-[#061126] border-[#C9A227]'
                      : 'bg-[#F6F8FC] dark:bg-[#061126] text-[#081732] dark:text-slate-200 border-slate-200 dark:border-[#1A3361]'
                  }`}
                >
                  <span className="text-sm font-bold tabular-nums">{night}</span>
                  <span className="text-[10px] font-medium">
                    {done ? 'An raya ✓' : 'Daren'}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-3 shadow-xs">
          <h2 className="text-sm font-bold text-[#081732] dark:text-white">
            Tsarin Raya Daren Goma na Ƙarshe (Awa-bayan-Awa)
          </h2>
          <div className="divide-y divide-slate-100 dark:divide-[#182F5B]">
            {LAST_TEN_SCHEDULE.map((row) => (
              <div key={row.time} className="py-2.5 flex items-start gap-3">
                <span className="mt-0.5 text-[11px] font-bold text-[#9A7815] dark:text-[#E2C15A] w-28 shrink-0">
                  {row.time}
                </span>
                <p
                  className={`font-reading text-slate-700 dark:text-slate-200 ${
                    largeText ? 'text-[15px]' : 'text-sm'
                  }`}
                >
                  {row.deed}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-3 shadow-xs">
          <h2 className="text-sm font-bold text-[#081732] dark:text-white">
            Alamomin Lailatul Qadr (Ingantattu)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {LAILATUL_QADR_SIGNS.map((sign) => (
              <div
                key={sign.id}
                className="rounded-xl bg-[#F6F8FC] dark:bg-[#061126] p-3.5 border border-slate-200/75 dark:border-[#182F5B] space-y-1.5"
              >
                <div className="text-[10px] font-bold uppercase tracking-wide text-[#9A7815] dark:text-[#E2C15A]">
                  {sign.phase}
                </div>
                <div className="text-xs font-bold text-[#081732] dark:text-white">
                  {sign.title}
                </div>
                <p
                  className={`font-reading text-slate-600 dark:text-slate-300 leading-relaxed ${
                    largeText ? 'text-sm' : 'text-xs'
                  }`}
                >
                  {sign.detail}
                </p>
                <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                  {sign.source}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-3 shadow-xs">
          <h2 className="text-sm font-bold text-[#081732] dark:text-white">
            Addu’o’i na Musamman a Goma na Ƙarshe ({LAST_TEN_DUAS.length})
          </h2>
          <div className="space-y-2.5">
            {LAST_TEN_DUAS.map((dua) => (
              <div
                key={dua.id}
                className="rounded-xl bg-[#F6F8FC] dark:bg-[#061126] p-3.5 border border-slate-200/75 dark:border-[#182F5B] space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold text-[#081732] dark:text-white">
                      {dua.title}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">
                      {dua.occasion}
                    </div>
                  </div>
                  <ShareButton
                    variant="light"
                    title={dua.title}
                    text={`${dua.title}\n\n${dua.arabic}\n\n${dua.hausa}\n— ${dua.source}\n\nDaga Manhajar Ɗalibin Sunnah`}
                  />
                </div>
                <p
                  dir="rtl"
                  className="text-right text-lg leading-[2] text-[#081732] dark:text-[#F3DC94]"
                  style={{fontFamily: "'Amiri', 'Traditional Arabic', serif"}}
                >
                  {dua.arabic}
                </p>
                <p
                  className={`font-reading text-slate-700 dark:text-slate-200 ${
                    largeText ? 'text-sm' : 'text-xs'
                  }`}
                >
                  {dua.hausa}
                </p>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">
                  {dua.source}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-3 shadow-xs">
          <h2 className="text-sm font-bold text-[#081732] dark:text-white">
            Sunnah da Gyaran Kura-kurai
          </h2>
          <div className="space-y-2.5">
            {LAST_TEN_MISCONCEPTIONS.map((m) => (
              <div
                key={m.id}
                className="rounded-xl bg-[#F6F8FC] dark:bg-[#061126] p-3.5 border border-slate-200/75 dark:border-[#182F5B] space-y-1.5"
              >
                <div className="text-xs font-semibold text-slate-800 dark:text-white">
                  ✕ {m.myth}
                </div>
                <p
                  className={`font-reading text-slate-600 dark:text-slate-300 leading-relaxed ${
                    largeText ? 'text-sm' : 'text-xs'
                  }`}
                >
                  <strong className="text-[#9A7815] dark:text-[#E2C15A]">✓ Sunnah: </strong>
                  {m.correction}
                </p>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">
                  {m.source}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-3 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-[#081732] dark:text-white">
                Shirin Shiga I’itikafi
              </h2>
            </div>
            <span className="text-xs font-bold text-[#9A7815] dark:text-[#E2C15A] tabular-nums shrink-0">
              {itikafDoneCount}/{ITIKAF_CHECKLIST.length}
            </span>
          </div>
          <div className="space-y-2">
            {ITIKAF_CHECKLIST.map((item) => {
              const checked = Boolean(itikafMap[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setItikafMap((prev) => ({...prev, [item.id]: !prev[item.id]}))
                  }
                  className={`tap-press w-full rounded-xl p-3 border flex items-start justify-between gap-3 text-left transition-colors ${
                    checked
                      ? 'bg-[#081732] dark:bg-[#153166] border-[#C9A227] text-white'
                      : 'bg-[#F6F8FC] dark:bg-[#061126] border-slate-200 dark:border-[#1A3361] text-[#081732] dark:text-slate-200'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold leading-snug">{item.label}</div>
                    <div
                      className={`mt-0.5 text-[11px] leading-snug ${
                        checked ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {item.note}
                    </div>
                  </div>
                  {checked ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#C9A227] shrink-0" />
                  ) : (
                    <span className="mt-0.5 h-4 w-4 rounded-full border border-slate-300 dark:border-slate-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // ========================================================================
  // SUB-PAGE 6: AZUMIN 6 NA SHAWWAL (SITTUSH SHAWWAL)
  // ========================================================================
  if (activeSubPage === 'shawwal') {
    const pct = Math.round((shawwalDoneCount / 6) * 100);
    return (
      <div key="ramadan-shawwal" className={`${subPageAnim} space-y-4`}>
        <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-[#C9A227]/35 space-y-3 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-xs font-semibold text-[#F3DC94]">
                Sittush Shawwal · Sunnah Mai Girma
              </span>
              <h1 className="mt-0.5 font-display text-xl sm:text-2xl font-bold text-white">
                Azumi 6 na Watan Shawwal
              </h1>
            </div>
            <span className="text-lg font-bold text-[#F3DC94] tabular-nums shrink-0">
              {shawwalDoneCount}/6
            </span>
          </div>
          <p
            dir="rtl"
            className="text-right text-lg sm:text-xl leading-[2] text-[#FBE8A6]"
            style={{fontFamily: "'Amiri', 'Traditional Arabic', serif"}}
          >
            مَنْ صَامَ رَمَضَانَ ثُمَّ أَتْبَعَهُ سِتًّا مِنْ شَوَّالٍ، كَانَ كَصِيَامِ الدَّهْرِ
          </p>
          <p className="font-reading text-xs sm:text-sm text-slate-200 leading-relaxed">
            “Wanda ya yi azumin Ramadan sannan ya biyo shi da kwana shida na Shawwal, kamar ya yi azumin dukkan shekara ne.” — Sahih Muslim (1164)
          </p>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[#C9A227] transition-all duration-300"
              style={{width: `${pct}%`}}
            />
          </div>
        </section>

        {/* Interactive 6-Day Tracker */}
        <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-3 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[#081732] dark:text-white">
              Alamar Azumi 6 na Shawwal ({activeYear} AH)
            </h2>
            <span className="text-xs font-bold text-[#9A7815] dark:text-[#E2C15A] tabular-nums">
              {shawwalDoneCount}/6 ({pct}%)
            </span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {shawwal.map((done, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() =>
                  setShawwal((prev) => prev.map((v, i) => (i === idx ? !v : v)))
                }
                className={`tap-press min-h-[60px] rounded-xl border flex flex-col items-center justify-center gap-0.5 text-xs font-bold transition-colors ${
                  done
                    ? 'bg-[#081732] dark:bg-[#C9A227] text-[#F3DC94] dark:text-[#061126] border-[#C9A227]'
                    : 'bg-[#F6F8FC] dark:bg-[#061126] text-[#081732] dark:text-slate-200 border-slate-200 dark:border-[#1A3361]'
                }`}
              >
                <span className="tabular-nums">Azumi {idx + 1}</span>
                <span className="text-[10px] font-medium">
                  {done ? 'An yi ✓' : 'Danna'}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Detailed Knowledge Guide */}
        <section className="space-y-2.5">
          <h2 className="text-sm font-bold text-[#081732] dark:text-white px-1">
            Hukunce-hukunce da Falalar Sittush Shawwal
          </h2>
          {SHAWWAL_GUIDE_POINTS.map((pt, idx) => (
            <article
              key={pt.id}
              className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-1.5 shadow-xs"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#081732] dark:bg-[#153166] text-[11px] font-bold text-[#F3DC94] tabular-nums">
                  {idx + 1}
                </span>
                <h3 className="text-sm font-bold text-[#081732] dark:text-white">
                  {pt.title}
                </h3>
              </div>
              <p
                className={`font-reading text-slate-700 dark:text-slate-200 leading-relaxed pl-8 ${
                  largeText ? 'text-[15px]' : 'text-sm'
                }`}
              >
                {pt.body}
              </p>
              {pt.source && (
                <div className="pl-8 text-[11px] font-medium text-[#9A7815] dark:text-[#E2C15A]">
                  Madogara: {pt.source}
                </div>
              )}
            </article>
          ))}
        </section>
      </div>
    );
  }

  // ========================================================================
  // SUB-PAGE 7: MASU UZURI DA RAMUWA (MATAFIYI, MARA LAFIYA, HAILA, FIDYA)
  // ========================================================================
  if (activeSubPage === 'excuses') {
    return (
      <div key="ramadan-excuses" className={`${subPageAnim} space-y-4`}>
        <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-[#C9A227]/35 shadow-sm">
          <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
            Masu Uzuri, Ramuwa (Qada) &amp; Fidya
          </h1>
        </section>

        {/* Interactive Qada Counter */}
        <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-3 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[#081732] dark:text-white">
              Ƙididdigar Azumin Rama (Qada)
            </h2>
            <span className="text-xs font-bold text-[#9A7815] dark:text-[#E2C15A] tabular-nums">
              Saura {remainingQada}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#F6F8FC] dark:bg-[#061126] p-3 border border-slate-200/80 dark:border-[#182F5B] flex items-center justify-between gap-2">
              <div>
                <div className="text-xs font-bold text-[#081732] dark:text-white">
                  Jimillar da Ake Bi
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Kwanakin da suka wuce
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Rage wanda ake bi"
                  onClick={() =>
                    setQada((s) => ({
                      ...s,
                      owed: Math.max(0, s.owed - 1),
                      completed: Math.min(s.completed, Math.max(0, s.owed - 1)),
                    }))
                  }
                  className="tap-press h-10 w-10 rounded-lg border border-slate-200 dark:border-[#1F3A6D] bg-white dark:bg-[#0B1D3D] inline-flex items-center justify-center text-[#081732] dark:text-white"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[28px] text-center text-base font-bold text-[#081732] dark:text-white tabular-nums">
                  {qada.owed}
                </span>
                <button
                  type="button"
                  aria-label="Ƙara wanda ake bi"
                  onClick={() =>
                    setQada((s) => ({...s, owed: Math.min(365, s.owed + 1)}))
                  }
                  className="tap-press h-10 w-10 rounded-lg bg-[#081732] dark:bg-[#C9A227] inline-flex items-center justify-center text-[#F3DC94] dark:text-[#061126]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="rounded-xl bg-[#F6F8FC] dark:bg-[#061126] p-3 border border-slate-200/80 dark:border-[#182F5B] flex items-center justify-between gap-2">
              <div>
                <div className="text-xs font-bold text-[#081732] dark:text-white">
                  Waɗanda Aka Rama
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Kwanakin da aka kammala
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Rage wanda aka rama"
                  onClick={() =>
                    setQada((s) => ({
                      ...s,
                      completed: Math.max(0, s.completed - 1),
                    }))
                  }
                  className="tap-press h-10 w-10 rounded-lg border border-slate-200 dark:border-[#1F3A6D] bg-white dark:bg-[#0B1D3D] inline-flex items-center justify-center text-[#081732] dark:text-white"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[28px] text-center text-base font-bold text-[#9A7815] dark:text-[#F3DC94] tabular-nums">
                  {qada.completed}
                </span>
                <button
                  type="button"
                  aria-label="Ƙara wanda aka rama"
                  onClick={() =>
                    setQada((s) => ({
                      ...s,
                      completed: Math.min(s.owed, s.completed + 1),
                    }))
                  }
                  className="tap-press h-10 w-10 rounded-lg bg-[#C9A227] inline-flex items-center justify-center text-[#061126]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          <input
            type="text"
            value={qada.note}
            onChange={(e) => setQada((s) => ({...s, note: e.target.value}))}
            placeholder="Bayani (misali: rashin lafiya, tafiya Kano, haila...)"
            className="min-h-[42px] w-full rounded-xl border border-slate-200 dark:border-[#1A3361] bg-[#F6F8FC] dark:bg-[#061126] px-3.5 text-xs text-[#081732] dark:text-white placeholder:text-slate-400 focus:border-[#081732] dark:focus:border-[#C9A227] focus:outline-none"
          />
        </section>

        {/* Detailed Fiqh Categories */}
        <section className="space-y-3">
          {FASTING_EXCUSE_CATEGORIES.map((cat) => (
            <article
              key={cat.id}
              className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-2.5 shadow-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-sm sm:text-base font-bold text-[#081732] dark:text-white leading-snug">
                  {cat.title}
                </h2>
                <span className="shrink-0 rounded-lg bg-[#F6F8FC] dark:bg-[#061126] border border-[#C9A227]/40 px-2.5 py-1 text-[10px] font-bold text-[#9A7815] dark:text-[#F3DC94] whitespace-nowrap">
                  {cat.ruling}
                </span>
              </div>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                {cat.summary}
              </p>
              <ul className="space-y-2 pt-2 border-t border-slate-100 dark:border-[#182F5B]">
                {cat.details.map((d, i) => (
                  <li
                    key={i}
                    className={`font-reading flex items-start gap-2 text-slate-700 dark:text-slate-200 ${
                      largeText ? 'text-[15px]' : 'text-xs sm:text-sm'
                    }`}
                  >
                    <span className="mt-0.5 text-xs font-bold text-[#9A7815] dark:text-[#E2C15A] shrink-0">
                      •
                    </span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Madogara: {cat.source}
              </div>
            </article>
          ))}
        </section>
      </div>
    );
  }

  // ========================================================================
  // SUB-PAGE 8: ZAKATUL FITR
  // ========================================================================
  if (activeSubPage === 'fitr') {
    return (
      <div key="ramadan-fitr" className={`${subPageAnim} space-y-4`}>
        <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-[#C9A227]/35 shadow-sm">
          <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
            Zakatul Fitr
          </h1>
        </section>
        <ZakatFitrCard />
      </div>
    );
  }

  // ========================================================================
  // LANDING SANCTUARY: HERO + UNIFORM 2x4 (DESKTOP 4x2) GRID + STATUS PREVIEW
  // ========================================================================
  const featuredCardDay = status.isRamadan ? status.ramadanDay : 1;
  const featuredCard =
    RAMADAN_STATUS_CARDS_30.find((c) => c.day === featuredCardDay) ??
    RAMADAN_STATUS_CARDS_30[0];

  const gridItems: {
    id: RamadanSubPage;
    title: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'status',
      title: 'Katunan Status',
      icon: <ImageDown className="h-5 w-5" />,
    },
    {
      id: 'khatam',
      title: 'Sauke Alƙur’ani',
      icon: <Layers className="h-5 w-5" />,
    },
    {
      id: 'fiqh',
      title: 'Fiƙihun Azumi',
      icon: <BookOpenText className="h-5 w-5" />,
    },
    {
      id: 'duas',
      title: 'Addu’o’in Ramadan',
      icon: <HeartHandshake className="h-5 w-5" />,
    },
    {
      id: 'last-ten',
      title: 'Goma na Ƙarshe',
      icon: <Sparkles className="h-5 w-5" />,
    },
    {
      id: 'shawwal',
      title: 'Azumin 6 na Shawwal',
      icon: <CalendarHeart className="h-5 w-5" />,
    },
    {
      id: 'excuses',
      title: 'Masu Uzuri & Ramuwa',
      icon: <ShieldAlert className="h-5 w-5" />,
    },
    {
      id: 'fitr',
      title: 'Zakatul Fitr',
      icon: <Calculator className="h-5 w-5" />,
    },
  ];

  return (
    <div key="ramadan-home" className={`${subPageAnim} space-y-4`}>
      {/* Clean Minimal Hero: Sahur & Buɗa-baki Only */}
      <section className="relative overflow-hidden rounded-3xl bg-[#081732] text-white border border-[#C9A227]/45 shadow-md">
        <img
          src={RAMADAN_HERO_IMAGE}
          alt="Masallaci cikin daren Ramadan"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#051024]/95 via-[#071630]/75 to-[#061126]/60"
          aria-hidden="true"
        />

        <div className="relative z-10 p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h1 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight truncate">
              Ramadan Hub
            </h1>

            <button
              type="button"
              onClick={onOpenLocationModal}
              className="tap-press min-h-[40px] inline-flex items-center gap-1.5 rounded-xl bg-black/35 backdrop-blur-sm border border-white/20 px-3 text-[11px] font-medium text-white shrink-0"
            >
              <MapPin className="h-3.5 w-3.5 text-[#F3DC94]" />
              <span className="max-w-[130px] sm:max-w-[180px] truncate">
                {location.label}
              </span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-black/35 backdrop-blur-sm px-3.5 py-3 border border-white/15">
              <div className="text-[11px] font-medium text-[#F3DC94] flex items-center gap-1.5">
                <Moon className="h-3.5 w-3.5" />
                <span>Sahur</span>
              </div>
              <div className="mt-1 text-lg sm:text-xl font-bold text-white tabular-nums">
                {times.fajrFormatted}
              </div>
            </div>

            <div className="rounded-xl bg-black/35 backdrop-blur-sm px-3.5 py-3 border border-white/15">
              <div className="text-[11px] font-medium text-[#F3DC94] flex items-center gap-1.5">
                <Sun className="h-3.5 w-3.5" />
                <span>Buɗa-baki</span>
              </div>
              <div className="mt-1 text-lg sm:text-xl font-bold text-white tabular-nums">
                {times.iftarFormatted}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Uniform 2x4 (Desktop 4x2) Feature Grid — Clean Icon + Title Only */}
      <section aria-label="Ramadan Hub" className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
        {gridItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectSubPage(item.id)}
            className="soft-card tap-press group rounded-2xl p-3.5 sm:p-4 text-left flex flex-col justify-between gap-3 min-h-[104px] border shadow-xs transition-colors bg-white dark:bg-[#0A1935] text-[#081732] dark:text-white border-slate-200/85 dark:border-[#1A3361] hover:border-[#C9A227]"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 bg-[#081732] dark:bg-[#153166] text-[#F3DC94]">
                {item.icon}
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 text-slate-400 group-hover:text-[#9A7815] dark:group-hover:text-[#E2C15A]" />
            </div>

            <h3 className="text-sm font-bold leading-snug text-[#081732] dark:text-white">
              {item.title}
            </h3>
          </button>
        ))}
      </section>

      {/* Featured Daily WhatsApp Status Card Preview */}
      <button
        type="button"
        onClick={() => {
          setStatusDay(featuredCard.day);
          onSelectSubPage('status');
        }}
        className="soft-card tap-press w-full text-left rounded-2xl bg-gradient-to-br from-[#081732] via-[#0B1F42] to-[#0E244D] p-5 text-white border border-[#C9A227]/40 hover:border-[#F3DC94] shadow-sm space-y-3"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="text-xs font-semibold text-[#F3DC94]">
            Katin Status na Ranar · Kwana na {featuredCard.day}
          </div>
          <span className="text-xs font-semibold text-[#F3DC94] inline-flex items-center gap-1 shrink-0">
            <span>Duka 30</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
        <p
          dir="rtl"
          className="text-center text-lg sm:text-xl leading-[2] text-[#FBE8A6]"
          style={{fontFamily: "'Amiri', 'Traditional Arabic', serif"}}
        >
          {featuredCard.arabic}
        </p>
        <p className="font-reading text-center text-xs sm:text-sm text-slate-100 leading-relaxed">
          “{featuredCard.hausa}”
        </p>
        <div className="pt-2 border-t border-white/12 flex items-center justify-between text-[11px] text-slate-300">
          <span>{featuredCard.source}</span>
          <span className="font-semibold text-[#F3DC94]">Ɗalibin Sunnah</span>
        </div>
      </button>
    </div>
  );
};
