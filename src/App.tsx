import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {App as CapApp} from '@capacitor/app';
import {Capacitor} from '@capacitor/core';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  BellOff,
  BookMarked,
  BookOpen,
  Calendar,
  Clock,
  Compass,
  ExternalLink,
  Feather,
  Grid2x2,
  Home,
  MapPin,
  Menu,
  Moon,
  Settings,
  Smartphone,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {AccountSyncCard} from './components/AccountSyncCard';
import {AdhkarView} from './components/AdhkarView';
import {ArbaunView} from './components/ArbaunView';
import {AsmaUlHusnaView} from './components/AsmaUlHusnaView';
import {BrandEmblem} from './components/BrandEmblem';
import {ContactUsCard} from './components/ContactUsCard';
import {HayatukaView} from './components/HayatukaView';
import {HifzTrackerView} from './components/HifzTrackerView';
import {HijriCalendarView} from './components/HijriCalendarView';
import {QiblaCompassTool} from './components/tools/QiblaCompassTool';
import {LocationModal} from './components/LocationModal';
import {MiniAudioPlayer} from './components/MiniAudioPlayer';
import {MobileMenuDrawer, type DrawerDestination} from './components/MobileMenuDrawer';
import {MoreView, type MoreToolId} from './components/MoreView';
import {OfflineIndicator} from './components/OfflineIndicator';
import {ShareButton} from './components/ShareButton';
import {
  SettingsDocView,
  SettingsLegalAndDataSection,
  type SettingsDocKind,
} from './components/SettingsSubViews';
import {
  loadLastRead,
  subscribeBookmarkChanges,
  type BookmarkEntry,
} from './utils/bookmarks';
import {syncPreferencesToCloud} from './utils/cloudSync';
import {
  clearViewState,
  getFreshViewState,
  restoreScroll,
  saveScroll,
  saveViewState,
  scrollToTopInstant,
} from './utils/scrollMemory';
import {
  requestNativeNotificationPermission,
  syncNativeScheduledAlerts,
} from './utils/nativeAlertScheduler';
import {formatHausaHijriDate} from './utils/hijriCalendar';
import {PrayersView} from './components/PrayersView';
import {QuranView, type AyahJumpTarget} from './components/QuranView';
import {
  RAMADAN_SUBPAGE_TITLES,
  RamadanView,
  type RamadanSubPage,
} from './components/RamadanView';
import {SplashScreen} from './components/SplashScreen';
import {AudioProvider, useAudio} from './context/AudioContext';
import {useAuth} from './context/AuthContext';
import {ARABIC_LESSONS} from './data/arabicData';
import {ARBAUN_HADITHS} from './data/arbaunData';
import {HAYATUKA_SECTIONS} from './data/hayatukaData';
import {HISN_CHAPTERS} from './data/hisnulMuslimData';
import {getShortAdhkarTitle} from './data/hisnShortTitles';
import {
  LEARNING_MODULES,
  type LearningModuleId,
} from './data/learningModulesData';
import {QA_ITEMS} from './data/qaData';
import {ALL_SURAHS} from './data/quranData';
import {TAJWEEDI_LESSONS} from './data/tajweediData';
import {TARIHI_LESSONS} from './data/tarihiData';
import {TAUHIDI_LESSONS} from './data/tauhidiData';
import {
  ADHAN_TRACKS,
  ALERT_KEYS,
  hasPrayerNotified,
  markPrayerNotified,
  playAdhan,
  stopAdhan,
  subscribeAdhanState,
} from './utils/adhanService';
import {
  computeDailyPrayers,
  computeQiblaBearing,
  formatLiveClock,
  getCalendarDates,
  getInitialLocation,
  type CalcMethodKey,
  type UserLocation,
} from './utils/prayerService';

import {getRamadanStatus} from './utils/ramadanStorage';

type AppTab =
  | 'dashboard'
  | 'prayers'
  | 'ramadan'
  | 'quran'
  | 'hadith'
  | 'adhkar'
  | 'hayatuka'
  | 'names'
  | 'hifz'
  | 'qibla'
  | 'more'
  | 'settings';
type ThemeMode = 'light' | 'dark' | 'system';

const STORAGE_KEYS = {
  location: 'dalibin_location_v3',
  method: 'dalibin_calc_method_v1',
  prefs: 'dalibin_prefs_v3',
};

interface AppPrefs {
  use24h: boolean;
  largeText: boolean;
  splashDurationMs: number;
  themeMode: ThemeMode;
}

