export interface AdhanTrack {
  id: string;
  label: string;
  subtitle: string;
  url: string;
}

export const ADHAN_TRACKS: AdhanTrack[] = [
  {
    id: 'azan1',
    label: 'Adhan 1',
    subtitle: 'Sauti mai natsuwa',
    url: '/audio/adhan/azan1.mp3',
  },
  {
    id: 'azan2',
    label: 'Adhan 2',
    subtitle: 'Sauti mai daɗi',
    url: '/audio/adhan/azan2.mp3',
  },
  {
    id: 'azan3',
    label: 'Adhan 3',
    subtitle: 'Kiran sallah mai zurfi',
    url: '/audio/adhan/azan3.mp3',
  },
  {
    id: 'azan15',
    label: 'Adhan 4',
    subtitle: 'Sauti mai tsarki',
    url: '/audio/adhan/azan15.mp3',
  },
];

export const ALERT_KEYS = {
  prayerReminders: 'dalibin_prayer_reminders_v1',
  adhanSound: 'dalibin_adhan_sound_v1',
  adhanTrack: 'dalibin_adhan_track_v1',
  kahfReminder: 'dalibin_kahf_reminder_v1',
  kahfLastSent: 'dalibin_kahf_last_sent_v1',
  prayerLastNotified: 'dalibin_prayer_notified_v1',
};

export function hasPrayerNotified(prayerKey: string): boolean {
  try {
    const raw = localStorage.getItem(ALERT_KEYS.prayerLastNotified);
    if (!raw) return false;
    const list = JSON.parse(raw) as unknown;
    return Array.isArray(list) && list.includes(prayerKey);
  } catch {
    return false;
  }
}

export function markPrayerNotified(prayerKey: string): void {
  try {
    const raw = localStorage.getItem(ALERT_KEYS.prayerLastNotified);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    const list = Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
    if (!list.includes(prayerKey)) {
      const next = [...list.slice(-24), prayerKey];
      localStorage.setItem(ALERT_KEYS.prayerLastNotified, JSON.stringify(next));
    }
  } catch {
    // Ignore storage errors
  }
}

let activeAudio: HTMLAudioElement | null = null;
let statusListeners = new Set<(playing: boolean) => void>();

function notifyListeners(playing: boolean) {
  statusListeners.forEach((cb) => cb(playing));
}

export function subscribeAdhanState(cb: (playing: boolean) => void): () => void {
  statusListeners.add(cb);
  return () => {
    statusListeners.delete(cb);
  };
}

export function isAdhanPlaying(): boolean {
  return activeAudio !== null && !activeAudio.paused;
}

function playGentleChimeFallback() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext: typeof AudioContext})
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [392, 493.88, 587.33]; // G4, B4, D5 soft chord
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.25);
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + idx * 0.25 + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.25 + 1.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.25);
      osc.stop(ctx.currentTime + idx * 0.25 + 1.25);
    });
    window.setTimeout(() => {
      void ctx.close();
    }, 2400);
  } catch {
    // Ignore Web Audio errors in restricted environments
  }
}

export function stopAdhan(): void {
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {
      // Ignore cleanup errors
    }
    activeAudio = null;
  }
  notifyListeners(false);
}

export async function playAdhan(trackId: string): Promise<'audio' | 'fallback'> {
  stopAdhan();
  const track = ADHAN_TRACKS.find((t) => t.id === trackId) ?? ADHAN_TRACKS[0];
  try {
    const audio = new Audio(track.url);
    audio.preload = 'auto';
    audio.volume = 1;
    activeAudio = audio;

    audio.addEventListener('ended', () => {
      if (activeAudio === audio) {
        activeAudio = null;
        notifyListeners(false);
      }
    });

    audio.addEventListener('error', () => {
      if (activeAudio === audio) {
        activeAudio = null;
        notifyListeners(false);
      }
    });

    await audio.play();
    notifyListeners(true);
    return 'audio';
  } catch {
    activeAudio = null;
    notifyListeners(false);
    playGentleChimeFallback();
    return 'fallback';
  }
}
