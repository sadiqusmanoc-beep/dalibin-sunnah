const scrollPositions = new Map<string, number>();

export const READING_POSITION_TTL_MS = 60 * 1000; // 1 minute
const READING_STORAGE_KEY = 'dalibin_reading_positions_v1';

export interface SavedReadingPosition {
  scrollY: number;
  anchorId?: string;
  savedAt: number;
}

type ReadingPositionMap = Record<string, SavedReadingPosition>;

function readStorageMap(): ReadingPositionMap {
  try {
    const raw = localStorage.getItem(READING_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as ReadingPositionMap;
  } catch {
    return {};
  }
}

function writeStorageMap(map: ReadingPositionMap): void {
  try {
    localStorage.setItem(READING_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function saveReadingPosition(
  key: string,
  scrollY: number,
  anchorId?: string,
): void {
  const safeY = Math.max(0, Math.round(scrollY));
  const map = readStorageMap();

  // Prune expired entries while writing to keep storage small
  const now = Date.now();
  for (const existingKey of Object.keys(map)) {
    const entry = map[existingKey];
    if (!entry || typeof entry.savedAt !== 'number' || now - entry.savedAt > READING_POSITION_TTL_MS) {
      delete map[existingKey];
    }
  }

  map[key] = {
    scrollY: safeY,
    ...(anchorId ? {anchorId} : {}),
    savedAt: now,
  };
  writeStorageMap(map);
}

export function getFreshReadingPosition(
  key: string,
  ttlMs: number = READING_POSITION_TTL_MS,
): SavedReadingPosition | null {
  const map = readStorageMap();
  const entry = map[key];
  if (!entry || typeof entry.savedAt !== 'number') {
    return null;
  }
  if (Date.now() - entry.savedAt > ttlMs) {
    delete map[key];
    writeStorageMap(map);
    return null;
  }
  return entry;
}

export function clearReadingPosition(key: string): void {
  const map = readStorageMap();
  if (key in map) {
    delete map[key];
    writeStorageMap(map);
  }
}

export function saveScroll(key: string): void {
  const y = window.scrollY || window.pageYOffset || 0;
  scrollPositions.set(key, y);
}

export function getSavedScroll(key: string): number {
  return scrollPositions.get(key) ?? 0;
}

export function restoreScroll(key: string): void {
  const y = scrollPositions.get(key) ?? 0;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      window.scrollTo({top: y, behavior: 'auto'});
    });
  });
}

export function scrollToTopInstant(): void {
  requestAnimationFrame(() => {
    window.scrollTo({top: 0, behavior: 'auto'});
  });
}
