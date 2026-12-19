import {getHijriParts} from './prayerService';

export const HAUSA_WEEKDAYS = [
  'Lahadi',
  'Litinin',
  'Talata',
  'Laraba',
  'Alhamis',
  'Juma’a',
  'Asabar',
];

export const HAUSA_WEEKDAYS_SHORT = ['Lah', 'Lit', 'Tal', 'Lar', 'Alh', 'Jum', 'Asa'];

export const HAUSA_GREGORIAN_MONTHS = [
  'Janairu',
  'Fabrairu',
  'Maris',
  'Afrilu',
  'Mayu',
  'Yuni',
  'Yuli',
  'Agusta',
  'Satumba',
  'Oktoba',
  'Nuwamba',
  'Disamba',
];

export const HAUSA_GREGORIAN_SHORT = [
  'Jan',
  'Fab',
  'Mar',
  'Afr',
  'May',
  'Yun',
  'Yul',
  'Agu',
  'Sat',
  'Okt',
  'Nuw',
  'Dis',
];

export interface HijriMonthMeta {
  number: number;
  hausaName: string;
  arabicName: string;
}

export const HIJRI_MONTHS_META: HijriMonthMeta[] = [
  {number: 1, hausaName: 'Muharram', arabicName: 'مُحَرَّم'},
  {number: 2, hausaName: 'Safar', arabicName: 'صَفَر'},
  {number: 3, hausaName: 'Rabi’ul Awwal', arabicName: 'رَبِيعُ الْأَوَّل'},
  {number: 4, hausaName: 'Rabi’us Sani', arabicName: 'رَبِيعُ الثَّانِي'},
  {number: 5, hausaName: 'Jumadal Ula', arabicName: 'جُمَادَىٰ الْأُولَىٰ'},
  {number: 6, hausaName: 'Jumadas Sani', arabicName: 'جُمَادَىٰ الثَّانِيَة'},
  {number: 7, hausaName: 'Rajab', arabicName: 'رَجَب'},
  {number: 8, hausaName: 'Sha’aban', arabicName: 'شَعْبَان'},
  {number: 9, hausaName: 'Ramadan', arabicName: 'رَمَضَان'},
  {number: 10, hausaName: 'Shawwal', arabicName: 'شَوَّال'},
  {number: 11, hausaName: 'Zul-Ƙa’adah', arabicName: 'ذُو الْقَعْدَة'},
  {number: 12, hausaName: 'Zul-Hijjah', arabicName: 'ذُو الْحِجَّة'},
];

export type HijriDayKind = 'normal' | 'sunnah' | 'eid' | 'ramadan' | 'forbidden';

export interface HijriDayEvent {
  label: string;
  kind: HijriDayKind;
}

export function getIslamicDayEvent(
  month: number,
  day: number,
): HijriDayEvent | null {
  if (month === 1 && day === 1) {
    return {label: 'Sabuwar Shekarar Musulunci', kind: 'sunnah'};
  }
  if (month === 1 && day === 9) {
    return {label: 'Tasu’a (Azumin Sunnah)', kind: 'sunnah'};
  }
  if (month === 1 && day === 10) {
    return {label: 'Ashura (Azumin Sunnah)', kind: 'sunnah'};
  }
  if (month === 9 && day === 1) {
    return {label: 'Farkon Watan Ramadan', kind: 'ramadan'};
  }
  if (month === 9) {
    return {label: 'Azumin Ramadan', kind: 'ramadan'};
  }
  if (month === 10 && day === 1) {
    return {label: 'Idin Ƙaramar Sallah (An hana azumi)', kind: 'eid'};
  }
  if (month === 10 && day >= 2 && day <= 7) {
    return {label: 'Sitta Shawwal (Azumin Sunnah)', kind: 'sunnah'};
  }
  if (month === 12 && day >= 1 && day <= 8) {
    return {label: 'Kwanakin Zul-Hijjah (Sunnah)', kind: 'sunnah'};
  }
  if (month === 12 && day === 9) {
    return {label: 'Ranar Arafa (Azumin Sunnah)', kind: 'sunnah'};
  }
  if (month === 12 && day === 10) {
    return {label: 'Idin Babbar Sallah (An hana azumi)', kind: 'eid'};
  }
  if (month === 12 && (day === 11 || day === 12 || day === 13)) {
    return {label: 'Ranar Tashriƙ (An hana azumi)', kind: 'forbidden'};
  }
  if (day === 13 || day === 14 || day === 15) {
    return {label: 'Ayyamul Beed (Azumin Sunnah)', kind: 'sunnah'};
  }
  return null;
}

