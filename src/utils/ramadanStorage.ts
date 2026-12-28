import {getHijriParts, computeDailyPrayers, formatTime, formatCountdown, type CalcMethodKey, type UserLocation} from './prayerService';
import type {DailyDeedItem} from '../data/ramadanData';

export type DayDeedMap = Record<DailyDeedItem['key'], boolean>;
export type RamadanTrackerState = Record<number, Record<number, DayDeedMap>>;

export interface QadaState {
  owed: number;
  completed: number;
  note: string;
}

export interface ZakatFitrState {
  people: number;
  ratePerPerson: string;
  currency: 'NGN' | 'USD' | 'GBP' | 'SAR' | 'GHS' | 'XOF';
  grain: 'shinkafa' | 'masara' | 'gero' | 'dawa';
}

const KEYS = {
  tracker: 'dalibin_ramadan_tracker_v1',
  khatam: 'dalibin_ramadan_khatam_v1',
  qada: 'dalibin_ramadan_qada_v1',
  fitr: 'dalibin_ramadan_fitr_v1',
  shawwal: 'dalibin_ramadan_shawwal_v1',
  lastTen: 'dalibin_ramadan_last_ten_v1',
};

export const EMPTY_DAY_DEEDS: DayDeedMap = {
  suhur: false,
  fasting: false,
  prayers: false,
  tarawih: false,
  quran: false,
  adhkar: false,
  sadaqah: false,
  dua: false,
};

export interface RamadanStatus {
  hijriYear: number;
  isRamadan: boolean;
  ramadanDay: number; // 1..30 during Ramadan, 0 otherwise
  daysUntilRamadan: number; // 0 during Ramadan
  nextRamadanYear: number;
  isLastTen: boolean;
  isOddNight: boolean;
  activeTrackerYear: number;
}

export function getRamadanStatus(now: Date): RamadanStatus {
  const hp = getHijriParts(now);
  if (hp.month === 9) {
    const day = Math.min(30, Math.max(1, hp.day));
    return {
      hijriYear: hp.year,
      isRamadan: true,
      ramadanDay: day,
      daysUntilRamadan: 0,
      nextRamadanYear: hp.year,
      isLastTen: day >= 21,
      isOddNight: [21, 23, 25, 27, 29].includes(day),
      activeTrackerYear: hp.year,
    };
  }

  let daysUntil = 0;
  let nextYear = hp.year;
  const probe = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0);
  for (let i = 1; i <= 370; i++) {
    probe.setDate(probe.getDate() + 1);
    const nextHp = getHijriParts(probe);
    if (nextHp.month === 9) {
      daysUntil = i;
      nextYear = nextHp.year;
      break;
    }
  }

  return {
    hijriYear: hp.year,
    isRamadan: false,
    ramadanDay: 0,
    daysUntilRamadan: daysUntil,
    nextRamadanYear: nextYear,
    isLastTen: false,
    isOddNight: false,
    activeTrackerYear: nextYear,
  };
}

export interface SahurIftarSnapshot {
  imsakTime: Date;
  imsakFormatted: string;
  fajrFormatted: string;
  iftarTime: Date;
  iftarFormatted: string;
  nextEventLabel: 'Sahur (Fajr)' | 'Buɗa-baki (Magrib)';
  nextEventFormatted: string;
  countdownText: string;
  phase: 'before_fajr' | 'fasting' | 'after_maghrib';
}

export function computeSahurIftar(
  now: Date,
  location: UserLocation,
  method: CalcMethodKey,
  use24h: boolean,
): SahurIftarSnapshot {
  const today = computeDailyPrayers(now, location, method, use24h);
  const tomorrowDate = new Date(now);
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrow = computeDailyPrayers(tomorrowDate, location, method, use24h);

  const todayFajr = today.entries.find((e) => e.id === 'fajr')!.time;
  const todayMaghrib = today.entries.find((e) => e.id === 'maghrib')!.time;
  const tomorrowFajr = tomorrow.entries.find((e) => e.id === 'fajr')!.time;

  const imsakToday = new Date(todayFajr.getTime() - 10 * 60 * 1000);
  const imsakTomorrow = new Date(tomorrowFajr.getTime() - 10 * 60 * 1000);

  if (now.getTime() < todayFajr.getTime()) {
    return {
      imsakTime: imsakToday,
      imsakFormatted: formatTime(imsakToday, use24h),
      fajrFormatted: formatTime(todayFajr, use24h),
      iftarTime: todayMaghrib,
      iftarFormatted: formatTime(todayMaghrib, use24h),
      nextEventLabel: 'Sahur (Fajr)',
      nextEventFormatted: formatTime(todayFajr, use24h),
      countdownText: formatCountdown(todayFajr.getTime() - now.getTime()),
      phase: 'before_fajr',
    };
  }

  if (now.getTime() < todayMaghrib.getTime()) {
    return {
      imsakTime: imsakTomorrow,
      imsakFormatted: formatTime(imsakToday, use24h),
      fajrFormatted: formatTime(todayFajr, use24h),
      iftarTime: todayMaghrib,
      iftarFormatted: formatTime(todayMaghrib, use24h),
      nextEventLabel: 'Buɗa-baki (Magrib)',
      nextEventFormatted: formatTime(todayMaghrib, use24h),
      countdownText: formatCountdown(todayMaghrib.getTime() - now.getTime()),
      phase: 'fasting',
    };
  }

  return {
    imsakTime: imsakTomorrow,
    imsakFormatted: formatTime(imsakTomorrow, use24h),
    fajrFormatted: formatTime(tomorrowFajr, use24h),
    iftarTime: todayMaghrib,
    iftarFormatted: formatTime(todayMaghrib, use24h),
    nextEventLabel: 'Sahur (Fajr)',
    nextEventFormatted: formatTime(tomorrowFajr, use24h),
    countdownText: formatCountdown(tomorrowFajr.getTime() - now.getTime()),
    phase: 'after_maghrib',
  };
}

