import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import type {User} from 'firebase/auth';
import {db, handleFirestoreError, OperationType} from '../firebase';
import {
  loadBookmarks,
  loadLastRead,
  makeBookmarkKey,
  notifyBookmarksHydrated,
  saveBookmarks,
  saveLastReadRaw,
  type BookmarkEntry,
  type BookmarkKind,
} from './bookmarks';
import {ADHAN_TRACKS, ALERT_KEYS} from './adhanService';

export type SyncedThemeMode = 'light' | 'dark' | 'system';

export interface SyncedPrefsPayload {
  themeMode: SyncedThemeMode;
  use24h: boolean;
  largeText: boolean;
  adhanTrackId: string;
  kahfReminderOn: boolean;
}

export interface TasbihCountsMap {
  subhanallah: number;
  alhamdulillah: number;
  allahuakbar: number;
  istighfar: number;
  tahlil: number;
  salawat: number;
  totalLifetime: number;
}

export interface HydratedCloudState {
  prefs: SyncedPrefsPayload | null;
  lastRead: BookmarkEntry | null;
  bookmarksCount: number;
  fastingCount: number;
  tasbihUpdated: boolean;
}

const VALID_KINDS = new Set<BookmarkKind>([
  'quran',
  'hadith',
  'adhkar',
  'hayatuka',
  'lesson',
  'qa',
]);
const VALID_MODULES = new Set(['tauhidi', 'tarihi', 'tajweedi', 'arabic']);
const VALID_THEMES = new Set<SyncedThemeMode>(['light', 'dark', 'system']);
const DATE_KEY_RE = /^\d{4}-\d{2}-\d{2}$/;
const SAFE_ID_CHARS = /[^a-zA-Z0-9_-]/g;
const MAX_SAFE_COUNT = 100000000;

export const LOCAL_STORAGE_KEYS = {
  prefs: 'dalibin_prefs_v3',
  tasbih: 'dalibin_tasbih_state_v1',
  fastLog: 'dalibin_fast_log_v1',
};

function sanitizeId(raw: string, maxLen = 80): string {
  const cleaned = String(raw ?? '')
    .trim()
    .replace(SAFE_ID_CHARS, '_')
    .slice(0, maxLen);
  return cleaned || 'item';
}

function clampCount(val: unknown): number {
  const num = Number(val);
  if (!Number.isFinite(num) || num < 0) return 0;
  return Math.min(MAX_SAFE_COUNT, Math.floor(num));
}

function truncateText(raw: unknown, maxLen: number, fallback = ''): string {
  const text = String(raw ?? '').trim();
  if (!text) return fallback;
  return text.slice(0, maxLen);
}

function sanitizeTheme(raw: unknown): SyncedThemeMode {
  return typeof raw === 'string' && VALID_THEMES.has(raw as SyncedThemeMode)
    ? (raw as SyncedThemeMode)
    : 'system';
}

function sanitizeAdhanTrack(raw: unknown): string {
  const fallback = ADHAN_TRACKS[0]?.id ?? 'azan1';
  if (typeof raw !== 'string') return fallback;
  const cleaned = sanitizeId(raw, 64);
  return ADHAN_TRACKS.some((t) => t.id === cleaned) ? cleaned : fallback;
}

export function makeSafeBookmarkDocId(
  kind: BookmarkKind,
  targetId: string,
): string {
  return `${kind}_${sanitizeId(targetId, 80)}`.slice(0, 128);
}

export function readLocalPrefsSnapshot(): SyncedPrefsPayload {
  let themeMode: SyncedThemeMode = 'system';
  let use24h = false;
  let largeText = false;
  let adhanTrackId = ADHAN_TRACKS[0]?.id ?? 'azan1';
  let kahfReminderOn = true;

  try {
    const rawPrefs = localStorage.getItem(LOCAL_STORAGE_KEYS.prefs);
    if (rawPrefs) {
      const parsed = JSON.parse(rawPrefs) as Partial<SyncedPrefsPayload>;
      themeMode = sanitizeTheme(parsed.themeMode);
      use24h = Boolean(parsed.use24h);
      largeText = Boolean(parsed.largeText);
    }
    const rawTrack = localStorage.getItem(ALERT_KEYS.adhanTrack);
    if (rawTrack) adhanTrackId = sanitizeAdhanTrack(rawTrack);
    const rawKahf = localStorage.getItem(ALERT_KEYS.kahfReminder);
    if (rawKahf !== null) kahfReminderOn = rawKahf === 'true';
  } catch {
    // Use safe defaults
  }

  return {themeMode, use24h, largeText, adhanTrackId, kahfReminderOn};
}

