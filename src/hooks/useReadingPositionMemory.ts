import {useEffect, useRef} from 'react';
import {
  clearReadingPosition,
  getFreshReadingPosition,
  READING_POSITION_TTL_MS,
  saveReadingPosition,
  scrollToTopInstant,
} from '../utils/scrollMemory';

interface UseReadingPositionMemoryOptions {
  /** Unique key identifying this reading view (e.g. "surah:2", "hadith:14"). Pass null when not in a reader. */
  key: string | null;
  /** Only restore and track scroll once the content is rendered in the DOM. */
  isReady: boolean;
  /** Optional CSS selector for anchor elements (e.g. "[data-reading-anchor]") to restore exact Ayah/item. */
  anchorSelector?: string;
  /** Sticky header offset in pixels when aligning an anchor near the top of the viewport. */
  headerOffset?: number;
  /** How long to remember reading position after leaving (default 60s). */
  ttlMs?: number;
  /** Skip restoring previous scroll position (used when jumping straight to active Ayah). */
  skipRestore?: boolean;
}

function findTopVisibleAnchor(
  selector: string,
  headerOffset: number,
): string | undefined {
  const nodes = document.querySelectorAll<HTMLElement>(selector);
  if (nodes.length === 0) return undefined;

  const targetLine = headerOffset + 24;
  let candidateId: string | undefined;

  for (let i = 0; i < nodes.length; i++) {
    const el = nodes[i];
    const rect = el.getBoundingClientRect();
    // First element that crosses or sits just below the sticky header line
    if (rect.bottom > targetLine) {
      candidateId = el.dataset.readingAnchor || el.id || undefined;
      break;
    }
  }

  return candidateId;
}

export function useReadingPositionMemory({
  key,
  isReady,
  anchorSelector,
  headerOffset = 72,
  ttlMs = READING_POSITION_TTL_MS,
  skipRestore = false,
}: UseReadingPositionMemoryOptions): void {
  const restoredKeyRef = useRef<string | null>(null);
  const trackingAllowedRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const lastAnchorIdRef = useRef<string | undefined>(undefined);
  const hasMeaningfulScrollRef = useRef(false);

  // Restore saved position (if within 1 minute) once content is ready
  useEffect(() => {
    if (!key) {
      restoredKeyRef.current = null;
      trackingAllowedRef.current = false;
      hasMeaningfulScrollRef.current = false;
      lastScrollYRef.current = 0;
      lastAnchorIdRef.current = undefined;
      return;
    }

    if (!isReady) {
      trackingAllowedRef.current = false;
      return;
    }

    if (restoredKeyRef.current === key) {
      return;
    }

    restoredKeyRef.current = key;
    trackingAllowedRef.current = false;
    hasMeaningfulScrollRef.current = false;

    if (skipRestore) {
      lastScrollYRef.current = 0;
      lastAnchorIdRef.current = undefined;
      const enableTimer = window.setTimeout(() => {
        trackingAllowedRef.current = true;
      }, 450);
      return () => window.clearTimeout(enableTimer);
    }

    const saved = getFreshReadingPosition(key, ttlMs);
    if (!saved || (saved.scrollY < 48 && !saved.anchorId)) {
      lastScrollYRef.current = 0;
      lastAnchorIdRef.current = undefined;
      scrollToTopInstant();
      const enableTimer = window.setTimeout(() => {
        trackingAllowedRef.current = true;
      }, 150);
      return () => window.clearTimeout(enableTimer);
    }

    lastScrollYRef.current = saved.scrollY;
    lastAnchorIdRef.current = saved.anchorId;
    hasMeaningfulScrollRef.current = true;

    const raf1 = requestAnimationFrame(() => {
      const raf2 = requestAnimationFrame(() => {
        let restoredByAnchor = false;
        if (saved.anchorId) {
          const el =
            document.getElementById(saved.anchorId) ??
            document.querySelector<HTMLElement>(
              `[data-reading-anchor="${saved.anchorId}"]`,
            );
          if (el) {
            const top =
              el.getBoundingClientRect().top + window.scrollY - headerOffset;
            window.scrollTo({top: Math.max(0, top), behavior: 'auto'});
            restoredByAnchor = true;
          }
        }
        if (!restoredByAnchor) {
          window.scrollTo({top: saved.scrollY, behavior: 'auto'});
        }
        trackingAllowedRef.current = true;
      });
      return () => cancelAnimationFrame(raf2);
    });

    return () => {
      cancelAnimationFrame(raf1);
    };
  }, [key, isReady, headerOffset, ttlMs, skipRestore]);

  // Continuously capture position while scrolling and stamp timestamp on hide / unmount
  useEffect(() => {
    if (!key || !isReady) return;

    let throttleTimer: number | null = null;

    const captureCurrent = () => {
      if (!trackingAllowedRef.current) return;
      const y = window.scrollY || window.pageYOffset || 0;
      lastScrollYRef.current = y;
      if (y >= 48) {
        hasMeaningfulScrollRef.current = true;
        lastAnchorIdRef.current = anchorSelector
          ? findTopVisibleAnchor(anchorSelector, headerOffset)
          : undefined;
        saveReadingPosition(key, y, lastAnchorIdRef.current);
      } else {
        hasMeaningfulScrollRef.current = false;
        lastAnchorIdRef.current = undefined;
        clearReadingPosition(key);
      }
    };

    const onScroll = () => {
      if (!trackingAllowedRef.current) return;
      if (throttleTimer !== null) return;
      throttleTimer = window.setTimeout(() => {
        throttleTimer = null;
        captureCurrent();
      }, 180);
    };

    const persistLastKnown = () => {
      if (!trackingAllowedRef.current) return;
      if (hasMeaningfulScrollRef.current && lastScrollYRef.current >= 48) {
        saveReadingPosition(key, lastScrollYRef.current, lastAnchorIdRef.current);
      }
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        captureCurrent();
        persistLastKnown();
      }
    };

    window.addEventListener('scroll', onScroll, {passive: true});
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pagehide', persistLastKnown);

    return () => {
      if (throttleTimer !== null) {
        window.clearTimeout(throttleTimer);
      }
      persistLastKnown();
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pagehide', persistLastKnown);
    };
  }, [key, isReady, anchorSelector, headerOffset]);
}
