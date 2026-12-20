import React, {useEffect, useMemo, useState} from 'react';
import {AlertCircle, CalendarDays, Check} from 'lucide-react';
import {useAuth} from '../../context/AuthContext';
import {syncFastingToggleToCloud} from '../../utils/cloudSync';
import {getHijriParts} from '../../utils/prayerService';
import {
  HAUSA_GREGORIAN_MONTHS,
  HAUSA_WEEKDAYS,
  HIJRI_MONTHS_META,
} from '../../utils/hijriCalendar';

const FAST_LOG_KEY = 'dalibin_fast_log_v1';

interface SunnahFastType {
  id: string;
  title: string;
  timing: string;
  details: string;
  virtue?: string;
}

const SUNNAH_FAST_TYPES: SunnahFastType[] = [
  {
    id: 'mon-thu',
    title: 'Azumin Litinin da Alhamis',
    timing: 'Kowane mako',
    details: 'Ana yin sa a kowace ranar Litinin da Alhamis.',
    virtue:
      'Annabi (SAW) yana cewa: Ana ɗaga ayyukan bayi a ranar Litinin da Alhamis, don haka yana son a ɗaga aikinsa yana azumi.',
  },
  {
    id: 'ayyamul-beed',
    title: 'Ayyamul Beed (Ranakun 13, 14 da 15)',
    timing: 'Kowane watan Musulunci',
    details:
      'Kwanaki uku a tsakiyar kowane watan Musulunci (banda ranar 13 ga Zul-Hijjah).',
    virtue: 'Yin azumin kwanaki uku a kowane wata kamar yin azumin shekara baki ɗaya ne.',
  },
  {
    id: 'shawwal',
    title: 'Azumin Sitta Shawwal (Kwanaki 6)',
    timing: 'Watan Shawwal',
    details:
      'Kwanaki shida a cikin watan Shawwal bayan ranar Idin Ƙaramar Sallah (ba dole sai a jere ba).',
    virtue:
      'Wanda ya yi azumin Ramadan sannan ya bi shi da kwanaki shida na Shawwal, kamar ya yi azumin zamani ne.',
  },
  {
    id: 'arafa',
    title: 'Azumin Ranar Arafa',
    timing: '9 ga Zul-Hijjah',
    details: 'Ga wanda ba ya aikin Hajji a filin Arafa.',
    virtue:
      'Ana fatan Allah ya kankare zunuban shekarar da ta gabata da ta gaba.',
  },
  {
    id: 'ashura',
    title: 'Azumin Tasu’a da Ashura',
    timing: '9 da 10 ga Muharram',
    details:
      'Ana yin azumin ranar 10 ga Muharram tare da 9 ga Muharram (ko 11 ga wata) don saba wa Yahudawa.',
    virtue: 'Ana fatan Allah ya kankare zunuban shekarar da ta gabata.',
  },
  {
    id: 'zulhijjah-9',
    title: 'Kwanaki 9 na Farkon Zul-Hijjah',
    timing: '1 zuwa 9 ga Zul-Hijjah',
    details: 'Yawaita ayyukan alheri da azumi a kwanaki tara na farkon watan Zul-Hijjah.',
    virtue:
      'Babu wasu kwanaki da aikin alheri ya fi soyuwa a wurin Allah kamar waɗannan kwanaki goma.',
  },
  {
    id: 'shaaban',
    title: 'Azumin Watan Sha’aban',
    timing: 'Watan Sha’aban',
    details: 'Yawaita azumin Sunnah a cikin watan Sha’aban kafin shigowar Ramadan.',
    virtue: 'Annabi (SAW) ya kasance yana yawaita azumi a cikinsa.',
  },
  {
    id: 'dawud',
    title: 'Azumin Dawud (AS)',
    timing: 'Yau azumi, gobe shan ruwa',
    details: 'Mutum ya yi azumi yau, ya sha ruwa gobe a jere.',
    virtue: 'Shi ne mafi soyuwar azumin Sunnah a wurin Allah ga mai iko.',
  },
];

