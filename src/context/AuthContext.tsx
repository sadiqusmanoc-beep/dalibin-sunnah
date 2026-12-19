import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {auth, googleProvider, testConnection} from '../firebase';
import {subscribeBookmarkChanges} from '../utils/bookmarks';
import {
  deleteAllUserCloudData,
  syncAndMergeAllData,
  syncBookmarkToggleToCloud,
  syncLastReadToCloud,
  type HydratedCloudState,
  type SyncedPrefsPayload,
} from '../utils/cloudSync';

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  authLoading: boolean;
  authError: string | null;
  syncing: boolean;
  lastSyncedAt: number | null;
  hydratedPrefs: SyncedPrefsPayload | null;
  clearHydratedPrefs: () => void;
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  syncNow: () => Promise<void>;
  clearSyncTimestamp: () => void;
  deleteAccountAndCloudData: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const LAST_SYNC_KEY = 'dalibin_last_sync_at_v1';

export const AuthProvider: React.FC<{children: React.ReactNode}> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(() => {
    try {
      const raw = localStorage.getItem(LAST_SYNC_KEY);
      const parsed = raw ? Number(raw) : NaN;
      return Number.isFinite(parsed) ? parsed : null;
    } catch {
      return null;
    }
  });
  const [hydratedPrefs, setHydratedPrefs] =
    useState<SyncedPrefsPayload | null>(null);

  const syncedUidRef = useRef<string | null>(null);
  const lastReadTimerRef = useRef<number | null>(null);

  const markSynced = useCallback(() => {
    const ts = Date.now();
    setLastSyncedAt(ts);
    try {
      localStorage.setItem(LAST_SYNC_KEY, String(ts));
    } catch {
      // Ignore storage error
    }
  }, []);

  const applyHydrated = useCallback(
    (state: HydratedCloudState | null) => {
      if (!state) return;
      if (state.prefs) {
        setHydratedPrefs(state.prefs);
      }
      markSynced();
    },
    [markSynced],
  );

  // One-time startup Firestore connectivity check
  useEffect(() => {
    void testConnection();
  }, []);

  // Auth state observer
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);

      if (!nextUser) {
        syncedUidRef.current = null;
        return;
      }

      if (!nextUser.emailVerified) {
        setAuthError(
          'Don Allah tabbatar da adireshin Gmail ɗinka kafin amfani da ajiyar gajimare.',
        );
        return;
      }

      if (syncedUidRef.current !== nextUser.uid) {
        syncedUidRef.current = nextUser.uid;
        setSyncing(true);
        try {
          const res = await syncAndMergeAllData(nextUser, 'login_merge');
          applyHydrated(res);
        } finally {
          setSyncing(false);
        }
      }
    });

    return unsubscribe;
  }, [applyHydrated]);

  // Listen to bookmark & last-read events globally when signed in
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) return;
    const uid = user.uid;

    return subscribeBookmarkChanges((event) => {
      if (event.type === 'bookmark_toggle') {
        void syncBookmarkToggleToCloud(uid, event.entry, event.saved).then(() => {
          markSynced();
        });
      } else if (event.type === 'last_read') {
        if (lastReadTimerRef.current !== null) {
          window.clearTimeout(lastReadTimerRef.current);
        }
        lastReadTimerRef.current = window.setTimeout(() => {
          void syncLastReadToCloud(uid, event.entry).then(() => {
            markSynced();
          });
        }, 1200);
      }
    });
  }, [authReady, user, markSynced]);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    setAuthLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      const code =
        err && typeof err === 'object' && 'code' in err
          ? String((err as {code: unknown}).code)
          : '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        // User intentionally closed popup; stay quiet
        return;
      }
      if (code === 'auth/popup-blocked') {
        setAuthError(
          'An toshe tagar shiga ta Gmail (popup). Don Allah ba da izinin popups a burauzarka sannan ka sake gwadawa.',
        );
      } else if (code === 'auth/network-request-failed') {
        setAuthError(
          'Babu haɗin intanet mai ƙarfi. Duba network ɗinka sannan ka sake gwadawa.',
        );
      } else {
        setAuthError(
          'Ba a iya shiga da Gmail ba a yanzu. Don Allah sake gwadawa nan gaba.',
        );
      }
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const signOutUser = useCallback(async () => {
    setAuthError(null);
    setAuthLoading(true);
    try {
      await signOut(auth);
      syncedUidRef.current = null;
    } catch {
      setAuthError('An sami matsala wajen fita daga asusun. Sake gwadawa.');
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const syncNow = useCallback(async () => {
    if (!user || !user.emailVerified || syncing) return;
    setSyncing(true);
    try {
      const res = await syncAndMergeAllData(user, 'manual_sync');
      applyHydrated(res);
    } finally {
      setSyncing(false);
    }
  }, [user, syncing, applyHydrated]);

  const clearHydratedPrefs = useCallback(() => setHydratedPrefs(null), []);
  const clearAuthError = useCallback(() => setAuthError(null), []);

  const clearSyncTimestamp = useCallback(() => {
    setLastSyncedAt(null);
    try {
      localStorage.removeItem(LAST_SYNC_KEY);
    } catch {
      // Ignore storage error
    }
  }, []);

  const deleteAccountAndCloudData = useCallback(async (): Promise<boolean> => {
    if (!user || !user.emailVerified) return false;
    setAuthError(null);
    setAuthLoading(true);
    try {
      await deleteAllUserCloudData(user);
      clearSyncTimestamp();
      await signOut(auth);
      syncedUidRef.current = null;
      return true;
    } catch {
      setAuthError('Unable to delete cloud data right now. Please try again.');
      return false;
    } finally {
      setAuthLoading(false);
    }
  }, [user, clearSyncTimestamp]);

  return (
    <AuthContext.Provider
      value={{
        user,
        authReady,
        authLoading,
        authError,
        syncing,
        lastSyncedAt,
        hydratedPrefs,
        clearHydratedPrefs,
        clearAuthError,
        signInWithGoogle,
        signOutUser,
        syncNow,
        clearSyncTimestamp,
        deleteAccountAndCloudData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
