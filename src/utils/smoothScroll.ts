function getStickyHeaderOffset(): number {
  const headerBar =
    document.getElementById('site-header-bar') ||
    document.querySelector('header');
  if (!headerBar) return 80;
  return Math.round(headerBar.getBoundingClientRect().height) + 8;
}

function computeTargetScrollY(target: HTMLElement): number {
  const offset = getStickyHeaderOffset();
  const rawY = window.scrollY + target.getBoundingClientRect().top - offset;
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
  return Math.max(0, Math.min(Math.round(rawY), maxScroll));
}

/**
 * Cuộn mượt tự nhiên tới section mục tiêu, tôn trọng prefers-reduced-motion và chiều cao header cố định.
 */
export function scrollToSection(targetId: string): boolean {
  if (typeof window === 'undefined') return false;
  const target = document.getElementById(targetId);
  if (!target) return false;

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  const targetY = computeTargetScrollY(target);

  window.scrollTo({
    top: targetY,
    behavior: reducedMotion ? 'auto' : 'smooth',
  });
  return true;
}

/**
 * Cuộn mượt tới vị trí Y cụ thể trên trang (ví dụ về đầu trang khi bấm logo).
 */
export function scrollToPosition(topY: number): void {
  if (typeof window === 'undefined') return;
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
  const clampedY = Math.max(0, Math.min(Math.round(topY), maxScroll));
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  window.scrollTo({
    top: clampedY,
    behavior: reducedMotion ? 'auto' : 'smooth',
  });
}
