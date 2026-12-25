import React, { useEffect, useRef, useState } from 'react';
import {
  MEDIA_MANIFEST,
  VINALSTAR_IMAGES,
  type ResponsiveImageAsset,
} from '../constants/assets';
import {
  clamp01,
  computeScrollStoryState,
} from '../utils/scrollStory';
import { ResilientImage } from './ResilientImage';

interface StoryBeat {
  id: string;
  stepLabel: string;
  heading: string;
  subtitle: string;
  kind: 'image' | 'dissolve-video';
  asset: ResponsiveImageAsset;
  tone: 'product' | 'editorial';
  alt: string;
  isMainHeading?: boolean;
}

const STORY_BEATS: StoryBeat[] = [
  {
    id: 'story-bottle',
    stepLabel: '01 · Lọ sản phẩm',
    heading: 'Viên sủi rửa kính ô tô VINALSTAR là gì?',
    subtitle:
      '15 viên nén 4g cô đặc — 1 lọ pha thành 60 lít nước rửa kính dùng ngay.',
    kind: 'image',
    asset: MEDIA_MANIFEST.productStudio,
    tone: 'product',
    alt: 'Lọ 15 viên sủi nén đậm đặc VINALSTAR 4g mỗi viên',
    isMainHeading: true,
  },
  {
    id: 'story-tablet',
    stepLabel: '02 · Viên sủi cận cảnh',
    heading: '4g nén phân tử đậm đặc',
    subtitle:
      'Gọn nhẹ trong cốp xe, không lo đổ tràn, sẵn sàng cho mọi chuyến đi.',
    kind: 'image',
    asset: MEDIA_MANIFEST.macroTablet,
    tone: 'product',
    alt: 'Cận cảnh viên sủi nén đậm đặc VINALSTAR 4g',
  },
  {
    id: 'story-dissolve',
    stepLabel: '03 · Viên tan trong nước',
    heading: 'Chạm nước là tan nhanh',
    subtitle:
      'Viên sủi tạo bọt mịn và hòa tan đều trong 4 lít nước sạch trong giây lát.',
    kind: 'dissolve-video',
    asset: MEDIA_MANIFEST.dissolvePoster,
    tone: 'editorial',
    alt: 'Viên sủi bọt mịn VINALSTAR hòa tan đều trong nước sạch',
  },
  {
    id: 'story-windshield',
    stepLabel: '04 · Kính lái sạch',
    heading: 'Một viên nhỏ. Tầm nhìn lớn.',
    subtitle:
      'Hỗ trợ làm sạch bụi bẩn, dầu mỡ, vết côn trùng và giúp cần gạt êm hơn.',
    kind: 'image',
    asset: MEDIA_MANIFEST.contextWindshield,
    tone: 'editorial',
    alt: 'Kính lái ô tô sáng trong sau khi sử dụng dung dịch VINALSTAR',
  },
];

