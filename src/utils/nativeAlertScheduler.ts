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
    let nextId = 7100;
    for (let dayOffset = 0; dayOffset < 3; dayOffset++) {
      const targetDay = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + dayOffset,
        12,
        0,
        0,
      );
      const daily = computeDailyPrayers(targetDay, location, calcMethod, use24h);
      for (const entry of daily.entries) {
        if (entry.id === 'sunrise') continue;
        const ts = entry.time.getTime();
        if (ts <= nowMs + 10_000) continue;
        alerts.push({
          id: nextId++,
          timestampMs: ts,
          title: `Lokacin Sallar ${entry.name}`,
          body:
            location.source === 'default'
              ? `Yanzu lokacin Sallar ${entry.name} (${entry.formattedTime}) ya shiga.`
              : `Yanzu lokacin Sallar ${entry.name} (${entry.formattedTime}) ya shiga a ${location.label}.`,
          channel: adhanSoundOn ? 'adhan' : 'kahf',
          soundTrack: adhanTrackId || 'azan1',
        });
      }
    }
  }

  // Schedule next 2 Fridays (Juma'a) at 08:00 AM for Suratul Kahf reminder
  if (kahfReminderOn) {
    let kahfId = 7500;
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
      if (d.getTime() <= nowMs + 10_000) continue;
      alerts.push({
        id: kahfId++,
        timestampMs: d.getTime(),
        title: 'Juma’a Mubarak · Suratul Kahf',
        body: '“Wanda ya karanta Suratul Kahf (18) ranar Juma’a, haske zai haskaka masa tsakanin Juma’o’i biyu.” (Al-Hakim & Al-Baihaqi)',
        channel: 'kahf',
        soundTrack: 'chime',
      });
      if (alerts.filter((a) => a.id >= 7500).length >= 2) break;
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
