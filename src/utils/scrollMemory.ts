// Active-session-only position memory:
// Keeps scroll offsets, reading anchors, and active sub-pages for as long as
// the app remains open in memory (even for hours or days in the background).
// As soon as the user closes/swipes the app away from recents, this in-memory
// state is discarded naturally so the next launch starts cleanly from Home.

const LEGACY_READING_STORAGE_KEY = 'dalibin_reading_positions_v1';
const LEGACY_VIEW_STATE_STORAGE_KEY = 'dalibin_view_state_v1';

// Purge any legacy localStorage position entries left by earlier builds.
try {
  localStorage.removeItem(LEGACY_READING_STORAGE_KEY);
  localStorage.removeItem(LEGACY_VIEW_STATE_STORAGE_KEY);
} catch {
  // Ignore storage errors
}

export const READING_POSITION_TTL_MS = Number.POSITIVE_INFINITY;

export interface SavedReadingPosition {
  scrollY: number;
  anchorId?: string;
  savedAt: number;
}

const scrollPositions = new Map<string, number>();
const readingPositions = new Map<string, SavedReadingPosition>();
const viewStates = new Map<string, unknown>();

export function saveReadingPosition(
  key: string,
  scrollY: number,
  anchorId?: string,
): void {
  const safeY = Math.max(0, Math.round(scrollY));
  readingPositions.set(key, {
    scrollY: safeY,
    ...(anchorId ? {anchorId} : {}),
    savedAt: Date.now(),
  });
}

export function getFreshReadingPosition(
  key: string,
  _ttlMs?: number,
): SavedReadingPosition | null {
  return readingPositions.get(key) ?? null;
}

export function clearReadingPosition(key: string): void {
  readingPositions.delete(key);
}

export function saveScroll(key: string): void {
  const y = window.scrollY || window.pageYOffset || 0;
  scrollPositions.set(key, Math.max(0, Math.round(y)));
}

export function getSavedScroll(key: string, _ttlMs?: number): number {
  return scrollPositions.get(key) ?? 0;
}

export function restoreScroll(key: string, _ttlMs?: number): void {
  const y = getSavedScroll(key);
  requestAnimationFrame(() => {
    window.scrollTo({top: y, behavior: 'auto'});
  });
}

export function scrollToTopInstant(): void {
  requestAnimationFrame(() => {
    window.scrollTo({top: 0, behavior: 'auto'});
  });
}

export function saveViewState<T>(key: string, value: T): void {
  viewStates.set(key, value);
}

export function getFreshViewState<T>(key: string, _ttlMs?: number): T | null {
  return viewStates.has(key) ? (viewStates.get(key) as T) : null;
}

export function clearViewState(key: string): void {
  viewStates.delete(key);
}
