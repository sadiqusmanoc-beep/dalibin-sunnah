import {
  CalculationMethod,
  CalculationParameters,
  Coordinates,
  Madhab,
  Prayer,
  PrayerTimes,
} from 'adhan';

export type CalcMethodKey =
  | 'MuslimWorldLeague'
  | 'UmmAlQura'
  | 'Egyptian'
  | 'Karachi'
  | 'NorthAmerica';

export interface UserLocation {
  label: string;
  latitude: number;
  longitude: number;
  source: 'gps' | 'city';
}

export interface CityPreset {
  id: string;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
}

export const PRESET_CITIES: CityPreset[] = [
  {id: 'katsina', name: 'Katsina', country: 'Nigeria', latitude: 12.9908, longitude: 7.6018},
  {id: 'kano', name: 'Kano', country: 'Nigeria', latitude: 12.0022, longitude: 8.592},
  {id: 'abuja', name: 'Abuja', country: 'Nigeria', latitude: 9.0765, longitude: 7.3986},
  {id: 'lagos', name: 'Lagos', country: 'Nigeria', latitude: 6.5244, longitude: 3.3792},
  {id: 'sokoto', name: 'Sokoto', country: 'Nigeria', latitude: 13.0059, longitude: 5.2476},
  {id: 'kaduna', name: 'Kaduna', country: 'Nigeria', latitude: 10.5105, longitude: 7.4165},
  {id: 'maiduguri', name: 'Maiduguri', country: 'Nigeria', latitude: 11.8311, longitude: 13.151},
  {id: 'makkah', name: 'Makkah', country: 'Saudi Arabia', latitude: 21.3891, longitude: 39.8579},
  {id: 'madinah', name: 'Madinah', country: 'Saudi Arabia', latitude: 24.5247, longitude: 39.5692},
  {id: 'cairo', name: 'Cairo', country: 'Egypt', latitude: 30.0444, longitude: 31.2357},
  {id: 'london', name: 'London', country: 'United Kingdom', latitude: 51.5072, longitude: -0.1276},
  {id: 'istanbul', name: 'Istanbul', country: 'Turkey', latitude: 41.0082, longitude: 28.9784},
  {id: 'newyork', name: 'New York', country: 'United States', latitude: 40.7128, longitude: -74.006},
];

export const CALCULATION_METHODS: {key: CalcMethodKey; label: string}[] = [
  {key: 'MuslimWorldLeague', label: 'Muslim World League'},
  {key: 'UmmAlQura', label: 'Umm al-Qura (Makkah)'},
  {key: 'Egyptian', label: 'Egyptian General Authority'},
  {key: 'Karachi', label: 'University of Islamic Sciences, Karachi'},
  {key: 'NorthAmerica', label: 'ISNA (North America)'},
];

function getParams(method: CalcMethodKey): CalculationParameters {
  let params: CalculationParameters;
  switch (method) {
    case 'UmmAlQura':
      params = CalculationMethod.UmmAlQura();
      break;
    case 'Egyptian':
      params = CalculationMethod.Egyptian();
      break;
    case 'Karachi':
      params = CalculationMethod.Karachi();
      break;
    case 'NorthAmerica':
      params = CalculationMethod.NorthAmerica();
      break;
    case 'MuslimWorldLeague':
    default:
      params = CalculationMethod.MuslimWorldLeague();
      break;
  }
  params.madhab = Madhab.Shafi;
  return params;
}

export interface PrayerEntry {
  id: 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
  name: string;
  time: Date;
  formattedTime: string;
  isNext: boolean;
  isPassed: boolean;
}

export interface DailyPrayerSnapshot {
  entries: PrayerEntry[];
  nextPrayerName: string;
  nextPrayerTime: Date;
  nextPrayerFormatted: string;
  countdownText: string;
  progressRatio: number;
}

export function formatTime(date: Date, use24h = false): string {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: !use24h,
  }).format(date);
}

export function formatLiveClock(date: Date, use24h = false): {
  timePart: string;
  periodPart: string;
} {
  if (use24h) {
    return {
      timePart: new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(date),
      periodPart: '24H',
    };
  }
  const parts = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).formatToParts(date);

  const hour = parts.find((p) => p.type === 'hour')?.value ?? '12';
  const minute = parts.find((p) => p.type === 'minute')?.value ?? '00';
  const second = parts.find((p) => p.type === 'second')?.value ?? '00';
  const dayPeriod = parts.find((p) => p.type === 'dayPeriod')?.value ?? '';

  return {
    timePart: `${hour}:${minute}:${second}`,
    periodPart: dayPeriod,
  };
}