const FORBIDDEN_FAST_DAYS = [
  {date: '1 ga Shawwal', name: 'Ranar Idin Ƙaramar Sallah'},
  {date: '10 ga Zul-Hijjah', name: 'Ranar Idin Babbar Sallah'},
  {date: '11, 12 da 13 ga Zul-Hijjah', name: 'Ranakun Tashriƙ'},
];

interface UpcomingSunnahDay {
  isoKey: string;
  gregorianLabel: string;
  hijriLabel: string;
  reason: string;
  isToday: boolean;
}

function getIsoDateKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export const FastingRemindersTool: React.FC = () => {
  const {user, authReady} = useAuth();
  const [completedDates, setCompletedDates] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(FAST_LOG_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const onHydrated = () => {
      try {
        const raw = localStorage.getItem(FAST_LOG_KEY);
        setCompletedDates(raw ? (JSON.parse(raw) as string[]) : []);
      } catch {
        // Ignore storage error
      }
    };
    window.addEventListener('dalibin:fasting-hydrated', onHydrated);
    return () => window.removeEventListener('dalibin:fasting-hydrated', onHydrated);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(FAST_LOG_KEY, JSON.stringify(completedDates));
    } catch {
      // Ignore storage error
    }
  }, [completedDates]);

  const upcomingFasts = useMemo(() => {
    const today = new Date();
    const list: UpcomingSunnahDay[] = [];

    for (let offset = 0; offset < 30; offset++) {
      const d = new Date(today);
      d.setDate(today.getDate() + offset);
      const hp = getHijriParts(d);
      const dow = d.getDay();
      const reasons: string[] = [];

      // Skip forbidden days (Eid al-Fitr, Eid al-Adha, Tashriq) and Ramadan
      if (hp.month === 9) continue;
      if (hp.month === 10 && hp.day === 1) continue;
      if (hp.month === 12 && hp.day >= 10 && hp.day <= 13) continue;

      if (hp.month === 1 && hp.day === 9) reasons.push('Tasu’a');
      if (hp.month === 1 && hp.day === 10) reasons.push('Ashura');
      if (hp.month === 12 && hp.day === 9) reasons.push('Ranar Arafa');
      if (hp.month === 10 && hp.day >= 2 && hp.day <= 7) reasons.push('Sitta Shawwal');
      if (hp.day === 13 || hp.day === 14 || hp.day === 15) {
        reasons.push('Ayyamul Beed');
      }
      if (dow === 1) reasons.push('Litinin');
      if (dow === 4) reasons.push('Alhamis');

      if (reasons.length > 0) {
        const monthHausa = HIJRI_MONTHS_META[hp.month - 1]?.hausaName ?? hp.monthName;
        list.push({
          isoKey: getIsoDateKey(d),
          gregorianLabel: `${HAUSA_WEEKDAYS[dow]}, ${d.getDate()} ${HAUSA_GREGORIAN_MONTHS[d.getMonth()]}`,
          hijriLabel: `${hp.day} ga ${monthHausa}`,
          reason: reasons.join(' · '),
          isToday: offset === 0,
        });
      }
      if (list.length >= 6) break;
    }

    return list;
  }, []);

  const toggleFastDate = (isoKey: string) => {
    const isCurrentlyDone = completedDates.includes(isoKey);
    const nextDone = !isCurrentlyDone;
    setCompletedDates((prev) =>
      nextDone ? [...prev, isoKey] : prev.filter((k) => k !== isoKey),
    );
    if (authReady && user && user.emailVerified) {
      void syncFastingToggleToCloud(user.uid, isoKey, nextDone);
    }
  };

  return (
    <div className="animate-view-in space-y-4">
      {/* Header Banner */}
      <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-transparent dark:border-[#1B3566] shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Sunnah Fasting
            </h1>
            <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#F3DC94] tabular-nums">
              Nau’ika {SUNNAH_FAST_TYPES.length}
            </p>
          </div>
          <CalendarDays className="h-5 w-5 text-[#F3DC94] shrink-0" />
        </div>
      </section>

      {/* Clear Hausa Guide: All Types of Sunnah Fasting */}
      <section className="space-y-2.5">
        <h2 className="px-1 font-display text-base sm:text-lg font-bold text-[#081732] dark:text-[#F3DC94]">
          Nau’ikan Azumin Sunnah
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {SUNNAH_FAST_TYPES.map((item, idx) => (
            <article
              key={item.id}
              style={{animationDelay: `${Math.min(idx, 6) * 35}ms`}}
              className="animate-card-enter rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-2 shadow-xs"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#081732] dark:bg-[#153166] text-xs font-bold text-[#F3DC94] tabular-nums mt-0.5">
                  {idx + 1}
                </span>
                <div className="min-w-0 space-y-0.5">
                  <h3 className="font-reading text-sm sm:text-[15px] font-bold text-[#081732] dark:text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#9A7815] dark:text-[#E2C15A]">
                    {item.timing}
                  </p>
                </div>
              </div>
              <p className="font-reading text-sm text-[#0A1931] dark:text-slate-100">
                {item.details}
              </p>
              {item.virtue && (
                <p className="font-reading text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 pt-1 border-t border-slate-100 dark:border-[#162D57]">
                  {item.virtue}
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Forbidden Days Note */}
      <section className="rounded-2xl bg-rose-50/80 dark:bg-rose-950/25 p-4 sm:p-5 border border-rose-200/90 dark:border-rose-900/50 space-y-2.5">
        <div className="flex items-center gap-2 text-rose-800 dark:text-rose-300">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <h2 className="font-display text-sm sm:text-base font-bold">
            Ranakun da Aka Hana Azumi
          </h2>
        </div>
        <div className="space-y-1.5">
          {FORBIDDEN_FAST_DAYS.map((d) => (
            <div
              key={d.date}
              className="flex items-center justify-between gap-3 text-xs sm:text-sm"
            >
              <span className="font-reading font-semibold text-rose-900 dark:text-rose-200">
                {d.name}
              </span>
              <span className="text-xs font-medium text-rose-700 dark:text-rose-300 whitespace-nowrap shrink-0">
                {d.date}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Sunnah Days Tracker */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between gap-2 px-1">
          <h2 className="font-display text-base sm:text-lg font-bold text-[#081732] dark:text-[#F3DC94]">
            Ranakun da Ke Zuwa
          </h2>
          {completedDates.length > 0 && (
            <span className="text-xs font-semibold text-[#9A7815] dark:text-[#E2C15A] tabular-nums">
              An yi: {completedDates.length}
            </span>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {upcomingFasts.map((day) => {
            const done = completedDates.includes(day.isoKey);
            return (
              <button
                key={day.isoKey}
                type="button"
                onClick={() => toggleFastDate(day.isoKey)}
                className={`soft-card tap-press min-h-[60px] flex items-center justify-between gap-3 rounded-2xl p-3.5 border text-left shadow-xs ${
                  done
                    ? 'bg-[#081732] dark:bg-[#0F2652] border-[#C9A227] text-white'
                    : 'bg-white dark:bg-[#0A1935] border-slate-200/90 dark:border-[#1A3361] hover:border-[#C9A227]'
                }`}
              >
                <div className="min-w-0 space-y-0.5">
                  <div
                    className={`text-xs font-bold truncate ${
                      done ? 'text-white' : 'text-[#081732] dark:text-white'
                    }`}
                  >
                    {day.reason}
                    {day.isToday ? ' · Yau' : ''}
                  </div>
                  <div
                    className={`text-[11px] font-medium truncate ${
                      done ? 'text-[#F3DC94]' : 'text-[#9A7815] dark:text-[#E2C15A]'
                    }`}
                  >
                    {day.hijriLabel} · {day.gregorianLabel}
                  </div>
                </div>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-colors duration-200 ${
                    done
                      ? 'animate-pop bg-[#C9A227] border-[#C9A227] text-[#061126]'
                      : 'border-slate-200 dark:border-[#1F3A6D] text-slate-300'
                  }`}
                >
                  <Check className="h-4 w-4" />
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
