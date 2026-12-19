export type BookmarkKind =
  | 'quran'
  | 'hadith'
  | 'adhkar'
  | 'hayatuka'
  | 'lesson'
  | 'qa';

export interface BookmarkEntry {
  key: string;
  kind: BookmarkKind;
  targetId: string;
  moduleId?: 'tauhidi' | 'tarihi' | 'tajweedi' | 'arabic';
  title: string;
  subtitle: string;
  savedAt: number;
}

const BOOKMARKS_KEY = 'dalibin_bookmarks_v1';
const LAST_READ_KEY = 'dalibin_last_read_v1';

export type BookmarkChangeEvent =
  | {type: 'bookmark_toggle'; entry: BookmarkEntry; saved: boolean}
  | {type: 'last_read'; entry: BookmarkEntry}
  | {type: 'hydrated'};

type ChangeListener = (event: BookmarkChangeEvent) => void;
const listeners = new Set<ChangeListener>();

export function subscribeBookmarkChanges(cb: ChangeListener): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function emit(event: BookmarkChangeEvent): void {
  listeners.forEach((cb) => cb(event));
}

export function notifyBookmarksHydrated(): void {
  emit({type: 'hydrated'});
}

export function makeBookmarkKey(kind: BookmarkKind, targetId: string): string {
  return `${kind}:${targetId}`;
}

export function loadBookmarks(): BookmarkEntry[] {
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY);
    return raw ? (JSON.parse(raw) as BookmarkEntry[]) : [];
  } catch {
    return [];
  }
}

export function saveBookmarks(list: BookmarkEntry[]): void {
  try {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage errors
  }
}

export function toggleBookmarkEntry(
  entry: Omit<BookmarkEntry, 'key' | 'savedAt'>,
): {list: BookmarkEntry[]; saved: boolean} {
  const key = makeBookmarkKey(entry.kind, entry.targetId);
  const current = loadBookmarks();
  const existing = current.find((b) => b.key === key);
  let next: BookmarkEntry[];
  let saved: boolean;
  let affected: BookmarkEntry;
  if (existing) {
    next = current.filter((b) => b.key !== key);
    saved = false;
    affected = existing;
  } else {
    affected = {...entry, key, savedAt: Date.now()};
    next = [affected, ...current];
    saved = true;
  }
  saveBookmarks(next);
  emit({type: 'bookmark_toggle', entry: affected, saved});
  return {list: next, saved};
}

export function removeBookmarkEntry(key: string): BookmarkEntry[] {
  const current = loadBookmarks();
  const target = current.find((b) => b.key === key);
  const next = current.filter((b) => b.key !== key);
  saveBookmarks(next);
  if (target) {
    emit({type: 'bookmark_toggle', entry: target, saved: false});
  }
  return next;
}

export function isBookmarked(kind: BookmarkKind, targetId: string): boolean {
  const key = makeBookmarkKey(kind, targetId);
  return loadBookmarks().some((b) => b.key === key);
}

export function loadLastRead(): BookmarkEntry | null {
  try {
    const raw = localStorage.getItem(LAST_READ_KEY);
    return raw ? (JSON.parse(raw) as BookmarkEntry) : null;
  } catch {
    return null;
  }
}

export function saveLastReadRaw(entry: BookmarkEntry | null): void {
  try {
    if (entry) {
      localStorage.setItem(LAST_READ_KEY, JSON.stringify(entry));
    } else {
      localStorage.removeItem(LAST_READ_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function recordLastRead(
  entry: Omit<BookmarkEntry, 'key' | 'savedAt'>,
): BookmarkEntry {
  const full: BookmarkEntry = {
    ...entry,
    key: makeBookmarkKey(entry.kind, entry.targetId),
    savedAt: Date.now(),
  };
  saveLastReadRaw(full);
  emit({type: 'last_read', entry: full});
  return full;
}

export function clearLocalBookmarksAndLastRead(): void {
  try {
    localStorage.removeItem(BOOKMARKS_KEY);
    localStorage.removeItem(LAST_READ_KEY);
  } catch {
    // Ignore storage errors
  }
  emit({type: 'hydrated'});
}