export const StoryScrollytelling: React.FC = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(motionQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    motionQuery.addEventListener('change', handleMotionChange);

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const next = clamp01(-rect.top / scrollable);
      setProgress(next);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const storyState = computeScrollStoryState(progress, STORY_BEATS.length, 2);

  // Điều khiển khung hình video viên sủi tan trong nước theo đúng vị trí cuộn (tắt tiếng, không thanh điều khiển)
  useEffect(() => {
    if (prefersReducedMotion) return;
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
      return;
    }
    const targetTime = storyState.dissolveProgress * Math.max(0, video.duration - 0.04);
    if (Math.abs(video.currentTime - targetTime) > 0.025) {
      try {
        video.currentTime = targetTime;
      } catch {
        // Bỏ qua nếu trình duyệt chưa sẵn sàng seek
      }
    }
  }, [storyState.dissolveProgress, prefersReducedMotion]);

  const jumpToBeat = (index: number) => {
    const el = trackRef.current;
    if (!el || typeof window === 'undefined') return;
    const rect = el.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetFraction = (index + 0.35) / STORY_BEATS.length;
    window.scrollTo({
      top: trackTop + scrollable * targetFraction,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  if (prefersReducedMotion) {
    return (
      <section
        id="cau-chuyen"
        aria-labelledby="story-heading"
        className="scroll-mt-20 py-24 md:py-36 bg-[#0B1626] text-white"
      >
        <div className="container-standard flex flex-col gap-20">
          {STORY_BEATS.map((beat) => (
            <article
              key={beat.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className="lg:col-span-7 overflow-hidden rounded-xl aspect-[3/2] bg-[#111D29]">
                <ResilientImage
                  asset={beat.asset}
                  sizes="(max-width: 1023px) 100vw, 700px"
                  tone={beat.tone}
                  alt={beat.alt}
                  className="w-full h-full object-cover block"
                />
              </div>
              <div className="lg:col-span-5 flex flex-col gap-3">
                <p className="font-label text-label-sm text-[#56D4E3]">
                  {beat.stepLabel}
                </p>
                {beat.isMainHeading ? (
                  <h2
                    id="story-heading"
                    className="font-cinema text-headline-lg-mobile md:text-headline-lg text-white text-balance"
                  >
                    {beat.heading}
                  </h2>
                ) : (
                  <h3 className="font-cinema text-headline-lg-mobile md:text-headline-lg text-white text-balance">
                    {beat.heading}
                  </h3>
                )}
                <p className="font-body text-[16px] md:text-[18px] leading-relaxed text-white/80">
                  {beat.subtitle}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="cau-chuyen"
      aria-labelledby="story-heading"
      ref={trackRef}
      className="relative scroll-mt-20 bg-[#0B1626] text-white h-[360vh]"
    >
      {/* Khung ghim giữa màn hình khi cuộn: ảnh hiện dần + phóng nhẹ tối đa 5%, chữ thay đổi theo từng màn */}
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        <div className="container-standard py-20 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center w-full">
          {/* Cột ảnh chính ghim giữa màn hình */}
          <div className="lg:col-span-7 relative w-full aspect-[3/2] rounded-xl overflow-hidden bg-[#111D29]">
            {STORY_BEATS.map((beat, idx) => {
              const opacity = storyState.chapterOpacities[idx] ?? 0;
              const scale = storyState.chapterScales[idx] ?? 1;

              return (
                <div
                  key={beat.id}
                  aria-hidden={storyState.activeIndex !== idx}
                  className="absolute inset-0 will-change-[opacity,transform]"
                  style={{
                    opacity,
                    transform: `scale(${scale})`,
                    transition: 'opacity 140ms linear',
                  }}
                >
                  {beat.kind === 'dissolve-video' ? (
                    <video
                      ref={videoRef}
                      src={VINALSTAR_IMAGES.dissolveScrollVideo}
                      poster={beat.asset.src}
                      muted
                      playsInline
                      preload="metadata"
                      aria-label={beat.alt}
                      className="w-full h-full object-cover block"
                    />
                  ) : (
                    <ResilientImage
                      asset={beat.asset}
                      sizes="(max-width: 1023px) 100vw, 720px"
                      tone={beat.tone}
                      alt={beat.alt}
                      className="w-full h-full object-cover block"
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Cột chữ ngắn tối đa 2 dòng, chuyển mượt đồng bộ với hình */}
          <div className="lg:col-span-5 flex flex-col justify-center gap-8">
            <div className="relative min-h-[156px] sm:min-h-[172px]">
              {STORY_BEATS.map((beat, idx) => {
                const isActive = storyState.activeIndex === idx;
                return (
                  <div
                    key={beat.id}
                    className={`transition-opacity duration-300 ease-out ${
                      isActive
                        ? 'opacity-100 relative z-10'
                        : 'opacity-0 pointer-events-none absolute inset-0'
                    }`}
                  >
                    <p className="font-label text-label-sm text-[#56D4E3] mb-3">
                      {beat.stepLabel}
                    </p>
                    {beat.isMainHeading ? (
                      <h2
                        id="story-heading"
                        className="font-cinema text-headline-lg-mobile md:text-headline-lg text-white text-balance mb-4"
                      >
                        {beat.heading}
                      </h2>
                    ) : (
                      <h3 className="font-cinema text-headline-lg-mobile md:text-headline-lg text-white text-balance mb-4">
                        {beat.heading}
                      </h3>
                    )}
                    <p className="font-body text-[16px] md:text-[18px] leading-relaxed text-white/80 max-w-md text-pretty">
                      {beat.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Thanh chuyển chương tối giản để cuộn nhanh hoặc theo dõi tiến độ */}
            <div
              role="tablist"
              aria-label="Các phân đoạn câu chuyện sản phẩm VINALSTAR"
              className="flex items-center gap-3 pt-2"
            >
              {STORY_BEATS.map((beat, idx) => {
                const isActive = storyState.activeIndex === idx;
                return (
                  <button
                    key={beat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={beat.stepLabel}
                    onClick={() => jumpToBeat(idx)}
                    className="group min-h-[44px] flex-1 flex items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#56D4E3] rounded-sm"
                  >
                    <span
                      className={`block w-full h-[2px] transition-colors duration-200 ${
                        isActive
                          ? 'bg-[#56D4E3]'
                          : 'bg-white/25 group-hover:bg-white/50'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