export function loadTrackerState(): RamadanTrackerState {
  try {
    const raw = localStorage.getItem(KEYS.tracker);
    return raw ? (JSON.parse(raw) as RamadanTrackerState) : {};
  } catch {
    return {};
  }
}

export function saveTrackerState(state: RamadanTrackerState): void {
  try {
    localStorage.setItem(KEYS.tracker, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

export function loadKhatamState(): Record<number, boolean[]> {
  try {
    const raw = localStorage.getItem(KEYS.khatam);
    return raw ? (JSON.parse(raw) as Record<number, boolean[]>) : {};
  } catch {
    return {};
  }
}

export function saveKhatamState(state: Record<number, boolean[]>): void {
  try {
    localStorage.setItem(KEYS.khatam, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

export function loadQadaState(): QadaState {
  try {
    const raw = localStorage.getItem(KEYS.qada);
    if (!raw) return {owed: 0, completed: 0, note: ''};
    const parsed = JSON.parse(raw) as Partial<QadaState>;
    return {
      owed: Math.max(0, Number(parsed.owed) || 0),
      completed: Math.max(0, Number(parsed.completed) || 0),
      note: typeof parsed.note === 'string' ? parsed.note : '',
    };
  } catch {
    return {owed: 0, completed: 0, note: ''};
  }
}

export function saveQadaState(state: QadaState): void {
  try {
    localStorage.setItem(KEYS.qada, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

export function loadShawwalState(): boolean[] {
  try {
    const raw = localStorage.getItem(KEYS.shawwal);
    if (!raw) return Array(6).fill(false) as boolean[];
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.length === 6) {
      return parsed.map(Boolean);
    }
    return Array(6).fill(false) as boolean[];
  } catch {
    return Array(6).fill(false) as boolean[];
  }
}

export function saveShawwalState(days: boolean[]): void {
  try {
    localStorage.setItem(KEYS.shawwal, JSON.stringify(days));
  } catch {
    // Ignore storage errors
  }
}

export function loadLastTenState(): Record<number, boolean> {
  try {
    const raw = localStorage.getItem(KEYS.lastTen);
    return raw ? (JSON.parse(raw) as Record<number, boolean>) : {};
  } catch {
    return {};
  }
}

export function saveLastTenState(state: Record<number, boolean>): void {
  try {
    localStorage.setItem(KEYS.lastTen, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

export const FITR_DEFAULT_RATES: Record<ZakatFitrState['currency'], {symbol: string; label: string; rate: number}> = {
  NGN: {symbol: '₦', label: 'Naira (₦)', rate: 5000},
  USD: {symbol: '$', label: 'USD ($)', rate: 12},
  GBP: {symbol: '£', label: 'GBP (£)', rate: 7},
  SAR: {symbol: 'ر.س', label: 'Riyal', rate: 25},
  GHS: {symbol: '₵', label: 'GHS (₵)', rate: 100},
  XOF: {symbol: 'CFA', label: 'CFA', rate: 2500},
};

export function loadFitrState(): ZakatFitrState {
  try {
    const raw = localStorage.getItem(KEYS.fitr);
    if (!raw) {
      return {people: 1, ratePerPerson: '5000', currency: 'NGN', grain: 'shinkafa'};
    }
    const parsed = JSON.parse(raw) as Partial<ZakatFitrState>;
    const currency = parsed.currency && parsed.currency in FITR_DEFAULT_RATES ? parsed.currency : 'NGN';
    return {
      people: Math.max(1, Math.min(100, Number(parsed.people) || 1)),
      ratePerPerson:
        typeof parsed.ratePerPerson === 'string'
          ? parsed.ratePerPerson
          : String(FITR_DEFAULT_RATES[currency].rate),
      currency,
      grain:
        parsed.grain === 'shinkafa' ||
        parsed.grain === 'masara' ||
        parsed.grain === 'gero' ||
        parsed.grain === 'dawa'
          ? parsed.grain
          : 'shinkafa',
    };
  } catch {
    return {people: 1, ratePerPerson: '5000', currency: 'NGN', grain: 'shinkafa'};
  }
}

export function saveFitrState(state: ZakatFitrState): void {
  try {
    localStorage.setItem(KEYS.fitr, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}
