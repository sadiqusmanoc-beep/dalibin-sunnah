import React, {useState} from 'react';
import {
  Check,
  ChevronRight,
  FileText,
  Info,
  Share2,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {useAuth} from '../context/AuthContext';
import {clearLocalBookmarksAndLastRead} from '../utils/bookmarks';
import {BrandEmblem} from './BrandEmblem';
import {SHOW_GMAIL_UI} from '../config/features';

export const APP_VERSION = '2.0.0';

export type SettingsDocKind = 'about' | 'privacy' | 'terms';

interface SettingsDocViewProps {
  kind: SettingsDocKind;
}

export const SettingsDocView: React.FC<SettingsDocViewProps> = ({kind}) => {
  if (kind === 'about') {
    return (
      <div className="animate-view-in max-w-2xl space-y-4">
        <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-transparent dark:border-[#1B3566] shadow-sm">
          <div className="flex items-center gap-4">
            <BrandEmblem size={48} />
            <div className="min-w-0">
              <h1 className="font-display text-2xl font-bold text-white">
                Ɗalibin Sunnah
              </h1>
              <p className="mt-0.5 text-xs font-medium text-[#E2C15A] tabular-nums">
                Version {APP_VERSION}
              </p>
            </div>
          </div>
        </section>

        <article className="rounded-2xl bg-white dark:bg-[#0A1935] p-5 border border-slate-200/85 dark:border-[#1A3361] space-y-4 text-sm leading-relaxed text-[#0A1931] dark:text-slate-200">
          <section className="space-y-1.5">
            <h2 className="font-bold text-[#081732] dark:text-white">
              Mission (Sadaqah Jariyah)
            </h2>
            <p className="text-slate-600 dark:text-slate-300">
              <strong>Ɗalibin Sunnah</strong> is a free, ad-free Islamic
              knowledge and worship companion built as a{' '}
              <em>Sadaqah Jariyah</em> to benefit the Muslim community in Hausa
              and Arabic.
            </p>
          </section>

          <section className="pt-3 border-t border-slate-100 dark:border-[#162D57] space-y-1.5">
            <h2 className="font-bold text-[#081732] dark:text-white">
              What’s Inside
            </h2>
            <p className="text-slate-600 dark:text-slate-300">
              The Noble Qur’an with Hausa translation, 40 Hadith Nawawi, Hisn
              al-Muslim (Adhkar), Asma’ul Husna (99 Names of Allah with offline
              audio), Hifz Tracker, Hayatuka Ya Ghulam, Ramadan Hub, Prayer
              Times, Qibla Compass, Digital Tasbih, Zakat &amp; Zakatul Fitr
              calculators, Islamic Calendar, structured Tawhid, History,
              Tajweed, and Arabic lessons, and Q&amp;A.
            </p>
          </section>

          <section className="pt-3 border-t border-slate-100 dark:border-[#162D57] space-y-1.5">
            <h2 className="font-bold text-[#081732] dark:text-white">
              For iPhone &amp; Web Users
            </h2>
            <p className="text-slate-600 dark:text-slate-300">
              Use Ɗalibin Sunnah for free on iPhone or any computer by opening:{' '}
              <a
                href="https://sadiqusmanoc-beep.github.io/dalibin-sunnah"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#9A7815] dark:text-[#E2C15A] hover:underline break-all"
              >
                sadiqusmanoc-beep.github.io/dalibin-sunnah
              </a>
              . On iPhone Safari, tap <strong>Share</strong> and select{' '}
              <strong>Add to Home Screen</strong>.
            </p>
          </section>

          <p className="pt-3 border-t border-slate-100 dark:border-[#162D57] text-slate-600 dark:text-slate-300">
            Feedback, corrections, or suggestions:{' '}
            <a
              href="mailto:sadiqusmanoc@gmail.com"
              className="font-semibold text-[#9A7815] dark:text-[#E2C15A] hover:underline"
            >
              sadiqusmanoc@gmail.com
            </a>
          </p>
        </article>
      </div>
    );
  }

  if (kind === 'privacy') {
    return (
      <div className="animate-view-in max-w-2xl space-y-4">
        <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-transparent dark:border-[#1B3566] shadow-sm">
          <h1 className="font-display text-2xl font-bold text-white">
            Privacy Policy
          </h1>
          <p className="mt-1 text-xs text-slate-300">Ɗalibin Sunnah</p>
        </section>

        <article className="rounded-2xl bg-white dark:bg-[#0A1935] p-5 border border-slate-200/85 dark:border-[#1A3361] space-y-4 text-sm leading-relaxed text-[#0A1931] dark:text-slate-200">
          <section className="space-y-1">
            <h2 className="font-bold text-[#081732] dark:text-white">
              1. Zero Personal Data Collection
            </h2>
            <p className="text-slate-600 dark:text-slate-300">
              Ɗalibin Sunnah requires no sign-in, no account, and collects no
              personal information. There are zero third-party ads, analytics,
              or tracking SDKs anywhere in the app.
            </p>
          </section>

          <section className="pt-3 border-t border-slate-100 dark:border-[#162D57] space-y-1">
            <h2 className="font-bold text-[#081732] dark:text-white">
              2. On-Device Storage
            </h2>
            <p className="text-slate-600 dark:text-slate-300">
              Bookmarks, Hifz memorization status, Tasbih counts, fasting logs,
              and preferences stay exclusively on your device and can be cleared
              anytime from Settings.
            </p>
          </section>

          <section className="pt-3 border-t border-slate-100 dark:border-[#162D57] space-y-1">
            <h2 className="font-bold text-[#081732] dark:text-white">
              3. Location, Compass &amp; Notifications
            </h2>
            <p className="text-slate-600 dark:text-slate-300">
              GPS coordinates and orientation sensors are processed locally on
              your device solely to compute Prayer Times and Qibla direction.
              Notification permissions are used solely for Adhan prayer alerts
              and Friday Surah al-Kahf reminders.
            </p>
          </section>

          {SHOW_GMAIL_UI && (
            <section className="pt-3 border-t border-slate-100 dark:border-[#162D57] space-y-1">
              <h2 className="font-bold text-[#081732] dark:text-white">
                4. Optional Cloud Sync
              </h2>
              <p className="text-slate-600 dark:text-slate-300">
                If you sign in with Gmail, your profile and saved progress sync
                privately to your account and can be deleted anytime from Settings.
              </p>
            </section>
          )}
        </article>
      </div>
    );
  }

  return (
    <div className="animate-view-in max-w-2xl space-y-4">
      <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-transparent dark:border-[#1B3566] shadow-sm">
        <h1 className="font-display text-2xl font-bold text-white">
          Terms of Use
        </h1>
        <p className="mt-1 text-xs text-slate-300">Ɗalibin Sunnah</p>
      </section>

      <article className="rounded-2xl bg-white dark:bg-[#0A1935] p-5 border border-slate-200/85 dark:border-[#1A3361] space-y-4 text-sm leading-relaxed text-[#0A1931] dark:text-slate-200">
        <section className="space-y-1">
          <h2 className="font-bold text-[#081732] dark:text-white">
            1. Educational &amp; Worship Use
          </h2>
          <p className="text-slate-600 dark:text-slate-300">
            Ɗalibin Sunnah is provided free of charge for Islamic study and daily
            remembrance. For personal, family, or complex jurisprudential rulings
            (fatawa), always consult qualified local scholars.
          </p>
        </section>

        <section className="pt-3 border-t border-slate-100 dark:border-[#162D57] space-y-1">
          <h2 className="font-bold text-[#081732] dark:text-white">
            2. Calculations &amp; Moon Sighting
          </h2>
          <p className="text-slate-600 dark:text-slate-300">
            Prayer schedules, Hijri calendar dates, and Zakat estimates rely on
            standard astronomical formulas and your entered values. Confirm
            Ramadan and Eid dates with recognized local moon sighting.
          </p>
        </section>

        <section className="pt-3 border-t border-slate-100 dark:border-[#162D57] space-y-1">
          <h2 className="font-bold text-[#081732] dark:text-white">
            3. Free Sharing (No Alteration)
          </h2>
          <p className="text-slate-600 dark:text-slate-300">
            Ayahs, hadiths, adhkar, and study excerpts may be shared freely for
            beneficial knowledge without altering Arabic texts or authentic
            references.
          </p>
        </section>

        <section className="pt-3 border-t border-slate-100 dark:border-[#162D57] space-y-1">
          <h2 className="font-bold text-[#081732] dark:text-white">
            4. Corrections &amp; Feedback
          </h2>
          <p className="text-slate-600 dark:text-slate-300">
            If you notice any typo in a translation or calculation, kindly reach
            out to{' '}
            <a
              href="mailto:sadiqusmanoc@gmail.com"
              className="font-semibold text-[#9A7815] dark:text-[#E2C15A] hover:underline"
            >
              sadiqusmanoc@gmail.com
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
};

interface SettingsLegalAndDataSectionProps {
  onOpenDoc: (kind: SettingsDocKind) => void;
  onLocalDataCleared: () => void;
}

export const SettingsLegalAndDataSection: React.FC<
  SettingsLegalAndDataSectionProps
> = ({onOpenDoc, onLocalDataCleared}) => {
  const {user, authLoading, deleteAccountAndCloudData} = useAuth();
  const [appSharedCopied, setAppSharedCopied] = useState(false);
  const [confirmMode, setConfirmMode] = useState<'local' | 'cloud' | null>(
    null,
  );
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleShareApp = async () => {
    const shareUrl = 'https://sadiqusmanoc-beep.github.io/dalibin-sunnah';
    const shareText = `Ɗalibin Sunnah (v${APP_VERSION}) — Alƙur’ani, Hadisai 40, Adhkar, Sunayen Allah 99 (offline audio), Hifz Tracker, Ramadan Hub, Lokutan Sallah & Alkibla (kyauta, babu talla).\n${shareUrl}`;

    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        await navigator.share({
          title: 'Ɗalibin Sunnah',
          text: shareText,
          url: shareUrl || undefined,
        });
        return;
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
    }

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
        setAppSharedCopied(true);
        window.setTimeout(() => setAppSharedCopied(false), 2000);
      }
    } catch {
      // Ignore clipboard fallback error
    }
  };

  const clearLocalStorageData = () => {
    try {
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i += 1) {
        const k = localStorage.key(i);
        if (k && k.startsWith('dalibin_')) {
          keysToRemove.push(k);
        }
      }
      for (const k of keysToRemove) {
        localStorage.removeItem(k);
      }
    } catch {
      // Ignore storage errors
    }
    clearLocalBookmarksAndLastRead();
    window.dispatchEvent(new Event('dalibin:tasbih-hydrated'));
    window.dispatchEvent(new Event('dalibin:fasting-hydrated'));
    onLocalDataCleared();
  };

  const handleConfirmClearLocal = () => {
    clearLocalStorageData();
    setConfirmMode(null);
    setStatusMessage('Local data cleared.');
  };

  const handleConfirmDeleteCloud = async () => {
    const ok = await deleteAccountAndCloudData();
    if (ok) {
      clearLocalStorageData();
      setConfirmMode(null);
      setStatusMessage('Cloud and local data deleted.');
    }
  };

  return (
    <>
      {/* Share App */}
      <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] flex items-center justify-between gap-4">
        <h2 className="text-sm sm:text-base font-semibold text-[#081732] dark:text-white">
          Share App
        </h2>
        <button
          type="button"
          onClick={() => void handleShareApp()}
          className="tap-press min-h-[44px] px-4 inline-flex items-center gap-2 rounded-xl bg-[#081732] dark:bg-[#C9A227] text-xs font-semibold text-[#F3DC94] dark:text-[#061126] hover:bg-[#0E244D] dark:hover:bg-[#E2C15A] whitespace-nowrap shrink-0"
        >
          {appSharedCopied ? (
            <>
              <Check className="h-4 w-4" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </>
          )}
        </button>
      </section>

      {/* About & Legal */}
      <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-2">
        <h2 className="text-sm sm:text-base font-semibold text-[#081732] dark:text-white">
          About &amp; Legal
        </h2>

        <div className="divide-y divide-slate-100 dark:divide-[#162D57]">
          <button
            type="button"
            onClick={() => onOpenDoc('about')}
            className="tap-press w-full min-h-[48px] py-2 flex items-center justify-between gap-3 text-left group rounded-xl px-1 -mx-1 hover:bg-[#F6F8FC]/70 dark:hover:bg-[#061126]/50"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F6F8FC] dark:bg-[#061126] text-[#081732] dark:text-[#F3DC94] transition-transform duration-200 group-hover:scale-105">
                <Info className="h-4 w-4" />
              </div>
              <span className="text-sm font-semibold text-[#081732] dark:text-white">
                About App
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                v{APP_VERSION}
              </span>
              <ChevronRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#C9A227]" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenDoc('privacy')}
            className="tap-press w-full min-h-[48px] py-2 flex items-center justify-between gap-3 text-left group rounded-xl px-1 -mx-1 hover:bg-[#F6F8FC]/70 dark:hover:bg-[#061126]/50"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F6F8FC] dark:bg-[#061126] text-[#081732] dark:text-[#F3DC94] transition-transform duration-200 group-hover:scale-105">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <span className="text-sm font-semibold text-[#081732] dark:text-white">
                Privacy Policy
              </span>
            </div>
            <ChevronRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#C9A227] shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onOpenDoc('terms')}
            className="tap-press w-full min-h-[48px] py-2 flex items-center justify-between gap-3 text-left group rounded-xl px-1 -mx-1 hover:bg-[#F6F8FC]/70 dark:hover:bg-[#061126]/50"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F6F8FC] dark:bg-[#061126] text-[#081732] dark:text-[#F3DC94] transition-transform duration-200 group-hover:scale-105">
                <FileText className="h-4 w-4" />
              </div>
              <span className="text-sm font-semibold text-[#081732] dark:text-white">
                Terms of Use
              </span>
            </div>
            <ChevronRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#C9A227] shrink-0" />
          </button>
        </div>
      </section>

      {/* Manage Data */}
      <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-3">
        <h2 className="text-sm sm:text-base font-semibold text-[#081732] dark:text-white">
          Manage Data
        </h2>

        {statusMessage && (
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
            {statusMessage}
          </p>
        )}

        {confirmMode === null ? (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setStatusMessage(null);
                setConfirmMode('local');
              }}
              className="tap-press min-h-[44px] px-4 inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-[#1F3A6D] text-xs font-semibold text-[#081732] dark:text-white hover:border-rose-400 hover:text-rose-600 dark:hover:text-rose-400 whitespace-nowrap"
            >
              <Trash2 className="h-4 w-4" />
              <span>Clear Local Data</span>
            </button>

            {SHOW_GMAIL_UI && user && user.emailVerified && (
              <button
                type="button"
                disabled={authLoading}
                onClick={() => {
                  setStatusMessage(null);
                  setConfirmMode('cloud');
                }}
                className="tap-press min-h-[44px] px-4 inline-flex items-center gap-2 rounded-xl border border-rose-200 dark:border-rose-800/70 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 whitespace-nowrap disabled:opacity-50"
              >
                <Trash2 className="h-4 w-4" />
                <span>Delete Cloud Data</span>
              </button>
            )}
          </div>
        ) : (
          <div className="animate-fade-up rounded-xl bg-rose-50 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-800/70 p-3.5 space-y-2.5">
            <p className="text-xs text-rose-900 dark:text-rose-200">
              {confirmMode === 'cloud'
                ? 'Permanently delete your synced cloud data and sign out?'
                : 'Clear all saved bookmarks, counts, and settings on this device?'}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={authLoading}
                onClick={() => {
                  if (confirmMode === 'cloud') {
                    void handleConfirmDeleteCloud();
                  } else {
                    handleConfirmClearLocal();
                  }
                }}
                className="tap-press min-h-[40px] px-3.5 rounded-xl bg-rose-600 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-50"
              >
                {confirmMode === 'cloud'
                  ? authLoading
                    ? 'Deleting…'
                    : 'Confirm Delete'
                  : 'Confirm Clear'}
              </button>
              <button
                type="button"
                disabled={authLoading}
                onClick={() => setConfirmMode(null)}
                className="tap-press min-h-[40px] px-3.5 rounded-xl border border-slate-300 dark:border-[#1F3A6D] text-xs font-semibold text-[#081732] dark:text-slate-200"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </section>
    </>
  );
};