export interface HijriCalendarDay {
  hijriYear: number;
  hijriMonth: number;
  hijriDay: number;
  gregorianDate: Date;
  isoKey: string;
  weekday: number;
  isToday: boolean;
  event: HijriDayEvent | null;
}

export interface HijriCalendarMonth {
  meta: HijriMonthMeta;
  hijriYear: number;
  days: HijriCalendarDay[];
  gregorianSpan: string;
}

function makeNoonDate(year: number, monthIndex: number, day: number): Date {
  return new Date(year, monthIndex, day, 12, 0, 0, 0);
}

function getIsoKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function formatHausaHijriDate(date: Date): string {
  const hp = getHijriParts(date);
  const meta = HIJRI_MONTHS_META[hp.month - 1];
  const monthName = meta ? meta.hausaName : hp.monthName;
  return `${hp.day} ga ${monthName} ${hp.year}`;
}

export function formatHausaGregorianFull(date: Date): string {
  return `${HAUSA_WEEKDAYS[date.getDay()]}, ${date.getDate()} ga ${HAUSA_GREGORIAN_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

function findHijriYearStart(targetYear: number): Date {
  const now = new Date();
  const todayNoon = makeNoonDate(now.getFullYear(), now.getMonth(), now.getDate());
  const todayHp = getHijriParts(todayNoon);

  // Estimate approximate day offset from today to 1 Muharram targetYear
  const currentDayOfYearEst = (todayHp.month - 1) * 29.53 + todayHp.day;
  const approxOffsetDays = Math.round(
    (targetYear - todayHp.year) * 354.367 - currentDayOfYearEst,
  );

  const cursor = new Date(todayNoon);
  cursor.setDate(cursor.getDate() + approxOffsetDays);

  // Step coarsely until we're strictly at or before targetYear 1/1
  for (let i = 0; i < 40; i++) {
    const hp = getHijriParts(cursor);
    if (hp.year < targetYear) break;
    if (hp.year === targetYear && hp.month === 1 && hp.day === 1) {
      return cursor;
    }
    cursor.setDate(cursor.getDate() - 15);
  }

  // Walk forward day by day until exact 1 Muharram targetYear
  for (let i = 0; i < 450; i++) {
    const hp = getHijriParts(cursor);
    if (hp.year === targetYear && hp.month === 1 && hp.day === 1) {
      return cursor;
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return cursor;
}

export function getHijriYearMonths(targetYear: number): HijriCalendarMonth[] {
  const now = new Date();
  const todayKey = getIsoKey(now);

  const buckets: HijriCalendarDay[][] = Array.from({length: 12}, () => []);
  const startDate = findHijriYearStart(targetYear);
  const cursor = new Date(startDate);

  for (let i = 0; i < 360; i++) {
    const hp = getHijriParts(cursor);
    if (hp.year > targetYear) break;
    if (hp.year === targetYear && hp.month >= 1 && hp.month <= 12) {
      const dateCopy = new Date(cursor);
      const isoKey = getIsoKey(dateCopy);
      buckets[hp.month - 1].push({
        hijriYear: targetYear,
        hijriMonth: hp.month,
        hijriDay: hp.day,
        gregorianDate: dateCopy,
        isoKey,
        weekday: dateCopy.getDay(),
        isToday: isoKey === todayKey,
        event: getIslamicDayEvent(hp.month, hp.day),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return HIJRI_MONTHS_META.map((meta, idx) => {
    const days = buckets[idx];
    let gregorianSpan = '';
    if (days.length > 0) {
      const first = days[0].gregorianDate;
      const last = days[days.length - 1].gregorianDate;
      const m1 = HAUSA_GREGORIAN_SHORT[first.getMonth()];
      const m2 = HAUSA_GREGORIAN_SHORT[last.getMonth()];
      if (first.getFullYear() === last.getFullYear()) {
        gregorianSpan =
          first.getMonth() === last.getMonth()
            ? `${m1} ${first.getFullYear()}`
            : `${m1} – ${m2} ${first.getFullYear()}`;
      } else {
        gregorianSpan = `${m1} ${first.getFullYear()} – ${m2} ${last.getFullYear()}`;
      }
    }
    return {
      meta,
      hijriYear: targetYear,
      days,
      gregorianSpan,
    };
  });
}