export function readLocalTasbihSnapshot(): TasbihCountsMap {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.tasbih);
    if (raw) {
      const parsed = JSON.parse(raw) as {
        counts?: Record<string, number>;
        totalLifetime?: number;
      };
      const counts = parsed.counts ?? {};
      return {
        subhanallah: clampCount(counts.subhanallah),
        alhamdulillah: clampCount(counts.alhamdulillah),
        allahuakbar: clampCount(counts.allahuakbar),
        istighfar: clampCount(counts.istighfar),
        tahlil: clampCount(counts.tahlil),
        salawat: clampCount(counts.salawat),
        totalLifetime: clampCount(parsed.totalLifetime),
      };
    }
  } catch {
    // Safe fallback
  }
  return {
    subhanallah: 0,
    alhamdulillah: 0,
    allahuakbar: 0,
    istighfar: 0,
    tahlil: 0,
    salawat: 0,
    totalLifetime: 0,
  };
}

function writeLocalTasbihSnapshot(summary: TasbihCountsMap): void {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.tasbih);
    const prev = raw
      ? (JSON.parse(raw) as {vibrate?: boolean})
      : {vibrate: true};
    localStorage.setItem(
      LOCAL_STORAGE_KEYS.tasbih,
      JSON.stringify({
        counts: {
          subhanallah: summary.subhanallah,
          alhamdulillah: summary.alhamdulillah,
          allahuakbar: summary.allahuakbar,
          istighfar: summary.istighfar,
          tahlil: summary.tahlil,
          salawat: summary.salawat,
        },
        totalLifetime: summary.totalLifetime,
        vibrate: prev.vibrate ?? true,
      }),
    );
    window.dispatchEvent(new Event('dalibin:tasbih-hydrated'));
  } catch {
    // Ignore storage error
  }
}

export function readLocalFastingDates(): string[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.fastLog);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return Array.from(
      new Set(
        parsed.filter((d): d is string => typeof d === 'string' && DATE_KEY_RE.test(d)),
      ),
    );
  } catch {
    return [];
  }
}

function writeLocalFastingDates(dates: string[]): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEYS.fastLog, JSON.stringify(dates));
    window.dispatchEvent(new Event('dalibin:fasting-hydrated'));
  } catch {
    // Ignore storage error
  }
}

function buildLastReadFields(entry: BookmarkEntry | null): Record<string, string> {
  if (!entry || !VALID_KINDS.has(entry.kind)) return {};
  const fields: Record<string, string> = {
    lastReadKind: entry.kind,
    lastReadTargetId: sanitizeId(entry.targetId, 80),
    lastReadTitle: truncateText(entry.title, 160, entry.kind),
    lastReadSubtitle: truncateText(entry.subtitle, 240, ''),
  };
  if (entry.moduleId && VALID_MODULES.has(entry.moduleId)) {
    fields.lastReadModuleId = entry.moduleId;
  }
  return fields;
}

