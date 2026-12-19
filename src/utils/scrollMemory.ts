const scrollPositions = new Map<string, number>();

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
