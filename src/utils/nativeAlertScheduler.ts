import {
  isAndroidNative,
  PrayerAlertsNative,
  type ScheduledAlertItem,
} from '../native/androidPlugins';
import {
  computeDailyPrayers,
  type CalcMethodKey,
  type UserLocation,
} from './prayerService';

const PRAYER_SLOT_MAP: Record<string, number> = {
  fajr: 1,
  dhuhr: 2,
  asr: 3,
  maghrib: 4,
  isha: 5,
};

function formatAlertDateKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function computeDeterministicAlertId(d: Date, slot: number): number {
  const y = d.getFullYear();
  const dayStart = Date.UTC(y, d.getMonth(), d.getDate());
  const yearStart = Date.UTC(y, 0, 1);
  const dayOfYear = Math.floor((dayStart - yearStart) / 86_400_000) + 1;
  return ((y - 2020) * 400 + dayOfYear) * 10 + slot;
}

export async function syncNativeScheduledAlerts(options: {
  location: UserLocation;
  calcMethod: CalcMethodKey;
  use24h: boolean;
  prayerRemindersOn: boolean;
  adhanSoundOn: boolean;
  adhanTrackId: string;
  kahfReminderOn: boolean;
}): Promise<void> {
  if (!isAndroidNative()) return;

  const {
    location,
    calcMethod,
    use24h,
    prayerRemindersOn,
    adhanSoundOn,
    adhanTrackId,
    kahfReminderOn,
  } = options;

  if (!prayerRemindersOn && !kahfReminderOn) {
    try {
      await PrayerAlertsNative.cancelAll();
    } catch {
      // Ignore native bridge cancellation errors
    }
    return;
  }

  const alerts: ScheduledAlertItem[] = [];
  const now = new Date();
  const nowMs = now.getTime();

  // Schedule next 3 days of 5 daily prayers (100% offline calculation)
  if (prayerRemindersOn) {
    for (let dayOffset = 0; dayOffset < 3; dayOffset++) {
      const targetDay = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + dayOffset,
        12,
        0,
        0,
      );
      const dateStr = formatAlertDateKey(targetDay);
      const daily = computeDailyPrayers(targetDay, location, calcMethod, use24h);
      for (const entry of daily.entries) {
        if (entry.id === 'sunrise') continue;
        const ts = entry.time.getTime();
        if (ts <= nowMs + 15_000) continue;
        const slot = PRAYER_SLOT_MAP[entry.id] ?? 6;
        alerts.push({
          id: computeDeterministicAlertId(targetDay, slot),
          alertKey: `prayer:${dateStr}:${entry.id}`,
          timestampMs: ts,
          title: `Lokacin Sallar ${entry.name}`,
          body:
            location.source === 'default'
              ? `Yanzu lokacin Sallar ${entry.name} (${entry.formattedTime}) ya shiga.`
              : `Yanzu lokacin Sallar ${entry.name} (${entry.formattedTime}) ya shiga a ${location.label}.`,
          channel: adhanSoundOn ? 'adhan' : 'prayer_silent',
          soundTrack: adhanTrackId || 'azan1',
        });
      }
    }
  }

  // Schedule next 2 Fridays (Juma'a) at 08:00 AM for Suratul Kahf reminder
  if (kahfReminderOn) {
    let scheduledKahf = 0;
    for (let dayOffset = 0; dayOffset <= 14; dayOffset++) {
      const d = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + dayOffset,
        8,
        0,
        0,
        0,
      );
      if (d.getDay() !== 5) continue; // 5 = Friday
      if (d.getTime() <= nowMs + 15_000) continue;
      alerts.push({
        id: computeDeterministicAlertId(d, 9),
        alertKey: `kahf:${formatAlertDateKey(d)}`,
        timestampMs: d.getTime(),
        title: 'Juma’a Mubarak · Suratul Kahf',
        body: '“Wanda ya karanta Suratul Kahf (18) ranar Juma’a, haske zai haskaka masa tsakanin Juma’o’i biyu.” (Al-Hakim & Al-Baihaqi)',
        channel: 'kahf',
        soundTrack: 'chime',
      });
      scheduledKahf++;
      if (scheduledKahf >= 2) break;
    }
  }

  try {
    await PrayerAlertsNative.scheduleAlerts({
      alerts,
      adhanSoundEnabled: adhanSoundOn,
      adhanTrackId: adhanTrackId || 'azan1',
    });
  } catch {
    // Ignore native scheduling failures gracefully
  }
}

export async function requestNativeNotificationPermission(): Promise<boolean> {
  if (!isAndroidNative()) return false;
  try {
    const res = await PrayerAlertsNative.requestPermission();
    return Boolean(res.granted);
  } catch {
    return false;
  }
}
