import React, {useMemo, useState} from 'react';
import {CalendarDays, ChevronDown, ChevronLeft, ChevronRight, ChevronUp} from 'lucide-react';
import {getHijriParts} from '../utils/prayerService';
import {
  formatHausaGregorianFull,
  getHijriYearMonths,
  HAUSA_GREGORIAN_SHORT,
  HAUSA_WEEKDAYS_SHORT,
  type HijriCalendarDay,
} from '../utils/hijriCalendar';

export const HijriCalendarView: React.FC = () => {
  const todayHijri = useMemo(() => getHijriParts(new Date()), []);
  const [selectedYear, setSelectedYear] = useState<number>(todayHijri.year);
  const [selectedMonth, setSelectedMonth] = useState<number>(todayHijri.month);
  const [pickedDayKey, setPickedDayKey] = useState<string | null>(null);
  const [showMonthsGuide, setShowMonthsGuide] = useState(false);
  const [monthAnim, setMonthAnim] = useState<'animate-view-in' | 'animate-view-back'>('animate-view-in');

  const yearMonths = useMemo(
    () => getHijriYearMonths(selectedYear),
    [selectedYear],
  );

  const activeMonth = useMemo(
    () => yearMonths.find((m) => m.meta.number === selectedMonth) ?? yearMonths[0],
    [yearMonths, selectedMonth],
  );

  const selectedDay: HijriCalendarDay | null = useMemo(() => {
    if (!activeMonth || activeMonth.days.length === 0) return null;
    if (pickedDayKey) {
      const found = activeMonth.days.find((d) => d.isoKey === pickedDayKey);
      if (found) return found;
    }
    const todayInMonth = activeMonth.days.find((d) => d.isToday);
    return todayInMonth ?? activeMonth.days[0];
  }, [activeMonth, pickedDayKey]);

  const leadingEmptySlots = activeMonth?.days[0]?.weekday ?? 0;

  const goPrevMonth = () => {
    setMonthAnim('animate-view-back');
    setPickedDayKey(null);
    if (selectedMonth > 1) {
      setSelectedMonth((m) => m - 1);
    } else {
      setSelectedYear((y) => y - 1);
      setSelectedMonth(12);
    }
  };

  const goNextMonth = () => {
    setMonthAnim('animate-view-in');
    setPickedDayKey(null);
    if (selectedMonth < 12) {
      setSelectedMonth((m) => m + 1);
    } else {
      setSelectedYear((y) => y + 1);
      setSelectedMonth(1);
    }
  };

  const jumpToToday = () => {
    const isGoingBack =
      todayHijri.year < selectedYear ||
      (todayHijri.year === selectedYear && todayHijri.month < selectedMonth);
    setMonthAnim(isGoingBack ? 'animate-view-back' : 'animate-view-in');
    setSelectedYear(todayHijri.year);
    setSelectedMonth(todayHijri.month);
    setPickedDayKey(null);
  };

  const isViewingTodayMonth =
    selectedYear === todayHijri.year && selectedMonth === todayHijri.month;

  return (
    <div className="animate-view-in max-w-2xl space-y-4">
      {/* Header Banner */}
      <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-transparent dark:border-[#1B3566] shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
              Islamic Calendar
            </h1>
            <p className="mt-1 text-xs sm:text-sm font-medium text-[#F3DC94] tabular-nums">
              {selectedYear} BH · {activeMonth?.meta.number}/12
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {!isViewingTodayMonth && (
              <button
                type="button"
                onClick={jumpToToday}
                className="tap-press min-h-[38px] px-3 rounded-xl bg-[#C9A227] text-xs font-semibold text-[#061126] hover:bg-[#E2C15A] whitespace-nowrap"
              >
                Today
              </button>
            )}
            <CalendarDays className="h-5 w-5 text-[#E2C15A]" />
          </div>
        </div>
      </section>

      {/* Active Month Calendar Grid */}
      {activeMonth && (
        <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-4 shadow-xs">
          {/* Month Switcher */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={goPrevMonth}
              aria-label="Previous month"
              className="tap-press min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-[#1F3A6D] text-[#081732] dark:text-white hover:border-[#C9A227]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="text-center min-w-0">
              <div className="flex items-center justify-center gap-2 flex-wrap">
                <h2 className="font-display text-lg sm:text-xl font-bold text-[#081732] dark:text-white truncate">
                  {activeMonth.meta.number}. {activeMonth.meta.hausaName}
                </h2>
                <span
                  dir="rtl"
                  className="text-base sm:text-lg font-medium text-[#9A7815] dark:text-[#F3DC94]"
                >
                  {activeMonth.meta.arabicName}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {activeMonth.gregorianSpan} · Kwanaki {activeMonth.days.length}
              </p>
            </div>

            <button
              type="button"
              onClick={goNextMonth}
              aria-label="Next month"
              className="tap-press min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-[#1F3A6D] text-[#081732] dark:text-white hover:border-[#C9A227]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {HAUSA_WEEKDAYS_SHORT.map((wd) => (
              <div
                key={wd}
                className="py-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400"
              >
                {wd}
              </div>
            ))}
          </div>

          {/* Day Cells */}
          <div
            key={`${selectedYear}-${selectedMonth}`}
            className={`${monthAnim} grid grid-cols-7 gap-1 sm:gap-1.5`}
          >
            {Array.from({length: leadingEmptySlots}).map((_, idx) => (
              <div key={`empty-${idx}`} aria-hidden="true" />
            ))}
            {activeMonth.days.map((day) => {
              const isSelected = selectedDay?.isoKey === day.isoKey;
              const isSunnah =
                day.event?.kind === 'sunnah' || day.event?.kind === 'ramadan';
              const isEidOrForbidden =
                day.event?.kind === 'eid' || day.event?.kind === 'forbidden';
              const gregLabel = `${day.gregorianDate.getDate()} ${HAUSA_GREGORIAN_SHORT[day.gregorianDate.getMonth()]}`;

              return (
                <button
                  key={day.isoKey}
                  type="button"
                  onClick={() => setPickedDayKey(day.isoKey)}
                  className={`tap-press relative flex flex-col items-center justify-center rounded-xl py-2 px-0.5 min-h-[52px] border text-center transition-colors ${
                    day.isToday
                      ? 'bg-[#C9A227] border-[#C9A227] text-[#061126] shadow-xs'
                      : isSelected
                        ? 'bg-[#081732] dark:bg-[#153166] border-[#C9A227] text-white'
                        : isEidOrForbidden
                          ? 'bg-rose-50 dark:bg-rose-950/35 border-rose-200 dark:border-rose-900/60 text-rose-900 dark:text-rose-200'
                          : isSunnah
                            ? 'bg-amber-50/70 dark:bg-[#102448] border-[#C9A227]/35 text-[#081732] dark:text-white'
                            : 'bg-[#F6F8FC] dark:bg-[#061126] border-slate-200/70 dark:border-[#162D57] text-[#081732] dark:text-slate-100 hover:border-[#C9A227]/60'
                  }`}
                >
                  <span className="text-sm font-bold leading-none tabular-nums">
                    {day.hijriDay}
                  </span>
                  <span
                    className={`mt-1 text-[9px] font-medium leading-none tabular-nums ${
                      day.isToday
                        ? 'text-[#061126]/80'
                        : isSelected
                          ? 'text-[#F3DC94]'
                          : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {gregLabel}
                  </span>
                  {day.event && !day.isToday && (
                    <span
                      className={`mt-1 h-1 w-1 rounded-full ${
                        isEidOrForbidden
                          ? 'bg-rose-500'
                          : isSelected
                            ? 'bg-[#F3DC94]'
                            : 'bg-[#C9A227]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Selected Day Detail */}
          {selectedDay && (
            <div
              key={selectedDay.isoKey}
              className="animate-fade-up rounded-xl bg-[#F6F8FC] dark:bg-[#061126] p-3.5 border border-slate-200/80 dark:border-[#183160] flex items-center justify-between gap-3"
            >
              <div className="min-w-0 space-y-0.5">
                <div className="font-reading text-sm font-bold text-[#081732] dark:text-white truncate">
                  {selectedDay.hijriDay} ga {activeMonth.meta.hausaName}{' '}
                  {selectedDay.hijriYear}
                  {selectedDay.isToday ? ' · Yau' : ''}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 truncate">
                  {formatHausaGregorianFull(selectedDay.gregorianDate)}
                </div>
                {selectedDay.event && (
                  <div
                    className={`pt-0.5 text-xs font-semibold ${
                      selectedDay.event.kind === 'eid' ||
                      selectedDay.event.kind === 'forbidden'
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-[#9A7815] dark:text-[#E2C15A]'
                    }`}
                  >
                    {selectedDay.event.label}
                  </div>
                )}
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#081732] dark:bg-[#153166] text-sm font-bold text-[#F3DC94] tabular-nums">
                {selectedDay.hijriDay}
              </span>
            </div>
          )}

          {/* Compact Color Legend */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#C9A227]" />
              Yau / Azumin Sunnah
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              Idi / An hana azumi
            </span>
          </div>
        </section>
      )}

      {/* Year Selector & All 12 Months List */}
      <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-3 shadow-xs">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-base sm:text-lg font-bold text-[#081732] dark:text-white">
            Watanni 12 na Shekara
          </h2>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setMonthAnim('animate-view-back');
                setPickedDayKey(null);
                setSelectedYear((y) => y - 1);
              }}
              aria-label="Previous year"
              className="tap-press min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-[#1F3A6D] text-[#081732] dark:text-white hover:border-[#C9A227]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="min-w-[54px] text-center text-xs font-bold text-[#081732] dark:text-[#F3DC94] tabular-nums">
              {selectedYear}
            </span>
            <button
              type="button"
              onClick={() => {
                setMonthAnim('animate-view-in');
                setPickedDayKey(null);
                setSelectedYear((y) => y + 1);
              }}
              aria-label="Next year"
              className="tap-press min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-[#1F3A6D] text-[#081732] dark:text-white hover:border-[#C9A227]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {yearMonths.map((m) => {
            const active = m.meta.number === selectedMonth;
            const hasToday =
              selectedYear === todayHijri.year && m.meta.number === todayHijri.month;
            return (
              <button
                key={m.meta.number}
                type="button"
                onClick={() => {
                  setMonthAnim(
                    m.meta.number < selectedMonth ? 'animate-view-back' : 'animate-view-in',
                  );
                  setPickedDayKey(null);
                  setSelectedMonth(m.meta.number);
                  window.scrollTo({top: 0, behavior: 'smooth'});
                }}
                className={`soft-card tap-press flex items-center justify-between gap-3 rounded-xl border p-3 text-left ${
                  active
                    ? 'bg-[#081732] dark:bg-[#153166] border-[#C9A227] text-white'
                    : 'bg-[#F6F8FC] dark:bg-[#061126] border-slate-200/80 dark:border-[#162D57] hover:border-[#C9A227]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold tabular-nums ${
                      active
                        ? 'bg-[#C9A227] text-[#061126]'
                        : 'bg-[#081732] dark:bg-[#112752] text-[#F3DC94]'
                    }`}
                  >
                    {m.meta.number}
                  </span>
                  <div className="min-w-0">
                    <div
                      className={`text-sm font-semibold leading-tight truncate ${
                        active ? 'text-white' : 'text-[#081732] dark:text-white'
                      }`}
                    >
                      {m.meta.hausaName}
                      {hasToday ? ' · Yau' : ''}
                    </div>
                    <div
                      className={`mt-0.5 text-[11px] tabular-nums truncate ${
                        active
                          ? 'text-slate-300'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {m.gregorianSpan} · {m.days.length} kwanaki
                    </div>
                  </div>
                </div>
                <span
                  dir="rtl"
                  className={`text-sm font-medium shrink-0 ${
                    active ? 'text-[#F3DC94]' : 'text-[#9A7815] dark:text-[#E2C15A]'
                  }`}
                >
                  {m.meta.arabicName}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Expandable Guide: Watanni Masu Alfarma & Muhimman Ranaku */}
      <section className="rounded-2xl bg-white dark:bg-[#0A1935] border border-slate-200/90 dark:border-[#1A3361] shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => setShowMonthsGuide((v) => !v)}
          className="tap-press w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left"
        >
          <span className="text-sm font-bold text-[#081732] dark:text-white">
            Watanni Masu Alfarma &amp; Muhimman Ranaku
          </span>
          {showMonthsGuide ? (
            <ChevronUp className="h-4 w-4 text-[#C9A227] shrink-0" />
          ) : (
            <ChevronDown className="h-4 w-4 text-[#C9A227] shrink-0" />
          )}
        </button>

        {showMonthsGuide && (
          <div className="animate-fade-up px-4 sm:px-5 pb-5 pt-2 border-t border-slate-100 dark:border-[#162D57] space-y-3.5 text-xs sm:text-sm leading-relaxed text-[#0A1931] dark:text-slate-200">
            <div className="space-y-1">
              <h3 className="font-bold text-[#9A7815] dark:text-[#E2C15A]">
                Watanni 4 Masu Alfarma (Ashhurul Hurum · Suratul Taubah: 36)
              </h3>
              <p className="text-slate-600 dark:text-slate-300">
                Allah ya zaɓi watanni huɗu masu girma inda zunubi ya fi nauyi kuma lada yake ƙaruwa: <strong>Zul-Qa’dah</strong> (11), <strong>Zul-Hijjah</strong> (12), <strong>Muharram</strong> (1), da <strong>Rajab</strong> (7).
              </p>
            </div>

            <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300">
              <li><strong>Muharram (10 - Ashura):</strong> Azumin Tasu’a da Ashura (9 da 10) yana kankare zunuban shekarar da ta wuce (Sahih Muslim).</li>
              <li><strong>Ramadan (9):</strong> Watan azumin farilla, saukar Alƙur’ani, da daren Lailatul Qadr.</li>
              <li><strong>Shawwal (10):</strong> 1 ga wata Sallar Idi ne (haramun ne azumi); sannan ana yin azumi 6 na Sunnah cikin watan.</li>
              <li><strong>Zul-Hijjah (1–10):</strong> Kwanaki 10 na farko sun fi dukkan kwanakin shekara falala. Azumin <strong>Ranar Arafah (9)</strong> yana kankare zunuban shekara biyu (ga wanda ba ya Hajji).</li>
              <li><strong>Ayyamul Bid (13, 14, 15):</strong> Ranaku uku masu hasken wata na kowane wata (banda ranar 13 ga Zul-Hijjah).</li>
            </ul>
          </div>
        )}
      </section>
    </div>
  );
};