function AppShell() {
  const {
    activeTrack,
    currentTime,
    duration,
    notificationTarget,
    clearNotificationTarget,
  } = useAudio();
  const {user, authReady, hydratedPrefs, clearHydratedPrefs} = useAuth();
  const prefsReadyToSyncRef = useRef(false);
  const prefsSyncTimerRef = useRef<number | null>(null);
  const lastSyncedPrefsKeyRef = useRef<string>('');

  const [showSplash, setShowSplash] = useState(true);
  const [splashKey, setSplashKey] = useState(0);
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [selectedSurahNumber, setSelectedSurahNumber] = useState<number | null>(
    null,
  );
  const [isSurahAudioBarVisible, setIsSurahAudioBarVisible] = useState(false);
  const [selectedHadithNumber, setSelectedHadithNumber] = useState<
    number | null
  >(null);
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(
    null,
  );
  const [selectedHayatukaSectionId, setSelectedHayatukaSectionId] = useState<
    string | null
  >(null);
  const [selectedMoreTopic, setSelectedMoreTopic] =
    useState<LearningModuleId | null>(null);
  const [selectedCurriculumLessonId, setSelectedCurriculumLessonId] =
    useState<string | null>(null);
  const [isQaOpen, setIsQaOpen] = useState(false);
  const [selectedQaId, setSelectedQaId] = useState<string | null>(null);
  const [activeMoreTool, setActiveMoreTool] = useState<MoreToolId | null>(null);
  const [quickOrigin, setQuickOrigin] = useState<'more' | 'dashboard' | 'menu'>('more');
  const [hadithOrigin, setHadithOrigin] = useState<'more' | 'menu' | 'dashboard'>('dashboard');
  const [hayatukaOrigin, setHayatukaOrigin] = useState<'more' | 'menu' | 'dashboard'>('more');
  const [ramadanSubPage, setRamadanSubPage] = useState<RamadanSubPage | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openedFromMenu, setOpenedFromMenu] = useState(false);
  const [menuReturnItemId, setMenuReturnItemId] = useState<string | null>(null);
  const [lastRead, setLastRead] = useState<BookmarkEntry | null>(() => loadLastRead());
  const menuScrollTopRef = useRef<number>(0);
  const lastNotifiedPrayerRef = useRef<string | null>(null);

  useEffect(() => {
    return subscribeBookmarkChanges((event) => {
      if (event.type === 'last_read' || event.type === 'hydrated') {
        setLastRead(loadLastRead());
      }
    });
  }, []);

  const [prayerRemindersOn, setPrayerRemindersOn] = useState<boolean>(() => {
    try {
      return localStorage.getItem(ALERT_KEYS.prayerReminders) === 'true';
    } catch {
      return false;
    }
  });
  const [adhanSoundOn, setAdhanSoundOn] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(ALERT_KEYS.adhanSound);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });
  const [adhanTrackId, setAdhanTrackId] = useState<string>(() => {
    try {
      return localStorage.getItem(ALERT_KEYS.adhanTrack) || ADHAN_TRACKS[0].id;
    } catch {
      return ADHAN_TRACKS[0].id;
    }
  });
  const [kahfReminderOn, setKahfReminderOn] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(ALERT_KEYS.kahfReminder);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });
  const [alertStatusNote, setAlertStatusNote] = useState<string | null>(null);
  const [adhanPlaying, setAdhanPlaying] = useState(false);
  const [activeAdhanAlert, setActiveAdhanAlert] = useState<{
    name: string;
    time: string;
  } | null>(null);
  const [adhanClosing, setAdhanClosing] = useState(false);
  const [showKahfBanner, setShowKahfBanner] = useState(false);
  const [kahfClosing, setKahfClosing] = useState(false);
  const [navDir, setNavDir] = useState<'forward' | 'back'>('forward');
  const [ayahJumpTarget, setAyahJumpTarget] = useState<AyahJumpTarget | null>(
    null,
  );

  useEffect(() => {
    if (!notificationTarget || notificationTarget.surahNumber <= 0) return;
    setShowSplash(false);
    setIsMenuOpen(false);
    setIsLocationModalOpen(false);
    setOpenedFromMenu(false);
    setMenuReturnItemId(null);
    setNavDir('forward');
    setActiveTab('quran');
    setSelectedSurahNumber(notificationTarget.surahNumber);
    setAyahJumpTarget({
      surahNumber: notificationTarget.surahNumber,
      currentTime: notificationTarget.currentTime,
      duration: notificationTarget.duration,
      token: notificationTarget.token,
    });
    clearNotificationTarget();
  }, [notificationTarget, clearNotificationTarget]);

  const dismissAdhanBanner = () => {
    stopAdhan();
    setAdhanClosing(true);
    window.setTimeout(() => {
      setActiveAdhanAlert(null);
      setAdhanClosing(false);
    }, 150);
  };

  const dismissKahfBanner = (onAfter?: () => void) => {
    setKahfClosing(true);
    window.setTimeout(() => {
      setShowKahfBanner(false);
      setKahfClosing(false);
      onAfter?.();
    }, 150);
  };

  useEffect(() => subscribeAdhanState(setAdhanPlaying), []);

  const [now, setNow] = useState<Date>(() => new Date());

  const [location, setLocation] = useState<UserLocation>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.location);
      return saved ? (JSON.parse(saved) as UserLocation) : getInitialLocation();
    } catch {
      return getInitialLocation();
    }
  });

  const [calcMethod, setCalcMethod] = useState<CalcMethodKey>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.method);
      return (saved as CalcMethodKey) || 'MuslimWorldLeague';
    } catch {
      return 'MuslimWorldLeague';
    }
  });

  const [prefs, setPrefs] = useState<AppPrefs>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.prefs);
      if (saved) {
        const parsed = JSON.parse(saved) as AppPrefs;
        return {
          ...parsed,
          use24h: false,
          largeText: false,
          themeMode: parsed.themeMode ?? 'system',
          splashDurationMs: Math.max(4500, parsed.splashDurationMs ?? 4500),
        };
      }
      return {
        use24h: false,
        largeText: false,
        splashDurationMs: 4500,
        themeMode: 'system',
      };
    } catch {
      return {
        use24h: false,
        largeText: false,
        splashDurationMs: 4500,
        themeMode: 'system',
      };
    }
  });

  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [settingsSubView, setSettingsSubView] = useState<
    'calendar' | SettingsDocKind | null
  >(null);
  const [detectingGps, setDetectingGps] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const getSystemDark = (overrideDark?: boolean): boolean => {
      if (typeof overrideDark === 'boolean') return overrideDark;
      const nativeBridge = (
        window as unknown as {DalibinDevice?: {isDarkMode?: () => boolean}}
      ).DalibinDevice;
      if (nativeBridge && typeof nativeBridge.isDarkMode === 'function') {
        try {
          return Boolean(nativeBridge.isDarkMode());
        } catch {
          // Fall back to media query
        }
      }
      return media.matches;
    };

    const applyTheme = (overrideSystemDark?: boolean) => {
      const useDark =
        prefs.themeMode === 'dark' ||
        (prefs.themeMode === 'system' && getSystemDark(overrideSystemDark));
      document.documentElement.classList.toggle('dark', useDark);
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta) {
        themeMeta.setAttribute('content', useDark ? '#050D1E' : '#081732');
      }
      const surfaceBg = showSplash ? '#081732' : useDark ? '#050D1E' : '#F6F8FC';
      document.documentElement.style.backgroundColor = surfaceBg;
      document.body.style.backgroundColor = surfaceBg;
    };

    const onMediaChange = () => applyTheme();
    const onNativeThemeChange = (e: Event) => {
      const detail = (e as CustomEvent<{isDark?: boolean}>).detail;
      applyTheme(detail?.isDark);
    };

    applyTheme();
    media.addEventListener('change', onMediaChange);
    window.addEventListener('dalibin-system-theme', onNativeThemeChange);
    return () => {
      media.removeEventListener('change', onMediaChange);
      window.removeEventListener('dalibin-system-theme', onNativeThemeChange);
    };
  }, [prefs.themeMode, showSplash]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.location, JSON.stringify(location));
    } catch {
      // Ignore storage errors
    }
  }, [location]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.method, calcMethod);
    } catch {
      // Ignore storage errors
    }
  }, [calcMethod]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.prefs, JSON.stringify(prefs));
    } catch {
      // Ignore storage errors
    }
  }, [prefs]);

  // Apply cloud-hydrated preferences when signing in on a new device
  useEffect(() => {
    if (!hydratedPrefs) return;
    prefsReadyToSyncRef.current = false;
    setPrefs((prev) => ({
      ...prev,
      themeMode: hydratedPrefs.themeMode,
      use24h: hydratedPrefs.use24h,
      largeText: hydratedPrefs.largeText,
    }));
    setAdhanTrackId(hydratedPrefs.adhanTrackId);
    setKahfReminderOn(hydratedPrefs.kahfReminderOn);
    try {
      localStorage.setItem(ALERT_KEYS.adhanTrack, hydratedPrefs.adhanTrackId);
      localStorage.setItem(
        ALERT_KEYS.kahfReminder,
        String(hydratedPrefs.kahfReminderOn),
      );
    } catch {
      // Ignore storage errors
    }
    lastSyncedPrefsKeyRef.current = JSON.stringify({
      themeMode: hydratedPrefs.themeMode,
      use24h: hydratedPrefs.use24h,
      largeText: hydratedPrefs.largeText,
      adhanTrackId: hydratedPrefs.adhanTrackId,
      kahfReminderOn: hydratedPrefs.kahfReminderOn,
    });
    clearHydratedPrefs();
    window.setTimeout(() => {
      prefsReadyToSyncRef.current = true;
    }, 300);
  }, [hydratedPrefs, clearHydratedPrefs]);

  // Debounced cloud sync when user modifies preferences while signed in
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) {
      prefsReadyToSyncRef.current = false;
      return;
    }
    const snapshot = {
      themeMode: prefs.themeMode,
      use24h: prefs.use24h,
      largeText: prefs.largeText,
      adhanTrackId,
      kahfReminderOn,
    };
    const key = JSON.stringify(snapshot);
    if (!prefsReadyToSyncRef.current) {
      lastSyncedPrefsKeyRef.current = key;
      prefsReadyToSyncRef.current = true;
      return;
    }
    if (key === lastSyncedPrefsKeyRef.current) return;
    lastSyncedPrefsKeyRef.current = key;

    if (prefsSyncTimerRef.current !== null) {
      window.clearTimeout(prefsSyncTimerRef.current);
    }
    const uid = user.uid;
    prefsSyncTimerRef.current = window.setTimeout(() => {
      void syncPreferencesToCloud(uid, snapshot);
    }, 1500);
    return () => {
      if (prefsSyncTimerRef.current !== null) {
        window.clearTimeout(prefsSyncTimerRef.current);
      }
    };
  }, [
    authReady,
    user,
    prefs.themeMode,
    prefs.use24h,
    prefs.largeText,
    adhanTrackId,
    kahfReminderOn,
  ]);

  const detectUserGps = useCallback((silent = false) => {
    if (!('geolocation' in navigator)) {
      if (!silent) {
        setGpsError(
          'GPS is not supported on this device. Please select your city below.',
        );
      }
      return;
    }

    setDetectingGps(true);
    if (!silent) setGpsError(null);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        let resolvedLabel = `GPS (${lat.toFixed(2)}°, ${lng.toFixed(2)}°)`;

        try {
          const res = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`,
          );
          if (res.ok) {
            const data = (await res.json()) as {
              city?: string;
              locality?: string;
              countryName?: string;
            };
            const place = data.city || data.locality;
            if (place && data.countryName) {
              resolvedLabel = `${place}, ${data.countryName}`;
            } else if (place) {
              resolvedLabel = place;
            }
          }
        } catch {
          // Offline fallback keeps coordinate label cleanly
        }

        setLocation({
          label: resolvedLabel,
          latitude: lat,
          longitude: lng,
          source: 'gps',
        });
        setDetectingGps(false);
        setGpsError(null);
      },
      () => {
        setDetectingGps(false);
        if (!silent) {
          setGpsError(
            'Location permission was denied or unavailable. You can choose your city manually below.',
          );
        }
      },
      {enableHighAccuracy: false, timeout: 8000, maximumAge: 300000},
    );
  }, []);

  useEffect(() => {
    try {
      const hasSaved = localStorage.getItem(STORAGE_KEYS.location);
      if (!hasSaved) {
        detectUserGps(true);
      }
    } catch {
      detectUserGps(true);
    }
  }, [detectUserGps]);

  const calendar = useMemo(() => getCalendarDates(now), [now]);
  const liveClock = useMemo(
    () => formatLiveClock(now, prefs.use24h),
    [now, prefs.use24h],
  );
  const prayers = useMemo(
    () => computeDailyPrayers(now, location, calcMethod, prefs.use24h),
    [now, location, calcMethod, prefs.use24h],
  );

  const qibla = useMemo(
    () => computeQiblaBearing(location.latitude, location.longitude),
    [location.latitude, location.longitude],
  );

  const ramadanStatus = useMemo(() => getRamadanStatus(now), [now]);

  // Sync prayer alert toggle if updated inside FastingRemindersTool
  useEffect(() => {
    try {
      const saved = localStorage.getItem(ALERT_KEYS.prayerReminders) === 'true';
      if (saved !== prayerRemindersOn) setPrayerRemindersOn(saved);
    } catch {
      // Ignore storage error
    }
  }, [activeTab, activeMoreTool, prayerRemindersOn]);

  const todayDateKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

  // Keep native Android offline AlarmManager notifications synced (works offline & when closed!)
  useEffect(() => {
    void syncNativeScheduledAlerts({
      location,
      calcMethod,
      use24h: prefs.use24h,
      prayerRemindersOn,
      adhanSoundOn,
      adhanTrackId,
      kahfReminderOn,
    });
  }, [
    adhanSoundOn,
    adhanTrackId,
    calcMethod,
    kahfReminderOn,
    location,
    prayerRemindersOn,
    prefs.use24h,
    todayDateKey,
  ]);

  // Refresh clock immediately when returning from background on Android
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    const listenerPromise = CapApp.addListener('appStateChange', ({isActive}) => {
      if (isActive) {
        setNow(new Date());
      }
    });
    return () => {
      void listenerPromise.then((handle) => handle.remove());
    };
  }, []);

  // In-app Prayer Time Banner + Adhan Audio Alert while app is open
  useEffect(() => {
    let enabled = prayerRemindersOn;
    try {
      enabled = localStorage.getItem(ALERT_KEYS.prayerReminders) === 'true';
    } catch {
      // Fallback to state
    }
    if (!enabled) return;

    const nowMs = now.getTime();
    const matching = prayers.entries.find((entry) => {
      if (entry.id === 'sunrise') return false;
      const diffMs = nowMs - entry.time.getTime();
      return diffMs >= 0 && diffMs < 15_000;
    });

    if (!matching) return;
    const key = `${todayDateKey}:${matching.id}`;
    if (lastNotifiedPrayerRef.current === key || hasPrayerNotified(key)) return;
    lastNotifiedPrayerRef.current = key;
    markPrayerNotified(key);

    setActiveAdhanAlert({name: matching.name, time: matching.formattedTime});

    if (!Capacitor.isNativePlatform()) {
      if (adhanSoundOn) {
        void playAdhan(adhanTrackId);
      }

      if (
        typeof Notification !== 'undefined' &&
        Notification.permission === 'granted'
      ) {
        try {
          new Notification(`Lokacin Sallar ${matching.name}`, {
            body:
              location.source === 'default'
                ? `Yanzu lokacin Sallar ${matching.name} (${matching.formattedTime}) ya shiga.`
                : `Yanzu lokacin Sallar ${matching.name} (${matching.formattedTime}) ya shiga a ${location.label}.`,
          });
        } catch {
          // Ignore Notification constructor failures in restricted webviews
        }
      }
    }
  }, [
    adhanSoundOn,
    adhanTrackId,
    location.label,
    location.source,
    now,
    prayerRemindersOn,
    prayers.entries,
    todayDateKey,
  ]);

  // Every Friday Surah al-Kahf Reminder (once per Friday date)
  useEffect(() => {
    if (!kahfReminderOn || now.getDay() !== 5) return; // 5 = Friday (Juma'a)
    const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    try {
      if (localStorage.getItem(ALERT_KEYS.kahfLastSent) === todayKey) return;
      localStorage.setItem(ALERT_KEYS.kahfLastSent, todayKey);
    } catch {
      return;
    }

    setShowKahfBanner(true);

    if (
      typeof Notification !== 'undefined' &&
      Notification.permission === 'granted'
    ) {
      try {
        new Notification('Juma’a Mubarak · Karatun Suratul Kahf', {
          body: '“Wanda ya karanta Suratul Kahf ranar Juma’a, haske zai haskaka masa tsakanin Juma’o’i biyu.” (Al-Hakim & Al-Baihaqi)',
        });
      } catch {
        // Ignore Notification errors
      }
    }
  }, [kahfReminderOn, now]);

  const togglePrayerAlerts = async () => {
    setAlertStatusNote(null);
    if (prayerRemindersOn) {
      setPrayerRemindersOn(false);
      stopAdhan();
      try {
        localStorage.setItem(ALERT_KEYS.prayerReminders, 'false');
      } catch {
        // Ignore storage error
      }
      setAlertStatusNote('Prayer alerts turned off.');
      return;
    }

    if (Capacitor.isNativePlatform()) {
      await requestNativeNotificationPermission();
      setAlertStatusNote('Sanarwar lokutan Sallah da Adhan (offline) tana kunne.');
    } else if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
      try {
        const perm = await Notification.requestPermission();
        if (perm !== 'granted') {
          setAlertStatusNote('In-app Adhan alerts enabled.');
        } else {
          setAlertStatusNote('Prayer alerts and Adhan enabled.');
        }
      } catch {
        setAlertStatusNote('In-app Adhan alerts enabled.');
      }
    } else {
      setAlertStatusNote('Prayer alerts and Adhan enabled.');
    }

    setPrayerRemindersOn(true);
    try {
      localStorage.setItem(ALERT_KEYS.prayerReminders, 'true');
    } catch {
      // Ignore storage error
    }
  };

  const replaySplash = () => {
    setSplashKey((k) => k + 1);
    setShowSplash(true);
  };

  // Persist current Ramadan sub-page with 1-minute TTL so leaving & returning within 60s resumes right there
  const handleSelectRamadanSubPage = (page: RamadanSubPage | null) => {
    if (ramadanSubPage === null && page !== null) {
      saveScroll('ramadan:home');
    } else if (ramadanSubPage !== null) {
      saveScroll(`ramadan:${ramadanSubPage}`);
    }
    setRamadanSubPage(page);
    if (page === null) {
      clearViewState('ramadan:lastSubPage');
      restoreScroll('ramadan:home');
    } else {
      saveViewState('ramadan:lastSubPage', page);
      scrollToTopInstant();
    }
  };

  const navigateToTab = (
    tab: AppTab,
    options?: {restoreDashboardScroll?: boolean; fromMenu?: boolean},
  ) => {
    // Save current tab scroll position (1-minute TTL) before leaving
    if (activeTab === 'dashboard' && tab !== 'dashboard') {
      saveScroll('tab:dashboard');
    } else if (activeTab === 'ramadan' && tab !== 'ramadan') {
      if (ramadanSubPage) {
        saveScroll(`ramadan:${ramadanSubPage}`);
        saveViewState('ramadan:lastSubPage', ramadanSubPage);
      } else {
        saveScroll('ramadan:home');
      }
    } else if (activeTab !== tab) {
      saveScroll(`tab:${activeTab}`);
    }

    if (!options?.fromMenu) {
      setOpenedFromMenu(false);
      setMenuReturnItemId(null);
    }
    if (tab === 'hadith') {
      setHadithOrigin(options?.fromMenu ? 'menu' : 'dashboard');
    }
    if (tab === 'hayatuka') {
      setHayatukaOrigin(options?.fromMenu ? 'menu' : 'more');
    }
    setNavDir(options?.restoreDashboardScroll ? 'back' : 'forward');
    setActiveTab(tab);

    // Restore 1-minute fresh sub-page state when returning to Ramadan Hub
    if (tab === 'ramadan') {
      const freshSub = getFreshViewState<RamadanSubPage>('ramadan:lastSubPage');
      if (freshSub) {
        setRamadanSubPage(freshSub);
        restoreScroll(`ramadan:${freshSub}`);
      } else {
        setRamadanSubPage(null);
        restoreScroll('ramadan:home');
      }
      return;
    }

    if (tab !== 'quran') setSelectedSurahNumber(null);
    if (tab !== 'hadith') setSelectedHadithNumber(null);
    if (tab !== 'adhkar') setSelectedChapterId(null);
    if (tab !== 'hayatuka') setSelectedHayatukaSectionId(null);
    if (tab !== 'settings') setSettingsSubView(null);
    if (tab !== 'more') {
      setSelectedMoreTopic(null);
      setSelectedCurriculumLessonId(null);
      setIsQaOpen(false);
      setSelectedQaId(null);
      setActiveMoreTool(null);
      setQuickOrigin('more');
    }
    if (tab === 'dashboard' && options?.restoreDashboardScroll) {
      restoreScroll('tab:dashboard');
    } else if (tab === 'dashboard') {
      scrollToTopInstant();
    } else {
      restoreScroll(`tab:${tab}`);
    }
  };

  const openQuickToolFromDashboard = (
    tool: MoreToolId,
    origin: 'dashboard' | 'menu' = 'dashboard',
  ) => {
    saveScroll('tab:dashboard');
    setNavDir('forward');
    setSelectedMoreTopic(null);
    setSelectedCurriculumLessonId(null);
    setIsQaOpen(false);
    setSelectedQaId(null);
    setQuickOrigin(origin);
    setOpenedFromMenu(origin === 'menu');
    setActiveMoreTool(tool);
    setActiveTab('more');
    scrollToTopInstant();
  };

  const openQaFromDashboard = (origin: 'dashboard' | 'menu' = 'dashboard') => {
    saveScroll('tab:dashboard');
    setNavDir('forward');
    setSelectedMoreTopic(null);
    setSelectedCurriculumLessonId(null);
    setActiveMoreTool(null);
    setQuickOrigin(origin);
    setOpenedFromMenu(origin === 'menu');
    setIsQaOpen(true);
    setSelectedQaId(null);
    setActiveTab('more');
    scrollToTopInstant();
  };

  const returnToMenuDrawer = () => {
    setNavDir('back');
    setActiveTab('dashboard');
    setSelectedSurahNumber(null);
    setSelectedHadithNumber(null);
    setSelectedChapterId(null);
    setSelectedHayatukaSectionId(null);
    setSelectedMoreTopic(null);
    setSelectedCurriculumLessonId(null);
    setIsQaOpen(false);
    setSelectedQaId(null);
    setActiveMoreTool(null);
    setSettingsSubView(null);
    setQuickOrigin('more');
    setOpenedFromMenu(false);
    restoreScroll('tab:dashboard');
    setIsMenuOpen(true);
  };

  const handleDrawerNavigate = (
    dest: DrawerDestination,
    itemId: string,
    scrollTop: number,
  ) => {
    menuScrollTopRef.current = scrollTop;
    if (dest.type === 'replay') {
      replaySplash();
      return;
    }
    if (dest.type === 'continue-reading') {
      if (lastRead) {
        setOpenedFromMenu(true);
        setMenuReturnItemId(itemId);
        handleOpenBookmark(lastRead);
      }
      return;
    }
    if (dest.type === 'tab' && dest.tab === 'dashboard') {
      setOpenedFromMenu(false);
      setMenuReturnItemId(null);
      navigateToTab('dashboard');
      return;
    }
    setOpenedFromMenu(true);
    setMenuReturnItemId(itemId);
    if (dest.type === 'tool') {
      openQuickToolFromDashboard(dest.tool, 'menu');
      return;
    }
    if (dest.type === 'qa') {
      openQaFromDashboard('menu');
      return;
    }
    navigateToTab(dest.tab, {fromMenu: true});
  };

  const handleOpenBookmark = (entry: BookmarkEntry) => {
    setNavDir('forward');
    setActiveMoreTool(null);
    if (entry.kind === 'quran') {
      setActiveTab('quran');
      setSelectedSurahNumber(Number(entry.targetId));
    } else if (entry.kind === 'hadith') {
      setActiveTab('hadith');
      setSelectedHadithNumber(Number(entry.targetId));
    } else if (entry.kind === 'adhkar') {
      setActiveTab('adhkar');
      setSelectedChapterId(entry.targetId);
    } else if (entry.kind === 'hayatuka') {
      setActiveTab('hayatuka');
      setSelectedHayatukaSectionId(entry.targetId);
    } else if (entry.kind === 'lesson' && entry.moduleId) {
      setActiveTab('more');
      setIsQaOpen(false);
      setSelectedQaId(null);
      setSelectedMoreTopic(entry.moduleId);
      setSelectedCurriculumLessonId(entry.targetId);
    } else if (entry.kind === 'qa') {
      setActiveTab('more');
      setSelectedMoreTopic(null);
      setSelectedCurriculumLessonId(null);
      setIsQaOpen(true);
      setSelectedQaId(entry.targetId);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const canGoBack = activeTab !== 'dashboard';

  const handleStickyBack = () => {
    if (activeTab === 'ramadan' && ramadanSubPage !== null) {
      handleSelectRamadanSubPage(null);
      return;
    }
    if (activeTab === 'quran' && selectedSurahNumber !== null) {
      setSelectedSurahNumber(null);
      return;
    }
    if (activeTab === 'hadith' && selectedHadithNumber !== null) {
      setSelectedHadithNumber(null);
      return;
    }
    if (activeTab === 'hadith' && hadithOrigin === 'more') {
      setHadithOrigin('dashboard');
      setNavDir('back');
      setActiveTab('more');
      restoreScroll('more:home');
      return;
    }
    if (activeTab === 'adhkar' && selectedChapterId !== null) {
      setSelectedChapterId(null);
      return;
    }
    if (activeTab === 'hayatuka' && selectedHayatukaSectionId !== null) {
      setSelectedHayatukaSectionId(null);
      return;
    }
    if (activeTab === 'hayatuka' && hayatukaOrigin === 'more') {
      setHayatukaOrigin('dashboard');
      setNavDir('back');
      setActiveTab('more');
      restoreScroll('more:home');
      return;
    }
    if (activeTab === 'more') {
      if (activeMoreTool !== null) {
        if (quickOrigin === 'menu') {
          returnToMenuDrawer();
          return;
        }
        if (quickOrigin === 'dashboard') {
          setQuickOrigin('more');
          setActiveMoreTool(null);
          navigateToTab('dashboard', {restoreDashboardScroll: true});
          return;
        }
        setActiveMoreTool(null);
        return;
      }
      if (isQaOpen && selectedQaId !== null) {
        setSelectedQaId(null);
        return;
      }
      if (isQaOpen) {
        if (quickOrigin === 'menu') {
          returnToMenuDrawer();
          return;
        }
        if (quickOrigin === 'dashboard') {
          setQuickOrigin('more');
          setIsQaOpen(false);
          setSelectedQaId(null);
          navigateToTab('dashboard', {restoreDashboardScroll: true});
          return;
        }
        setIsQaOpen(false);
        setSelectedQaId(null);
        return;
      }
      if (selectedMoreTopic !== null && selectedCurriculumLessonId !== null) {
        setSelectedCurriculumLessonId(null);
        return;
      }
      if (selectedMoreTopic !== null) {
        setSelectedMoreTopic(null);
        setSelectedCurriculumLessonId(null);
        return;
      }
    }
    if (activeTab === 'settings' && settingsSubView !== null) {
      setNavDir('back');
      setSettingsSubView(null);
      restoreScroll('settings:main');
      return;
    }
    if (openedFromMenu) {
      returnToMenuDrawer();
      return;
    }
    navigateToTab('dashboard', {restoreDashboardScroll: true});
  };

  const hasNestedView = canGoBack || isMenuOpen || isLocationModalOpen;
  const hasNestedViewRef = useRef(hasNestedView);
  const hasBackGuardRef = useRef(false);
  const ignoringPopRef = useRef(false);
  const hardwareBackHandlerRef = useRef<() => void>(() => {});

  hasNestedViewRef.current = hasNestedView;

  hardwareBackHandlerRef.current = () => {
    if (isLocationModalOpen) {
      setIsLocationModalOpen(false);
      return;
    }
    if (isMenuOpen) {
      setIsMenuOpen(false);
      return;
    }
    if (canGoBack) {
      handleStickyBack();
    }
  };

  useEffect(() => {
    if (Capacitor.isNativePlatform()) {
      const listenerPromise = CapApp.addListener('backButton', () => {
        if (hasNestedViewRef.current) {
          hardwareBackHandlerRef.current();
        } else {
          void CapApp.exitApp();
        }
      });
      return () => {
        void listenerPromise.then((handle) => handle.remove());
      };
    }

    const onPopState = () => {
      if (ignoringPopRef.current) {
        ignoringPopRef.current = false;
        return;
      }
      hasBackGuardRef.current = false;
      hardwareBackHandlerRef.current();
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (Capacitor.isNativePlatform()) return;
    if (hasNestedView && !hasBackGuardRef.current) {
      hasBackGuardRef.current = true;
      window.history.pushState({dalibinBackGuard: true}, '');
    } else if (!hasNestedView && hasBackGuardRef.current) {
      hasBackGuardRef.current = false;
      ignoringPopRef.current = true;
      window.history.back();
    }
  });

  const headerContext = useMemo(() => {
    const rootBackLabel = openedFromMenu ? 'Menu' : 'Dashboard';
    if (activeTab === 'prayers') {
      return {backLabel: rootBackLabel, title: 'Prayer Times'};
    }
    if (activeTab === 'ramadan') {
      if (ramadanSubPage !== null) {
        return {
          backLabel: 'Ramadan Hub',
          title: RAMADAN_SUBPAGE_TITLES[ramadanSubPage],
        };
      }
      return {backLabel: rootBackLabel, title: 'Ramadan Hub'};
    }
    if (activeTab === 'quran') {
      if (selectedSurahNumber !== null) {
        const surah = ALL_SURAHS.find((s) => s.number === selectedSurahNumber);
        return {
          backLabel: 'All Surahs',
          title: surah ? surah.englishName : 'Surah',
        };
      }
      return {backLabel: rootBackLabel, title: 'The Noble Qur’an'};
    }
    if (activeTab === 'hadith') {
      if (selectedHadithNumber !== null) {
        const h = ARBAUN_HADITHS.find((x) => x.number === selectedHadithNumber);
        return {
          backLabel: 'All Hadiths',
          title: h ? `Hadith ${h.number}` : 'Hadith',
        };
      }
      return {
        backLabel: hadithOrigin === 'more' ? 'More Features' : rootBackLabel,
        title: '40 Hadith Nawawi',
      };
    }
    if (activeTab === 'adhkar') {
      if (selectedChapterId !== null) {
        const ch = HISN_CHAPTERS.find((c) => c.id === selectedChapterId);
        return {
          backLabel: 'All Chapters',
          title: ch ? getShortAdhkarTitle(ch.number, ch.hausaTitle) : 'Adhkar',
        };
      }
      return {backLabel: rootBackLabel, title: 'Adhkar · Hisn al-Muslim'};
    }
    if (activeTab === 'hayatuka') {
      if (selectedHayatukaSectionId !== null) {
        const sec = HAYATUKA_SECTIONS.find(
          (s) => s.id === selectedHayatukaSectionId,
        );
        return {
          backLabel: 'Contents',
          title: sec ? sec.title : 'Hayatuka Ya Ghulam',
        };
      }
      return {
        backLabel: hayatukaOrigin === 'more' ? 'More Features' : rootBackLabel,
        title: 'Hayatuka Ya Ghulam',
      };
    }
    if (activeTab === 'names') {
      return {backLabel: rootBackLabel, title: 'Asma’ul Husna · 99 Names'};
    }
    if (activeTab === 'hifz') {
      return {backLabel: rootBackLabel, title: 'Hifz Tracker'};
    }
    if (activeTab === 'qibla') {
      return {backLabel: rootBackLabel, title: 'Qibla Compass'};
    }
    if (activeTab === 'more') {
      if (activeMoreTool !== null) {
        const toolTitles: Record<MoreToolId, string> = {
          tasbih: 'Tasbih Counter',
          zakat: 'Zakat Calculator',
          qibla: 'Live Qibla Compass',
          fasting: 'Sunnah Fasting',
          bookmarks: 'Bookmarks',
        };
        return {
          backLabel:
            quickOrigin === 'menu'
              ? 'Menu'
              : quickOrigin === 'dashboard'
                ? 'Dashboard'
                : 'More Features',
          title: toolTitles[activeMoreTool],
        };
      }
      if (isQaOpen && selectedQaId !== null) {
        const qa = QA_ITEMS.find((x) => x.id === selectedQaId);
        return {
          backLabel: 'Q&A / Fatawa',
          title: qa ? `Question ${qa.number}` : 'Question',
        };
      }
      if (isQaOpen) {
        return {
          backLabel:
            quickOrigin === 'menu'
              ? 'Menu'
              : quickOrigin === 'dashboard'
                ? 'Dashboard'
                : 'More Features',
          title: 'Q&A / Fatawa',
        };
      }
      if (selectedMoreTopic !== null && selectedCurriculumLessonId !== null) {
        const lessonMap: Record<LearningModuleId, typeof TAUHIDI_LESSONS> = {
          tauhidi: TAUHIDI_LESSONS,
          tarihi: TARIHI_LESSONS,
          tajweedi: TAJWEEDI_LESSONS,
          arabic: ARABIC_LESSONS,
        };
        const mod = LEARNING_MODULES.find((m) => m.id === selectedMoreTopic);
        const lesson = lessonMap[selectedMoreTopic].find(
          (l) => l.id === selectedCurriculumLessonId,
        );
        const topicLabel = mod ? mod.title : 'Module';
        return {
          backLabel: topicLabel,
          title: lesson ? `Lesson ${lesson.number}` : topicLabel,
        };
      }
      if (selectedMoreTopic !== null) {
        const mod = LEARNING_MODULES.find((m) => m.id === selectedMoreTopic);
        return {
          backLabel: 'More Features',
          title: mod ? mod.title : 'Learning Module',
        };
      }
      return {backLabel: rootBackLabel, title: 'More Features'};
    }
    if (activeTab === 'settings') {
      if (settingsSubView === 'calendar') {
        return {backLabel: 'Settings', title: 'Islamic Calendar'};
      }
      if (settingsSubView === 'about') {
        return {backLabel: 'Settings', title: 'About App'};
      }
      if (settingsSubView === 'privacy') {
        return {backLabel: 'Settings', title: 'Privacy Policy'};
      }
      if (settingsSubView === 'terms') {
        return {backLabel: 'Settings', title: 'Terms of Use'};
      }
      return {backLabel: rootBackLabel, title: 'Settings'};
    }
    return {backLabel: '', title: 'Ɗalibin Sunnah'};
  }, [
    activeMoreTool,
    activeTab,
    hadithOrigin,
    hayatukaOrigin,
    isQaOpen,
    openedFromMenu,
    quickOrigin,
    ramadanSubPage,
    selectedChapterId,
    selectedCurriculumLessonId,
    selectedHadithNumber,
    selectedHayatukaSectionId,
    selectedMoreTopic,
    selectedQaId,
    selectedSurahNumber,
    settingsSubView,
  ]);

  const isViewingActiveSurah =
    activeTab === 'quran' &&
    activeTrack !== null &&
    selectedSurahNumber === activeTrack.surahNumber;
  const showMiniPlayer =
    activeTrack !== null && (!isViewingActiveSurah || !isSurahAudioBarVisible);

  const desktopNavItems: {id: AppTab; label: string; icon: React.ReactNode}[] = [
    {id: 'dashboard', label: 'Home', icon: <Home className="h-5 w-5" />},
    {id: 'prayers', label: 'Prayers', icon: <Clock className="h-5 w-5" />},
    {id: 'ramadan', label: 'Ramadan Hub', icon: <Moon className="h-5 w-5" />},
    {id: 'quran', label: 'Qur’an', icon: <BookOpen className="h-5 w-5" />},
    {id: 'hadith', label: '40 Hadith', icon: <BookMarked className="h-5 w-5" />},
    {id: 'adhkar', label: 'Adhkar', icon: <Sparkles className="h-5 w-5" />},
    {id: 'names', label: '99 Names', icon: <Sparkles className="h-5 w-5" />},
    {id: 'hifz', label: 'Hifz Tracker', icon: <BookMarked className="h-5 w-5" />},
    {id: 'qibla', label: 'Qibla Compass', icon: <Compass className="h-5 w-5" />},
    {
      id: 'hayatuka',
      label: 'Hayatuka Ya Ghulam',
      icon: <Feather className="h-5 w-5" />,
    },
    {id: 'more', label: 'More Features', icon: <Grid2x2 className="h-5 w-5" />},
    {id: 'settings', label: 'Settings', icon: <Settings className="h-5 w-5" />},
  ];

  // Mobile Bottom Dock: 5 core slots (Home, 99 Names, Hifz, Qibla, Settings)
  const mobileDockSlots: Array<{
    id: string;
    label: string;
    icon: React.ReactNode;
    active: boolean;
    onPress: () => void;
  } | null> = [
    {
      id: 'dashboard',
      label: 'Home',
      icon: <Home className="h-5 w-5" />,
      active: activeTab === 'dashboard',
      onPress: () => navigateToTab('dashboard'),
    },
    {
      id: 'names',
      label: '99 Names',
      icon: <Sparkles className="h-5 w-5" />,
      active: false,
      onPress: () => navigateToTab('names'),
    },
    {
      id: 'hifz',
      label: 'Hifz',
      icon: <BookMarked className="h-5 w-5" />,
      active: false,
      onPress: () => navigateToTab('hifz'),
    },
    {
      id: 'qibla',
      label: 'Qibla',
      icon: <Compass className="h-5 w-5" />,
      active: false,
      onPress: () => navigateToTab('qibla'),
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: <Settings className="h-5 w-5" />,
      active: false,
      onPress: () => navigateToTab('settings'),
    },
  ];

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F6F8FC] dark:bg-[#050D1E] text-[#0A1931] dark:text-slate-100 transition-colors duration-200">
      {showSplash && (
        <SplashScreen
          key={splashKey}
          durationMs={prefs.splashDurationMs}
          onComplete={() => setShowSplash(false)}
        />
      )}

      <div className="flex min-h-screen">
        {/* Desktop Navigation Rail */}
        <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-[#081732] dark:bg-[#071229] text-white border-r border-[#16356B]/60">
          <div className="flex items-center gap-3 px-6 py-6 border-b border-white/10">
            <BrandEmblem size={40} />
            <span className="font-display text-2xl font-bold tracking-tight text-white whitespace-nowrap">
              Ɗalibin Sunnah
            </span>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-1.5" aria-label="Primary Navigation">
            {desktopNavItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateToTab(item.id)}
                  className={`w-full min-h-[44px] flex items-center gap-3 px-4 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-[#C9A227] text-[#061126] font-semibold shadow-sm'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {lastRead && (
            <div className="px-4 pb-5">
              <button
                type="button"
                onClick={() => handleOpenBookmark(lastRead)}
                className="w-full text-left rounded-xl bg-[#0E244D] p-3 border border-[#C9A227]/45 hover:border-[#C9A227] flex items-center justify-between gap-2 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#C9A227] text-[#061126]">
                    <BookOpen className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-[#F3DC94]">
                      Continue Reading
                    </div>
                    <div className="text-xs font-bold text-white truncate">
                      {lastRead.title}
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#F3DC94]" />
              </button>
            </div>
          )}
        </aside>

        {/* Main Content Column */}
        <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
          {/* Sticky Top Bar (Always pinned on Mobile; pinned on Desktop whenever inside sub-views) */}
          <header
            className={`sticky top-0 z-30 pt-safe bg-[#081732] dark:bg-[#071229] text-white border-b border-[#16356B]/80 ${
              canGoBack ? 'block' : 'block lg:hidden'
            }`}
          >
            <div className="flex h-12 w-full items-center justify-between px-3 sm:px-6">
              {canGoBack ? (
                <>
                  <button
                    type="button"
                    onClick={handleStickyBack}
                    aria-label={`Back to ${headerContext.backLabel}`}
                    className="min-h-[44px] px-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F3DC94] hover:text-white active:scale-95 transition-all whitespace-nowrap shrink-0"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>{headerContext.backLabel}</span>
                  </button>

                  <span className="text-sm font-semibold text-white truncate px-2">
                    {headerContext.title}
                  </span>

                  <div className="w-16 shrink-0" aria-hidden="true" />
                </>
              ) : (
                <div className="flex items-center gap-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => {
                      menuScrollTopRef.current = 0;
                      setMenuReturnItemId(null);
                      setIsMenuOpen(true);
                    }}
                    aria-label="Open menu"
                    className="min-h-[44px] min-w-[44px] -ml-1.5 inline-flex items-center justify-center rounded-xl text-[#F3DC94] hover:bg-white/10 active:scale-95 transition-all shrink-0"
                  >
                    <Menu className="h-5 w-5" />
                  </button>
                  <BrandEmblem size={24} />
                  <span className="font-display text-lg font-bold tracking-tight text-white truncate ml-1">
                    Ɗalibin Sunnah
                  </span>
                </div>
              )}
            </div>
          </header>

          <main
            className="flex-1 mx-auto w-full max-w-4xl px-3.5 sm:px-6 lg:px-8 pt-3.5 lg:py-8 pb-4"
          >
            {activeTab === 'dashboard' && (
              <div
                key="dashboard"
                className={`${
                  navDir === 'back' ? 'animate-view-back' : 'animate-view-in'
                } space-y-2.5 sm:space-y-3`}
              >
                {/* 1. Compact Top Card: Islamic Calendar, Gregorian Calendar & Live Time */}
                <section
                  aria-label="Islamic Calendar, Gregorian Date, and Live Time"
                  className="animate-card-enter relative overflow-hidden rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] text-white shadow-sm border border-transparent dark:border-[#1B3566]"
                >
                  <img
                    src="/src/assets/images/dalibin_hero_arch_1797585420532.jpg"
                    alt="Deep midnight blue Islamic architectural archway with gold lattice"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover object-center opacity-40"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-[#061126]/95 via-[#081732]/90 to-[#0E244D]/82"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 p-3.5 sm:p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2.5">
                      <div className="min-w-0">
                        <h1 className="font-display text-base sm:text-lg font-bold tracking-tight text-white">
                          {calendar.hijriDate}
                        </h1>
                      </div>

                      <button
                        type="button"
                        onClick={() => setIsLocationModalOpen(true)}
                        className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 px-2.5 text-[11px] font-medium text-white active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                      >
                        <MapPin className="h-3 w-3 text-[#E2C15A]" />
                        <span className="max-w-[115px] sm:max-w-[170px] truncate">
                          {location.label}
                        </span>
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2.5 border-t border-white/12 pt-2.5">
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-300 min-w-0">
                        <Calendar className="h-3 w-3 text-[#E2C15A]/80 shrink-0" />
                        <span className="truncate">{calendar.gregorianDate}</span>
                      </div>

                      <div className="flex items-baseline gap-1 tabular-nums shrink-0">
                        <span className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                          {liveClock.timePart}
                        </span>
                        <span className="text-[11px] font-semibold text-[#F3DC94]">
                          {liveClock.periodPart}
                        </span>
                      </div>
                    </div>
                  </div>
                </section>

                {/* 2. Compact Prayer Times & Next Prayer Button */}
                <button
                  type="button"
                  onClick={() => navigateToTab('prayers')}
                  style={{animationDelay: '20ms'}}
                  className="animate-card-enter soft-card group w-full text-left rounded-2xl bg-white dark:bg-[#0A1935] p-3 sm:p-3.5 border border-slate-200/85 dark:border-[#1A3361] hover:border-[#C9A227] shadow-xs flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#081732] dark:bg-[#153166] text-[#F3DC94] group-hover:scale-105 transition-transform">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-sm font-bold text-[#081732] dark:text-white">
                        Prayer Times
                      </h2>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 truncate tabular-nums">
                        Next:{' '}
                        <span className="font-semibold text-[#9A7815] dark:text-[#E2C15A]">
                          {prayers.nextPrayerName}
                        </span>{' '}
                        · {prayers.nextPrayerFormatted} ({prayers.countdownText})
                      </p>
                    </div>
                  </div>

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F6F8FC] dark:bg-[#112752] text-[#081732] dark:text-[#F3DC94] group-hover:bg-[#081732] group-hover:text-[#F3DC94] transition-colors">
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </button>

                {/* 3. Side-by-Side 2x2 Grid: Qur'an | 40 Hadith Nawawi, Adhkar | Ramadan Hub (Uniform colors!) */}
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => navigateToTab('quran')}
                    style={{animationDelay: '25ms'}}
                    className="animate-card-enter soft-card group text-left rounded-2xl bg-white dark:bg-[#0A1935] p-3.5 border border-slate-200/85 dark:border-[#1A3361] hover:border-[#C9A227] shadow-xs flex flex-col justify-between gap-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#081732] dark:bg-[#153166] text-[#F3DC94] group-hover:scale-105 transition-transform">
                        <BookOpen className="h-4 w-4" />
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#9A7815] dark:group-hover:text-[#E2C15A] group-hover:translate-x-0.5 transition-all shrink-0" />
                    </div>

                    <h2 className="text-sm font-bold text-[#081732] dark:text-white leading-snug">
                      The Noble Qur’an
                    </h2>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateToTab('hadith')}
                    style={{animationDelay: '45ms'}}
                    className="animate-card-enter soft-card group text-left rounded-2xl bg-white dark:bg-[#0A1935] p-3.5 border border-slate-200/85 dark:border-[#1A3361] hover:border-[#C9A227] shadow-xs flex flex-col justify-between gap-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#081732] dark:bg-[#153166] text-[#F3DC94] group-hover:scale-105 transition-transform">
                        <BookMarked className="h-4 w-4" />
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#9A7815] dark:group-hover:text-[#E2C15A] group-hover:translate-x-0.5 transition-all shrink-0" />
                    </div>

                    <h2 className="text-sm font-bold text-[#081732] dark:text-white leading-snug truncate">
                      40 Hadith Nawawi
                    </h2>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateToTab('adhkar')}
                    style={{animationDelay: '65ms'}}
                    className="animate-card-enter soft-card group text-left rounded-2xl bg-white dark:bg-[#0A1935] p-3.5 border border-slate-200/85 dark:border-[#1A3361] hover:border-[#C9A227] shadow-xs flex flex-col justify-between gap-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#081732] dark:bg-[#153166] text-[#F3DC94] group-hover:scale-105 transition-transform">
                        <Sparkles className="h-4 w-4" />
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#9A7815] dark:group-hover:text-[#E2C15A] group-hover:translate-x-0.5 transition-all shrink-0" />
                    </div>

                    <h2 className="text-sm font-bold text-[#081732] dark:text-white leading-snug">
                      Adhkar
                    </h2>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateToTab('ramadan')}
                    style={{animationDelay: '85ms'}}
                    className="animate-card-enter soft-card group text-left rounded-2xl bg-white dark:bg-[#0A1935] p-3.5 border border-slate-200/85 dark:border-[#1A3361] hover:border-[#C9A227] shadow-xs flex flex-col justify-between gap-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#081732] dark:bg-[#153166] text-[#F3DC94] group-hover:scale-105 transition-transform">
                        <Moon className="h-4 w-4" />
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#9A7815] dark:group-hover:text-[#E2C15A] group-hover:translate-x-0.5 transition-all shrink-0" />
                    </div>

                    <h2 className="text-sm font-bold text-[#081732] dark:text-white leading-snug truncate">
                      Ramadan Hub
                    </h2>
                  </button>
                </div>

                {/* 4. More Features Button */}
                <button
                  type="button"
                  onClick={() => navigateToTab('more')}
                  style={{animationDelay: '105ms'}}
                  className="animate-card-enter soft-card group w-full text-left rounded-2xl bg-white dark:bg-[#0A1935] p-3 sm:p-3.5 border border-slate-200/85 dark:border-[#1A3361] hover:border-[#C9A227] shadow-xs flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#081732] dark:bg-[#153166] text-[#F3DC94] group-hover:scale-105 transition-transform">
                      <Grid2x2 className="h-4 w-4" />
                    </div>
                    <h2 className="text-sm font-bold text-[#081732] dark:text-white truncate">
                      More Features
                    </h2>
                  </div>

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F6F8FC] dark:bg-[#112752] text-[#081732] dark:text-[#F3DC94] group-hover:bg-[#081732] group-hover:text-[#F3DC94] transition-colors">
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </button>

                {/* 5. Featured Hadith Card — complete translation with crisp spacing */}
                <section
                  aria-label="Hadisi na Ranar"
                  style={{animationDelay: '120ms'}}
                  className="animate-card-enter relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#081732] via-[#0B1F42] to-[#0E244D] p-4 sm:p-5 text-white border border-[#C9A227]/35 shadow-sm"
                >
                  <div
                    className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#C9A227]/12 blur-2xl"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 space-y-2.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-semibold tracking-wide text-[#E2C15A]">
                        Hadisi mai Girma
                      </span>
                      <ShareButton
                        variant="dark"
                        title="Hadisi · Sahihul Bukhari (5027)"
                        text={`خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ\n\n«Mafifici a cikin ku shi ne wanda ya koyi Alƙur’ani kuma ya koyar da shi.»\n\n— Manzon Allah (ﷺ), Sahihul Bukhari (5027)`}
                      />
                    </div>

                    <p
                      dir="rtl"
                      className="text-center text-xl sm:text-2xl font-normal leading-[1.9] text-[#F3DC94]"
                    >
                      خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ
                    </p>

                    <div className="mx-auto h-[1px] w-16 bg-gradient-to-r from-transparent via-[#C9A227]/60 to-transparent" />

                    <p className="font-reading text-center text-[13px] sm:text-sm text-slate-100 leading-relaxed break-words">
                      «Mafifici a cikin ku shi ne wanda ya koyi Alƙur’ani kuma ya koyar da shi.»
                    </p>

                    <p className="text-center text-[11px] font-medium text-[#E2C15A]">
                      Manzon Allah (ﷺ) · Sahihul Bukhari (5027)
                    </p>
                  </div>
                </section>
              </div>
            )}

            {activeTab === 'prayers' && (
              <PrayersView
                prayers={prayers}
                location={location}
                detectingGps={detectingGps}
                onOpenLocationModal={() => setIsLocationModalOpen(true)}
                onDetectGps={() => detectUserGps(false)}
              />
            )}

            {activeTab === 'ramadan' && (
              <RamadanView
                now={now}
                location={location}
                calcMethod={calcMethod}
                use24h={prefs.use24h}
                largeText={prefs.largeText}
                activeSubPage={ramadanSubPage}
                onSelectSubPage={handleSelectRamadanSubPage}
                onOpenLocationModal={() => setIsLocationModalOpen(true)}
              />
            )}

            {activeTab === 'quran' && (
              <QuranView
                largeText={prefs.largeText}
                selectedSurahNumber={selectedSurahNumber}
                onSelectSurahNumber={setSelectedSurahNumber}
                onAudioBarVisibilityChange={setIsSurahAudioBarVisible}
                ayahJumpTarget={ayahJumpTarget}
                onAyahJumpHandled={() => setAyahJumpTarget(null)}
              />
            )}

            {activeTab === 'hadith' && (
              <ArbaunView
                largeText={prefs.largeText}
                selectedHadithNumber={selectedHadithNumber}
                onSelectHadithNumber={setSelectedHadithNumber}
              />
            )}

            {activeTab === 'adhkar' && (
              <AdhkarView
                largeText={prefs.largeText}
                selectedChapterId={selectedChapterId}
                onSelectChapterId={setSelectedChapterId}
              />
            )}

            {activeTab === 'hayatuka' && (
              <HayatukaView
                largeText={prefs.largeText}
                selectedSectionId={selectedHayatukaSectionId}
                onSelectSectionId={setSelectedHayatukaSectionId}
              />
            )}

            {activeTab === 'names' && <AsmaUlHusnaView />}

            {activeTab === 'hifz' && <HifzTrackerView />}

            {activeTab === 'qibla' && (
              <QiblaCompassTool
                location={location}
                onOpenLocationModal={() => setIsLocationModalOpen(true)}
              />
            )}

            {activeTab === 'more' && (
              <MoreView
                location={location}
                largeText={prefs.largeText}
                selectedModuleId={selectedMoreTopic}
                onSelectModuleId={(id) => {
                  setActiveMoreTool(null);
                  setIsQaOpen(false);
                  setSelectedQaId(null);
                  setSelectedMoreTopic(id);
                  setSelectedCurriculumLessonId(null);
                }}
                selectedCurriculumLessonId={selectedCurriculumLessonId}
                onSelectCurriculumLessonId={setSelectedCurriculumLessonId}
                isQaOpen={isQaOpen}
                onSetQaOpen={(open) => {
                  setQuickOrigin('more');
                  setActiveMoreTool(null);
                  setSelectedMoreTopic(null);
                  setSelectedCurriculumLessonId(null);
                  setIsQaOpen(open);
                  if (!open) setSelectedQaId(null);
                }}
                selectedQaId={selectedQaId}
                onSelectQaId={setSelectedQaId}
                activeTool={activeMoreTool}
                onSelectTool={(tool) => {
                  setQuickOrigin('more');
                  setSelectedMoreTopic(null);
                  setSelectedCurriculumLessonId(null);
                  setIsQaOpen(false);
                  setSelectedQaId(null);
                  setActiveMoreTool(tool);
                }}
                onOpenBookmark={handleOpenBookmark}
                onOpenLocationModal={() => setIsLocationModalOpen(true)}
                onOpenHayatuka={() => {
                  saveScroll('more:home');
                  setHayatukaOrigin('more');
                  setOpenedFromMenu(false);
                  setNavDir('forward');
                  setSelectedHayatukaSectionId(null);
                  setActiveTab('hayatuka');
                  scrollToTopInstant();
                }}
              />
            )}

            {activeTab === 'settings' && settingsSubView === 'calendar' && (
              <HijriCalendarView />
            )}

            {activeTab === 'settings' &&
              (settingsSubView === 'about' ||
                settingsSubView === 'privacy' ||
                settingsSubView === 'terms') && (
                <SettingsDocView kind={settingsSubView} />
              )}

            {activeTab === 'settings' && settingsSubView === null && (
              <div
                key="settings"
                className={`${
                  navDir === 'back' ? 'animate-view-back' : 'animate-view-in'
                } max-w-2xl space-y-3.5`}
              >
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#081732] dark:text-white">
                  Settings
                </h1>

                {/* Gmail Account & Cloud Sync (shown once Android OAuth SHA-1 is ready) */}
                <AccountSyncCard />

                {/* Appearance Theme */}
                <section className="animate-card-enter rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-3 shadow-xs">
                  <h2 className="text-sm sm:text-base font-semibold text-[#081732] dark:text-white">
                    Appearance
                  </h2>

                  <div className="grid grid-cols-3 gap-2 rounded-2xl bg-slate-100 dark:bg-[#061126] p-1.5">
                    {(
                      [
                        {
                          mode: 'light',
                          label: 'Light',
                          icon: <Sun className="h-3.5 w-3.5" />,
                        },
                        {
                          mode: 'dark',
                          label: 'Dark',
                          icon: <Moon className="h-3.5 w-3.5" />,
                        },
                        {
                          mode: 'system',
                          label: 'System',
                          icon: <Smartphone className="h-3.5 w-3.5" />,
                        },
                      ] as {mode: ThemeMode; label: string; icon: React.ReactNode}[]
                    ).map((opt) => {
                      const active = prefs.themeMode === opt.mode;
                      return (
                        <button
                          key={opt.mode}
                          type="button"
                          onClick={() =>
                            setPrefs((p) => ({...p, themeMode: opt.mode}))
                          }
                          className={`tap-press min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl text-xs font-medium whitespace-nowrap ${
                            active
                              ? 'bg-white dark:bg-[#C9A227] text-[#081732] dark:text-[#061126] shadow-xs font-semibold'
                              : 'text-slate-600 dark:text-slate-300 hover:text-[#081732] dark:hover:text-white'
                          }`}
                        >
                          {opt.icon}
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Location */}
                <section style={{animationDelay: '40ms'}} className="animate-card-enter rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] flex items-center justify-between gap-4 shadow-xs">
                  <div className="min-w-0">
                    <h2 className="text-sm sm:text-base font-semibold text-[#081732] dark:text-white">
                      Location
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 truncate">
                      {location.source === 'default'
                        ? 'Tap to use your town’s location'
                        : location.label}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsLocationModalOpen(true)}
                    className="tap-press min-h-[44px] px-4 inline-flex items-center gap-2 rounded-xl bg-[#081732] dark:bg-[#C9A227] text-xs font-medium text-[#F3DC94] dark:text-[#061126] hover:bg-[#0E244D] dark:hover:bg-[#E2C15A] whitespace-nowrap shrink-0"
                  >
                    <MapPin className="h-4 w-4" />
                    <span>Change</span>
                  </button>
                </section>

                {/* Islamic (Hijri) Calendar — Full 12 Months */}
                <section
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    saveScroll('settings:main');
                    setNavDir('forward');
                    setSettingsSubView('calendar');
                    scrollToTopInstant();
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      saveScroll('settings:main');
                      setNavDir('forward');
                      setSettingsSubView('calendar');
                      scrollToTopInstant();
                    }
                  }}
                  className="soft-card group cursor-pointer rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/85 dark:border-[#1A3361] hover:border-[#C9A227] flex items-center justify-between gap-4 shadow-xs"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#081732] dark:bg-[#153166] text-[#F3DC94] group-hover:scale-105 transition-transform">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-sm sm:text-base font-semibold text-[#081732] dark:text-white truncate">
                        Islamic Calendar
                      </h2>
                      <p className="mt-0.5 text-xs font-medium text-[#9A7815] dark:text-[#E2C15A] truncate">
                        {formatHausaHijriDate(now)}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#C9A227] shrink-0" />
                </section>

                {/* Prayer Alerts, Adhan & Friday Surah al-Kahf */}
                <section style={{animationDelay: '80ms'}} className="animate-card-enter rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-3.5 shadow-xs">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-sm sm:text-base font-semibold text-[#081732] dark:text-white">
                      Prayer Alerts
                    </h2>
                    <button
                      type="button"
                      onClick={() => void togglePrayerAlerts()}
                      className={`tap-press min-h-[44px] px-4 inline-flex items-center gap-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 ${
                        prayerRemindersOn
                          ? 'bg-[#081732] dark:bg-[#C9A227] text-[#F3DC94] dark:text-[#061126]'
                          : 'border border-slate-200 dark:border-[#1F3A6D] text-[#081732] dark:text-white hover:border-[#C9A227]'
                      }`}
                    >
                      {prayerRemindersOn ? (
                        <Bell className="h-4 w-4" />
                      ) : (
                        <BellOff className="h-4 w-4 text-slate-400" />
                      )}
                      <span>{prayerRemindersOn ? 'On' : 'Off'}</span>
                    </button>
                  </div>

                  {alertStatusNote && (
                    <p className="text-xs text-[#9A7815] dark:text-[#E2C15A] leading-relaxed">
                      {alertStatusNote}
                    </p>
                  )}

                  <div className="pt-3 border-t border-slate-100 dark:border-[#162D57] space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-[#081732] dark:text-white">
                        Adhan Sound
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const next = !adhanSoundOn;
                          setAdhanSoundOn(next);
                          if (!next) stopAdhan();
                          try {
                            localStorage.setItem(ALERT_KEYS.adhanSound, String(next));
                          } catch {
                            // Ignore storage error
                          }
                        }}
                        className={`tap-press min-h-[44px] px-3.5 inline-flex items-center gap-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 ${
                          adhanSoundOn
                            ? 'bg-[#081732] dark:bg-[#C9A227] text-[#F3DC94] dark:text-[#061126]'
                            : 'border border-slate-200 dark:border-[#1F3A6D] text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {adhanSoundOn ? (
                          <Volume2 className="h-4 w-4" />
                        ) : (
                          <VolumeX className="h-4 w-4" />
                        )}
                        <span>{adhanSoundOn ? 'On' : 'Off'}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {ADHAN_TRACKS.map((track) => {
                        const active = adhanTrackId === track.id;
                        return (
                          <button
                            key={track.id}
                            type="button"
                            onClick={() => {
                              setAdhanTrackId(track.id);
                              try {
                                localStorage.setItem(ALERT_KEYS.adhanTrack, track.id);
                              } catch {
                                // Ignore storage error
                              }
                            }}
                            className={`tap-press min-h-[44px] px-3 rounded-xl border text-center text-xs font-semibold truncate ${
                              active
                                ? 'bg-[#081732] dark:bg-[#C9A227] text-[#F3DC94] dark:text-[#061126] border-[#081732] dark:border-[#C9A227]'
                                : 'bg-[#F6F8FC] dark:bg-[#061126] text-[#081732] dark:text-slate-200 border-slate-200 dark:border-[#1A3361] hover:border-[#C9A227]'
                            }`}
                          >
                            {track.label}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (adhanPlaying) {
                          stopAdhan();
                        } else {
                          void playAdhan(adhanTrackId);
                        }
                      }}
                      className="tap-press min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#C9A227]/60 text-xs font-semibold text-[#081732] dark:text-[#F3DC94] hover:bg-[#C9A227]/10"
                    >
                      {adhanPlaying ? (
                        <>
                          <VolumeX className="h-4 w-4 text-[#C9A227]" />
                          <span>Stop Adhan</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-4 w-4 text-[#C9A227]" />
                          <span>Preview Adhan</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Friday Surah al-Kahf */}
                  <div className="pt-3 border-t border-slate-100 dark:border-[#162D57] flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-[#081732] dark:text-white">
                      Surah al-Kahf (Friday)
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const next = !kahfReminderOn;
                        setKahfReminderOn(next);
                        try {
                          localStorage.setItem(ALERT_KEYS.kahfReminder, String(next));
                        } catch {
                          // Ignore storage error
                        }
                      }}
                      className={`tap-press min-h-[44px] px-3.5 inline-flex items-center gap-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 ${
                        kahfReminderOn
                          ? 'bg-[#081732] dark:bg-[#C9A227] text-[#F3DC94] dark:text-[#061126]'
                          : 'border border-slate-200 dark:border-[#1F3A6D] text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <BookOpen className="h-4 w-4" />
                      <span>{kahfReminderOn ? 'On' : 'Off'}</span>
                    </button>
                  </div>
                </section>

                {/* Share App, Legal (Privacy Policy, Terms, About v1.0.0) & Clear Data */}
                <SettingsLegalAndDataSection
                  onOpenDoc={(kind) => {
                    saveScroll('settings:main');
                    setNavDir('forward');
                    setSettingsSubView(kind);
                    scrollToTopInstant();
                  }}
                  onLocalDataCleared={() => {
                    setPrefs({
                      use24h: false,
                      largeText: false,
                      splashDurationMs: 4500,
                      themeMode: 'system',
                    });
                    setCalcMethod('MuslimWorldLeague');
                    setPrayerRemindersOn(false);
                    setAdhanSoundOn(true);
                    setAdhanTrackId(ADHAN_TRACKS[0].id);
                    setKahfReminderOn(true);
                    setAlertStatusNote(null);
                    stopAdhan();
                  }}
                />

                {/* Official Website (Web & iPhone Install Link) */}
                <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-4 sm:p-5 border border-[#C9A227]/50 flex items-center justify-between gap-4 shadow-sm">
                  <div className="min-w-0">
                    <h2 className="text-sm sm:text-base font-semibold text-white">
                      Official Website
                    </h2>
                    <p className="mt-0.5 text-xs text-[#E2C15A] truncate">
                      Web &amp; iPhone access
                    </p>
                  </div>
                  <a
                    href="https://sadiqusmanoc-beep.github.io/dalibin-sunnah"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tap-press min-h-[44px] px-4 inline-flex items-center gap-2 rounded-xl bg-[#C9A227] text-xs font-bold text-[#061126] hover:bg-[#E2C15A] whitespace-nowrap shrink-0"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Visit Website</span>
                  </a>
                </section>

                {/* Contact Us */}
                <ContactUsCard />
              </div>
            )}

            {/* Guaranteed global bottom clearance spacer so MiniAudioPlayer & Mobile Dock NEVER cover bottom text on ANY view */}
            <div
              aria-hidden="true"
              className="w-full shrink-0"
              style={{
                height:
                  activeTab === 'dashboard'
                    ? showMiniPlayer
                      ? 'calc(144px + max(var(--safe-area-inset-bottom, 0px), env(safe-area-inset-bottom, 0px)))'
                      : 'calc(72px + max(var(--safe-area-inset-bottom, 0px), env(safe-area-inset-bottom, 0px)))'
                    : showMiniPlayer
                      ? 'calc(88px + max(var(--safe-area-inset-bottom, 0px), env(safe-area-inset-bottom, 0px)))'
                      : 'calc(24px + max(var(--safe-area-inset-bottom, 0px), env(safe-area-inset-bottom, 0px)))',
              }}
            />
          </main>
        </div>
      </div>

      {/* Persistent Background Mini Player (always available while away OR scrolling inside active Surah) */}
      {showMiniPlayer && (
        <MiniAudioPlayer
          hasBottomNav={activeTab === 'dashboard'}
          onOpenSurah={(surahNum) => {
            setNavDir('forward');
            setActiveTab('quran');
            setSelectedSurahNumber(surahNum);
            setAyahJumpTarget({
              surahNumber: surahNum,
              currentTime,
              duration,
              token: Date.now(),
            });
          }}
        />
      )}

      {/* Live Adhan Prayer Alert Banner */}
      {activeAdhanAlert && (
        <div
          role="alert"
          className={`fixed top-safe-banner left-3 right-3 sm:left-auto sm:right-6 sm:w-96 z-50 rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] text-white border border-[#C9A227] shadow-2xl p-4 flex items-center justify-between gap-3 ${
            adhanClosing ? 'animate-banner-out' : 'animate-banner-in'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C9A227] text-[#061126]">
              <Volume2 className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#E2C15A]">
                Lokacin Sallah Ya Shiga
              </div>
              <div className="text-sm font-bold text-white truncate">
                {activeAdhanAlert.name} · {activeAdhanAlert.time}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={dismissAdhanBanner}
            aria-label="Stop Adhan and dismiss"
            className="tap-press min-h-[44px] px-3 inline-flex items-center gap-1 rounded-xl bg-white/10 text-xs font-semibold text-[#F3DC94] hover:bg-white/20 shrink-0"
          >
            <X className="h-4 w-4" />
            <span>Close</span>
          </button>
        </div>
      )}

      {/* Friday Surah al-Kahf Reminder Banner */}
      {showKahfBanner && (
        <div
          role="status"
          className={`fixed top-safe-banner left-3 right-3 sm:left-auto sm:right-6 sm:w-96 z-40 rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] text-white border border-[#C9A227] shadow-2xl p-4 space-y-3 ${
            kahfClosing ? 'animate-banner-out' : 'animate-banner-in'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#E2C15A]">
                Juma’a Mubarak · Tunatarwa
              </div>
              <div className="mt-0.5 text-sm font-bold text-white">
                Lokacin Karatun Suratul Kahf
              </div>
              <p className="mt-0.5 text-xs text-slate-300 leading-relaxed">
                “Wanda ya karanta Suratul Kahf (Surah ta 18) ranar Juma’a, haske zai haskaka masa tsakanin Juma’o’i biyu.” — Al-Hakim &amp; Al-Baihaqi
              </p>
            </div>
            <button
              type="button"
              onClick={() => dismissKahfBanner()}
              aria-label="Dismiss reminder"
              className="tap-press min-h-[44px] min-w-[44px] -mt-1 -mr-1 inline-flex items-center justify-center rounded-xl text-slate-300 hover:bg-white/10 shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={() =>
              dismissKahfBanner(() => {
                setActiveTab('quran');
                setSelectedSurahNumber(18);
                scrollToTopInstant();
              })
            }
            className="tap-press min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#C9A227] text-xs font-bold text-[#061126] hover:bg-[#E2C15A]"
          >
            <BookOpen className="h-4 w-4" />
            <span>Read Surah al-Kahf</span>
          </button>
        </div>
      )}

      {/* Mobile Bottom Dock — 5 Core Slots */}
      {activeTab === 'dashboard' && (
        <nav
          aria-label="Quick Actions"
          className="animate-dock-in lg:hidden fixed bottom-0 left-0 right-0 z-40 pb-safe bg-[#081732]/95 dark:bg-[#071229]/95 backdrop-blur-md border-t border-[#16356B]"
        >
          <div className="grid h-14 grid-cols-5 items-center">
            {mobileDockSlots.map((item, idx) =>
              item ? (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.onPress}
                  className={`tap-press min-h-[44px] h-full flex flex-col items-center justify-center gap-0.5 ${
                    item.active
                      ? 'text-[#F3DC94]'
                      : 'text-slate-300/80 hover:text-white'
                  }`}
                >
                  {item.icon}
                  <span className="text-[10px] font-medium tracking-tight whitespace-nowrap">
                    {item.label}
                  </span>
                </button>
              ) : (
                <div key={`empty-${idx}`} aria-hidden="true" className="h-full" />
              ),
            )}
          </div>
        </nav>
      )}

      <MobileMenuDrawer
        isOpen={isMenuOpen}
        activeTab={activeTab}
        lastRead={lastRead}
        initialScrollTop={menuScrollTopRef.current}
        focusItemId={menuReturnItemId}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={handleDrawerNavigate}
      />

      <LocationModal
        isOpen={isLocationModalOpen}
        currentLocation={location}
        calcMethod={calcMethod}
        detectingGps={detectingGps}
        gpsError={gpsError}
        onClose={() => setIsLocationModalOpen(false)}
        onDetectGps={() => detectUserGps(false)}
        onSelectCity={(newLoc) => {
          setLocation(newLoc);
          setGpsError(null);
        }}
        onSelectMethod={setCalcMethod}
      />

      <OfflineIndicator />
    </div>
  );
}

export default function App() {
  return (
    <AudioProvider>
      <AppShell />
    </AudioProvider>
  );
}