export async function ensureUserProfile(user: User): Promise<boolean> {
  if (!user.uid || !user.email || !user.emailVerified) return false;
  const path = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);

  const fallbackName = user.email.split('@')[0] || 'Dalibi';
  const displayName = truncateText(user.displayName, 120, fallbackName);
  const email = truncateText(user.email, 160, user.email);
  const photoURL =
    user.photoURL && user.photoURL.length <= 500 ? user.photoURL : undefined;

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      const payload: Record<string, unknown> = {
        uid: user.uid,
        displayName,
        email,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (photoURL) payload.photoURL = photoURL;
      await setDoc(ref, payload);
    } else {
      const existing = snap.data();
      const needsUpdate =
        existing.displayName !== displayName ||
        existing.email !== email ||
        (photoURL !== undefined && existing.photoURL !== photoURL);
      if (needsUpdate) {
        const updatePayload: Record<string, unknown> = {
          displayName,
          email,
          updatedAt: serverTimestamp(),
        };
        if (photoURL) updatePayload.photoURL = photoURL;
        await updateDoc(ref, updatePayload);
      }
    }
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
    return false;
  }
}

export async function syncPreferencesToCloud(
  uid: string,
  prefs?: SyncedPrefsPayload,
  lastRead?: BookmarkEntry | null,
): Promise<void> {
  const path = `users/${uid}/sync/preferences`;
  const ref = doc(db, 'users', uid, 'sync', 'preferences');
  const safePrefs = prefs ?? readLocalPrefsSnapshot();
  const lr = lastRead === undefined ? loadLastRead() : lastRead;

  try {
    const snap = await getDoc(ref);
    const payload: Record<string, unknown> = {
      ownerId: uid,
      themeMode: sanitizeTheme(safePrefs.themeMode),
      use24h: Boolean(safePrefs.use24h),
      largeText: Boolean(safePrefs.largeText),
      adhanTrackId: sanitizeAdhanTrack(safePrefs.adhanTrackId),
      kahfReminderOn: Boolean(safePrefs.kahfReminderOn),
      ...buildLastReadFields(lr),
      updatedAt: serverTimestamp(),
    };

    if (!snap.exists()) {
      await setDoc(ref, payload);
    } else {
      // Omit ownerId on update so diff().affectedKeys() matches allowlist cleanly
      delete payload.ownerId;
      await updateDoc(ref, payload);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function syncLastReadToCloud(
  uid: string,
  entry: BookmarkEntry,
): Promise<void> {
  const path = `users/${uid}/sync/preferences`;
  const ref = doc(db, 'users', uid, 'sync', 'preferences');
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await syncPreferencesToCloud(uid, readLocalPrefsSnapshot(), entry);
      return;
    }
    const lrFields = buildLastReadFields(entry);
    if (Object.keys(lrFields).length === 0) return;
    await updateDoc(ref, {
      ...lrFields,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function syncTasbihToCloud(
  uid: string,
  counts: TasbihCountsMap,
): Promise<void> {
  const path = `users/${uid}/sync/tasbih`;
  const ref = doc(db, 'users', uid, 'sync', 'tasbih');
  try {
    const snap = await getDoc(ref);
    const fields = {
      subhanallah: clampCount(counts.subhanallah),
      alhamdulillah: clampCount(counts.alhamdulillah),
      allahuakbar: clampCount(counts.allahuakbar),
      istighfar: clampCount(counts.istighfar),
      tahlil: clampCount(counts.tahlil),
      salawat: clampCount(counts.salawat),
      totalLifetime: clampCount(counts.totalLifetime),
      updatedAt: serverTimestamp(),
    };
    if (!snap.exists()) {
      await setDoc(ref, {ownerId: uid, ...fields});
    } else {
      await updateDoc(ref, fields);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function syncBookmarkToggleToCloud(
  uid: string,
  entry: BookmarkEntry,
  saved: boolean,
): Promise<void> {
  if (!VALID_KINDS.has(entry.kind)) return;
  const docId = makeSafeBookmarkDocId(entry.kind, entry.targetId);
  const path = `users/${uid}/bookmarks/${docId}`;
  const ref = doc(db, 'users', uid, 'bookmarks', docId);

  try {
    if (!saved) {
      await deleteDoc(ref);
      return;
    }

    const safeTargetId = sanitizeId(entry.targetId, 80);
    const safeTitle = truncateText(entry.title, 160, entry.kind);
    const safeSubtitle = truncateText(entry.subtitle, 240, '');
    const safeSavedAt = Math.max(0, Math.floor(entry.savedAt || Date.now()));
    const safeModuleId =
      entry.moduleId && VALID_MODULES.has(entry.moduleId)
        ? entry.moduleId
        : undefined;

    const snap = await getDoc(ref);
    if (!snap.exists()) {
      const payload: Record<string, unknown> = {
        ownerId: uid,
        kind: entry.kind,
        targetId: safeTargetId,
        title: safeTitle,
        subtitle: safeSubtitle,
        savedAt: safeSavedAt,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (safeModuleId) payload.moduleId = safeModuleId;
      await setDoc(ref, payload);
    } else {
      const updatePayload: Record<string, unknown> = {
        title: safeTitle,
        subtitle: safeSubtitle,
        savedAt: safeSavedAt,
        updatedAt: serverTimestamp(),
      };
      if (safeModuleId) updatePayload.moduleId = safeModuleId;
      await updateDoc(ref, updatePayload);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function syncFastingToggleToCloud(
  uid: string,
  dateKey: string,
  done: boolean,
): Promise<void> {
  if (!DATE_KEY_RE.test(dateKey)) return;
  const path = `users/${uid}/fasting/${dateKey}`;
  const ref = doc(db, 'users', uid, 'fasting', dateKey);

  try {
    if (!done) {
      await deleteDoc(ref);
      return;
    }
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        ownerId: uid,
        dateKey,
        createdAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

/**
 * Bidirectional merge between local guest data and verified Gmail cloud account.
 * Bounded queries ensure minimal Firestore reads and strict ownerId rule compliance.
 */
export async function syncAndMergeAllData(
  user: User,
  mode: 'login_merge' | 'manual_sync' = 'login_merge',
): Promise<HydratedCloudState | null> {
  const ready = await ensureUserProfile(user);
  if (!ready) return null;

  const uid = user.uid;
  const result: HydratedCloudState = {
    prefs: null,
    lastRead: null,
    bookmarksCount: 0,
    fastingCount: 0,
    tasbihUpdated: false,
  };

  // 1. Preferences & Last Read
  try {
    const prefRef = doc(db, 'users', uid, 'sync', 'preferences');
    const prefSnap = await getDoc(prefRef);
    const localPrefs = readLocalPrefsSnapshot();
    const localLastRead = loadLastRead();

    if (!prefSnap.exists()) {
      await syncPreferencesToCloud(uid, localPrefs, localLastRead);
      result.prefs = localPrefs;
      result.lastRead = localLastRead;
    } else if (mode === 'manual_sync') {
      await syncPreferencesToCloud(uid, localPrefs, localLastRead);
      result.prefs = localPrefs;
      result.lastRead = localLastRead;
    } else {
      const data = prefSnap.data();
      const pulledPrefs: SyncedPrefsPayload = {
        themeMode: sanitizeTheme(data.themeMode),
        use24h: Boolean(data.use24h),
        largeText: Boolean(data.largeText),
        adhanTrackId: sanitizeAdhanTrack(data.adhanTrackId),
        kahfReminderOn: Boolean(data.kahfReminderOn),
      };
      result.prefs = pulledPrefs;

      if (
        typeof data.lastReadKind === 'string' &&
        VALID_KINDS.has(data.lastReadKind as BookmarkKind) &&
        typeof data.lastReadTargetId === 'string' &&
        typeof data.lastReadTitle === 'string'
      ) {
        const cloudLastRead: BookmarkEntry = {
          key: makeBookmarkKey(
            data.lastReadKind as BookmarkKind,
            data.lastReadTargetId,
          ),
          kind: data.lastReadKind as BookmarkKind,
          targetId: data.lastReadTargetId,
          moduleId:
            typeof data.lastReadModuleId === 'string' &&
            VALID_MODULES.has(data.lastReadModuleId)
              ? (data.lastReadModuleId as BookmarkEntry['moduleId'])
              : undefined,
          title: data.lastReadTitle,
          subtitle: typeof data.lastReadSubtitle === 'string' ? data.lastReadSubtitle : '',
          savedAt: Date.now(),
        };
        saveLastReadRaw(cloudLastRead);
        result.lastRead = cloudLastRead;
      } else if (localLastRead) {
        await syncLastReadToCloud(uid, localLastRead);
        result.lastRead = localLastRead;
      }
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `users/${uid}/sync/preferences`);
  }

  // 2. Tasbih Counts (take max per preset & lifetime so no dhikr is ever lost)
  try {
    const tasbihRef = doc(db, 'users', uid, 'sync', 'tasbih');
    const tasbihSnap = await getDoc(tasbihRef);
    const localTasbih = readLocalTasbihSnapshot();

    if (!tasbihSnap.exists()) {
      await syncTasbihToCloud(uid, localTasbih);
    } else {
      const data = tasbihSnap.data();
      const merged: TasbihCountsMap = {
        subhanallah: Math.max(localTasbih.subhanallah, clampCount(data.subhanallah)),
        alhamdulillah: Math.max(localTasbih.alhamdulillah, clampCount(data.alhamdulillah)),
        allahuakbar: Math.max(localTasbih.allahuakbar, clampCount(data.allahuakbar)),
        istighfar: Math.max(localTasbih.istighfar, clampCount(data.istighfar)),
        tahlil: Math.max(localTasbih.tahlil, clampCount(data.tahlil)),
        salawat: Math.max(localTasbih.salawat, clampCount(data.salawat)),
        totalLifetime: Math.max(localTasbih.totalLifetime, clampCount(data.totalLifetime)),
      };
      writeLocalTasbihSnapshot(merged);
      result.tasbihUpdated = true;

      const cloudDiffers =
        merged.subhanallah !== clampCount(data.subhanallah) ||
        merged.alhamdulillah !== clampCount(data.alhamdulillah) ||
        merged.allahuakbar !== clampCount(data.allahuakbar) ||
        merged.istighfar !== clampCount(data.istighfar) ||
        merged.tahlil !== clampCount(data.tahlil) ||
        merged.salawat !== clampCount(data.salawat) ||
        merged.totalLifetime !== clampCount(data.totalLifetime);

      if (cloudDiffers) {
        await syncTasbihToCloud(uid, merged);
      }
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `users/${uid}/sync/tasbih`);
  }

  // 3. Bookmarks (union local + cloud, bounded limit(200) + ownerId filter)
  try {
    const bmCol = collection(db, 'users', uid, 'bookmarks');
    const bmSnap = await getDocs(
      query(bmCol, where('ownerId', '==', uid), limit(200)),
    );
    const localBms = loadBookmarks();
    const mergedMap = new Map<string, BookmarkEntry>();
    const cloudDocIds = new Set<string>();

    bmSnap.forEach((d) => {
      cloudDocIds.add(d.id);
      const data = d.data();
      if (
        typeof data.kind === 'string' &&
        VALID_KINDS.has(data.kind as BookmarkKind) &&
        typeof data.targetId === 'string' &&
        typeof data.title === 'string'
      ) {
        const key = makeBookmarkKey(data.kind as BookmarkKind, data.targetId);
        mergedMap.set(key, {
          key,
          kind: data.kind as BookmarkKind,
          targetId: data.targetId,
          moduleId:
            typeof data.moduleId === 'string' && VALID_MODULES.has(data.moduleId)
              ? (data.moduleId as BookmarkEntry['moduleId'])
              : undefined,
          title: data.title,
          subtitle: typeof data.subtitle === 'string' ? data.subtitle : '',
          savedAt: typeof data.savedAt === 'number' ? data.savedAt : Date.now(),
        });
      }
    });

    const missingInCloud: BookmarkEntry[] = [];
    for (const localItem of localBms) {
      if (!VALID_KINDS.has(localItem.kind)) continue;
      const docId = makeSafeBookmarkDocId(localItem.kind, localItem.targetId);
      if (!mergedMap.has(localItem.key)) {
        mergedMap.set(localItem.key, localItem);
      }
      if (!cloudDocIds.has(docId)) {
        missingInCloud.push(localItem);
      }
    }

    if (missingInCloud.length > 0) {
      const batch = writeBatch(db);
      for (const item of missingInCloud.slice(0, 100)) {
        const docId = makeSafeBookmarkDocId(item.kind, item.targetId);
        const ref = doc(db, 'users', uid, 'bookmarks', docId);
        const payload: Record<string, unknown> = {
          ownerId: uid,
          kind: item.kind,
          targetId: sanitizeId(item.targetId, 80),
          title: truncateText(item.title, 160, item.kind),
          subtitle: truncateText(item.subtitle, 240, ''),
          savedAt: Math.max(0, Math.floor(item.savedAt || Date.now())),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (item.moduleId && VALID_MODULES.has(item.moduleId)) {
          payload.moduleId = item.moduleId;
        }
        batch.set(ref, payload);
      }
      await batch.commit();
    }

    const mergedList = Array.from(mergedMap.values()).sort(
      (a, b) => b.savedAt - a.savedAt,
    );
    saveBookmarks(mergedList);
    notifyBookmarksHydrated();
    result.bookmarksCount = mergedList.length;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, `users/${uid}/bookmarks`);
  }

  // 4. Voluntary Fasting Dates (union local + cloud, bounded limit(366) + ownerId filter)
  try {
    const fastCol = collection(db, 'users', uid, 'fasting');
    const fastSnap = await getDocs(
      query(fastCol, where('ownerId', '==', uid), limit(366)),
    );
    const localDates = readLocalFastingDates();
    const cloudDates = new Set<string>();
    const mergedDates = new Set<string>(localDates);

    fastSnap.forEach((d) => {
      if (DATE_KEY_RE.test(d.id)) {
        cloudDates.add(d.id);
        mergedDates.add(d.id);
      }
    });

    const missingDates = localDates.filter((d) => !cloudDates.has(d));
    if (missingDates.length > 0) {
      const batch = writeBatch(db);
      for (const dateKey of missingDates.slice(0, 120)) {
        const ref = doc(db, 'users', uid, 'fasting', dateKey);
        batch.set(ref, {
          ownerId: uid,
          dateKey,
          createdAt: serverTimestamp(),
        });
      }
      await batch.commit();
    }

    const sortedDates = Array.from(mergedDates).sort();
    writeLocalFastingDates(sortedDates);
    result.fastingCount = sortedDates.length;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, `users/${uid}/fasting`);
  }

  return result;
}

/**
 * Deletes all cloud data owned by the signed-in user (bookmarks, fasting logs,
 * synced preferences/tasbih, and profile doc). Children are deleted before the
 * parent user document so Firestore rules checking hasUserParent() succeed cleanly.
 */
export async function deleteAllUserCloudData(user: User): Promise<void> {
  if (!user.uid || !user.emailVerified) return;
  const uid = user.uid;

  try {
    // 1. Delete bookmarks subcollection in bounded batches
    const bmCol = collection(db, 'users', uid, 'bookmarks');
    const bmSnap = await getDocs(
      query(bmCol, where('ownerId', '==', uid), limit(250)),
    );
    if (!bmSnap.empty) {
      const batch = writeBatch(db);
      bmSnap.forEach((d) => batch.delete(d.ref));
      await batch.commit();
    }

    // 2. Delete fasting logs subcollection in bounded batches
    const fastCol = collection(db, 'users', uid, 'fasting');
    const fastSnap = await getDocs(
      query(fastCol, where('ownerId', '==', uid), limit(400)),
    );
    if (!fastSnap.empty) {
      const batch = writeBatch(db);
      fastSnap.forEach((d) => batch.delete(d.ref));
      await batch.commit();
    }

    // 3. Delete sync singleton docs if they exist
    await Promise.all([
      deleteDoc(doc(db, 'users', uid, 'sync', 'preferences')).catch(() => {}),
      deleteDoc(doc(db, 'users', uid, 'sync', 'tasbih')).catch(() => {}),
    ]);

    // 4. Delete parent user profile doc last
    await deleteDoc(doc(db, 'users', uid)).catch(() => {});
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `users/${uid}`);
  }
}