export function formatCountdown(ms: number): string {
  const safeMs = Math.max(0, ms);
  const totalSeconds = Math.floor(safeMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`;
}

const HIJRI_MONTHS = [
  'Muharram',
  'Safar',
  'Rabi al-Awwal',
  'Rabi al-Thani',
  'Jumada al-Ula',
  'Jumada al-Akhirah',
  'Rajab',
  'Shaban',
  'Ramadan',
  'Shawwal',
  'Dhu al-Qadah',
  'Dhu al-Hijjah',
];

function computeFallbackHijri(date: Date): {day: number; month: number; year: number} {
  // Kuwaity / Tabular Islamic algorithm fallback
  const m = date.getMonth() + 1;
  const y = date.getFullYear();
  const d = date.getDate();

  let mAdj = m;
  let yAdj = y;
  if (mAdj < 3) {
    yAdj -= 1;
    mAdj += 12;
  }

  const a = Math.floor(yAdj / 100);
  let b = 2 - a + Math.floor(a / 4);
  if (yAdj < 1583) b = 0;
  if (yAdj === 1582) {
    if (mAdj > 10) b = -10;
    if (mAdj === 10) {
      b = 0;
      if (d > 4) b = -10;
    }
  }

  const jd =
    Math.floor(365.25 * (yAdj + 4716)) +
    Math.floor(30.6001 * (mAdj + 1)) +
    d +
    b -
    1524;

  const iyear = 10631 / 30;
  const epochastro = 1948084;
  const shift1 = 8.01 / 60;

  let z = jd - epochastro;
  const cyc = Math.floor(z / 10631);
  z = z - 10631 * cyc;
  const j = Math.floor((z - shift1) / iyear);
  const iy = 30 * cyc + j;
  z = z - Math.floor(j * iyear + shift1);
  let im = Math.floor((z + 28.5001) / 29.5);
  if (im === 13) im = 12;
  const id = z - Math.floor(29.5001 * im - 29);

  return {day: Math.max(1, id), month: Math.min(12, Math.max(1, im)), year: iy};
}

export interface HijriParts {
  day: number;
  month: number;
  monthName: string;
  year: number;
}

export function getHijriParts(date: Date): HijriParts {
  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
    }).formatToParts(date);

    const monthNum = Number(parts.find((p) => p.type === 'month')?.value);
    const dayNum = Number(parts.find((p) => p.type === 'day')?.value);
    const yearNum = Number(parts.find((p) => p.type === 'year')?.value);

    if (
      Number.isFinite(monthNum) &&
      monthNum >= 1 &&
      monthNum <= 12 &&
      Number.isFinite(dayNum) &&
      Number.isFinite(yearNum) &&
      yearNum > 1300
    ) {
      return {
        day: dayNum,
        month: monthNum,
        monthName: HIJRI_MONTHS[monthNum - 1],
        year: yearNum,
      };
    }
  } catch {
    // Use algorithmic fallback below
  }

  const fb = computeFallbackHijri(date);
  return {
    day: fb.day,
    month: fb.month,
    monthName: HIJRI_MONTHS[fb.month - 1],
    year: fb.year,
  };
}

export function getCalendarDates(now: Date): {
  hijriDate: string;
  hijriWeekday: string;
  gregorianDate: string;
} {
  const gregorianDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(now);

  const hp = getHijriParts(now);
  const hijriDate = `${hp.monthName} ${hp.day}, ${hp.year} AH`;

  const hijriWeekday = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
  }).format(now);

  return {hijriDate, hijriWeekday, gregorianDate};
}

export function computeDailyPrayers(
  now: Date,
  location: UserLocation,
  method: CalcMethodKey,
  use24h = false,
): DailyPrayerSnapshot {
  const coords = new Coordinates(location.latitude, location.longitude);
  const params = getParams(method);
  const todayTimes = new PrayerTimes(coords, now, params);

  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowTimes = new PrayerTimes(coords, tomorrow, params);

  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayTimes = new PrayerTimes(coords, yesterday, params);

  const nextPrayerEnum = todayTimes.nextPrayer(now);

  let nextPrayerName = 'Fajr';
  let nextPrayerTime = tomorrowTimes.fajr;
  let prevPrayerTime = todayTimes.isha;

  switch (nextPrayerEnum) {
    case Prayer.Fajr:
      nextPrayerName = 'Fajr';
      nextPrayerTime = todayTimes.fajr;
      prevPrayerTime = yesterdayTimes.isha;
      break;
    case Prayer.Sunrise:
      // Show Dhuhr as the next obligatory prayer after Fajr, or Sunrise if before Sunrise
      // Let's handle strictly obligatory prayers for "Next Prayer":
      // If between Fajr and Sunrise, Sunrise is next solar event, but Dhuhr is the next obligatory prayer.
      nextPrayerName = 'Dhuhr';
      nextPrayerTime = todayTimes.dhuhr;
      prevPrayerTime = todayTimes.fajr;
      break;
    case Prayer.Dhuhr:
      nextPrayerName = 'Dhuhr';
      nextPrayerTime = todayTimes.dhuhr;
      prevPrayerTime = todayTimes.fajr;
      break;
    case Prayer.Asr:
      nextPrayerName = 'Asr';
      nextPrayerTime = todayTimes.asr;
      prevPrayerTime = todayTimes.dhuhr;
      break;
    case Prayer.Maghrib:
      nextPrayerName = 'Maghrib';
      nextPrayerTime = todayTimes.maghrib;
      prevPrayerTime = todayTimes.asr;
      break;
    case Prayer.Isha:
      nextPrayerName = 'Isha';
      nextPrayerTime = todayTimes.isha;
      prevPrayerTime = todayTimes.maghrib;
      break;
    case Prayer.None:
    default:
      nextPrayerName = 'Fajr';
      nextPrayerTime = tomorrowTimes.fajr;
      prevPrayerTime = todayTimes.isha;
      break;
  }

  const totalSpan = Math.max(1, nextPrayerTime.getTime() - prevPrayerTime.getTime());
  const elapsed = Math.max(0, now.getTime() - prevPrayerTime.getTime());
  const progressRatio = Math.min(1, Math.max(0, elapsed / totalSpan));

  const rawList: {
    id: PrayerEntry['id'];
    name: string;
    time: Date;
  }[] = [
    {id: 'fajr', name: 'Fajr', time: todayTimes.fajr},
    {id: 'sunrise', name: 'Sunrise', time: todayTimes.sunrise},
    {id: 'dhuhr', name: 'Dhuhr', time: todayTimes.dhuhr},
    {id: 'asr', name: 'Asr', time: todayTimes.asr},
    {id: 'maghrib', name: 'Maghrib', time: todayTimes.maghrib},
    {id: 'isha', name: 'Isha', time: todayTimes.isha},
  ];

  const entries: PrayerEntry[] = rawList.map((item) => {
    const isNext = item.name === nextPrayerName && item.time.getTime() > now.getTime();
    return {
      id: item.id,
      name: item.name,
      time: item.time,
      formattedTime: formatTime(item.time, use24h),
      isNext,
      isPassed: item.time.getTime() <= now.getTime(),
    };
  });

  return {
    entries,
    nextPrayerName,
    nextPrayerTime,
    nextPrayerFormatted: formatTime(nextPrayerTime, use24h),
    countdownText: formatCountdown(nextPrayerTime.getTime() - now.getTime()),
    progressRatio,
  };
}

export function getInitialLocation(): UserLocation {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  if (tz.includes('Lagos')) {
    return {
      label: 'Katsina, Nigeria',
      latitude: 12.9908,
      longitude: 7.6018,
      source: 'city',
    };
  }
  if (tz.includes('Riyadh')) {
    return {
      label: 'Makkah, Saudi Arabia',
      latitude: 21.3891,
      longitude: 39.8579,
      source: 'city',
    };
  }
  if (tz.includes('London')) {
    return {
      label: 'London, United Kingdom',
      latitude: 51.5072,
      longitude: -0.1276,
      source: 'city',
    };
  }
  if (tz.includes('Cairo')) {
    return {
      label: 'Cairo, Egypt',
      latitude: 30.0444,
      longitude: 31.2357,
      source: 'city',
    };
  }
  return {
    label: 'Katsina, Nigeria',
    latitude: 12.9908,
    longitude: 7.6018,
    source: 'city',
  };
}

export function computeQiblaBearing(latitude: number, longitude: number): {
  degrees: number;
  cardinal: string;
} {
  const kaabaLat = (21.422487 * Math.PI) / 180;
  const kaabaLng = (39.826206 * Math.PI) / 180;
  const latRad = (latitude * Math.PI) / 180;
  const lngRad = (longitude * Math.PI) / 180;

  const dLng = kaabaLng - lngRad;
  const y = Math.sin(dLng);
  const x =
    Math.cos(latRad) * Math.tan(kaabaLat) - Math.sin(latRad) * Math.cos(dLng);
  let bearing = (Math.atan2(y, x) * 180) / Math.PI;
  bearing = (bearing + 360) % 360;

  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const cardinal = dirs[Math.round(bearing / 45) % 8];

  return {degrees: Math.round(bearing), cardinal};
}

