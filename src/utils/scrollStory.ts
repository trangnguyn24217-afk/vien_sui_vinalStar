export interface StoryChapterState {
  activeIndex: number;
  chapterOpacities: number[];
  chapterScales: number[];
  dissolveProgress: number;
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value < 0) return 0;
  if (value > 1) return 1;
  return value;
}

/**
 * Computes smooth editorial crossfade opacities, gentle scale (strictly <= 1.05),
 * active chapter index, and scroll-scrub progress for the dissolve chapter.
 */
export function computeScrollStoryState(
  rawProgress: number,
  chapterCount: number,
  dissolveChapterIndex = 2
): StoryChapterState {
  const progress = clamp01(rawProgress);
  const count = Math.max(1, Math.floor(chapterCount));
  const scaled = progress * count;
  const activeIndex = Math.min(count - 1, Math.floor(scaled));

  const chapterOpacities: number[] = [];
  const chapterScales: number[] = [];

  for (let i = 0; i < count; i++) {
    const start = i / count;
    const end = (i + 1) / count;
    const span = end - start;
    const local = clamp01((progress - start) / span);

    // Subtle zoom capped strictly at 5% (1.00 -> 1.05)
    chapterScales.push(Number((1 + local * 0.05).toFixed(4)));

    // Smooth opacity transition centered on each chapter segment
    const fadeEdge = 0.16;
    let opacity = 0;
    if (progress >= start - span * fadeEdge && progress <= end + span * fadeEdge) {
      if (i === 0 && progress <= end - span * fadeEdge) {
        opacity = 1;
      } else if (i === count - 1 && progress >= start + span * fadeEdge) {
        opacity = 1;
      } else if (progress < start + span * fadeEdge) {
        opacity = clamp01((progress - (start - span * fadeEdge)) / (2 * span * fadeEdge));
      } else if (progress > end - span * fadeEdge) {
        opacity = clamp01((end + span * fadeEdge - progress) / (2 * span * fadeEdge));
      } else {
        opacity = 1;
      }
    }
    chapterOpacities.push(Number(opacity.toFixed(4)));
  }

  const dissolveStart = dissolveChapterIndex / count;
  const dissolveSpan = 1 / count;
  const dissolveProgress = clamp01((progress - dissolveStart) / dissolveSpan);

  return {
    activeIndex,
    chapterOpacities,
    chapterScales,
    dissolveProgress,
  };
}
