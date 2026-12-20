import React, {useState} from 'react';
import {
  CheckCircle2,
  Cloud,
  Loader2,
  LogOut,
  RefreshCw,
  X,
} from 'lucide-react';
import {useAuth} from '../context/AuthContext';
import {SHOW_GMAIL_UI} from '../config/features';

function formatSyncTime(ts: number | null): string {
  if (!ts) return 'Not synced yet';
  const diffSec = Math.floor((Date.now() - ts) / 1000);
  if (diffSec < 60) return 'Synced just now';
  try {
    return `Synced ${new Date(ts).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    })}`;
  } catch {
    return 'Synced';
  }
}

const GoogleGlyph: React.FC = () => (
  <svg
    className="h-4 w-4 shrink-0"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      fill="#4285F4"
      d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.83z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.1A12 12 0 0 0 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.29 14.3A7.2 7.2 0 0 1 4.91 12c0-.8.14-1.57.38-2.3V6.6H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.4l4.01-3.1z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.6l4.01 3.1C6.23 6.86 8.88 4.75 12 4.75z"
    />
  </svg>
);

export const AccountSyncCard: React.FC = () => {
  const {
    user,
    authReady,
    authLoading,
    authError,
    syncing,
    lastSyncedAt,
    signInWithGoogle,
    signOutUser,
    syncNow,
    clearAuthError,
  } = useAuth();
  const [avatarFailed, setAvatarFailed] = useState(false);

  if (!SHOW_GMAIL_UI) {
    return null;
  }

  const initials = (user?.displayName || user?.email || 'D')
    .trim()
    .charAt(0)
    .toUpperCase();

  return (
    <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-3.5 shadow-xs">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Cloud className="h-4 w-4 text-[#9A7815] dark:text-[#E2C15A] shrink-0" />
          <h2 className="text-sm sm:text-base font-semibold text-[#081732] dark:text-white">
            Account & Cloud Sync
          </h2>
        </div>
        {user && (
          <span className="text-[11px] font-medium text-[#9A7815] dark:text-[#E2C15A] tabular-nums">
            {syncing ? 'Syncing…' : formatSyncTime(lastSyncedAt)}
          </span>
        )}
      </div>

      {authError && (
        <div
          role="alert"
          className="flex items-start justify-between gap-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 p-3 text-xs text-rose-700 dark:text-rose-200"
        >
          <span className="leading-relaxed">{authError}</span>
          <button
            type="button"
            onClick={clearAuthError}
            aria-label="Dismiss error"
            className="tap-press min-h-[32px] min-w-[32px] -mt-1 -mr-1 inline-flex items-center justify-center rounded-lg hover:bg-rose-100 dark:hover:bg-rose-900/40 shrink-0"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {!authReady ? (
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 py-1">
          <Loader2 className="h-4 w-4 animate-spin text-[#C9A227]" />
          <span>Loading…</span>
        </div>
      ) : user ? (
        <div className="space-y-3">
          <div className="flex items-center gap-3 rounded-xl bg-[#F6F8FC] dark:bg-[#061126] border border-slate-200/80 dark:border-[#1A3361] p-3">
            {user.photoURL && !avatarFailed ? (
              <img
                src={user.photoURL}
                alt={user.displayName || 'Profile'}
                referrerPolicy="no-referrer"
                onError={() => setAvatarFailed(true)}
                className="h-10 w-10 rounded-full object-cover border border-[#C9A227]/60 shrink-0"
              />
            ) : (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#081732] dark:bg-[#C9A227] text-sm font-bold text-[#F3DC94] dark:text-[#061126]">
                {initials}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold text-[#081732] dark:text-white truncate">
                  {user.displayName || 'Gmail User'}
                </span>
                {user.emailVerified && (
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-emerald-500 shrink-0"
                    aria-label="Verified"
                  />
                )}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {user.email}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={syncing}
              onClick={() => void syncNow()}
              className="tap-press min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#081732] dark:bg-[#C9A227] px-3 text-xs font-semibold text-[#F3DC94] dark:text-[#061126] disabled:opacity-60"
            >
              <RefreshCw
                className={`h-4 w-4 ${syncing ? 'animate-spin' : ''}`}
              />
              <span>{syncing ? 'Syncing…' : 'Sync Now'}</span>
            </button>

            <button
              type="button"
              disabled={authLoading}
              onClick={() => void signOutUser()}
              className="tap-press min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-[#1F3A6D] px-3 text-xs font-semibold text-[#081732] dark:text-white hover:border-rose-400 hover:text-rose-600 dark:hover:text-rose-300 disabled:opacity-60"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={authLoading}
          onClick={() => void signInWithGoogle()}
          className="tap-press min-h-[46px] w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-white dark:bg-[#F8FAFC] border border-slate-300 dark:border-white/20 px-4 text-sm font-semibold text-[#081732] hover:bg-slate-50 shadow-xs disabled:opacity-60"
        >
          {authLoading ? (
            <Loader2 className="h-4 w-4 animate-spin text-[#081732]" />
          ) : (
            <GoogleGlyph />
          )}
          <span>{authLoading ? 'Signing in…' : 'Sign in with Gmail'}</span>
        </button>
      )}
    </section>
  );
};
