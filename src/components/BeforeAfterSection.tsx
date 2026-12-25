import React, { useState } from 'react';
import { BRAND_CONFIG } from '../config/brandConfig';
import { MEDIA_MANIFEST } from '../constants/assets';
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll';
import { ResilientImage } from './ResilientImage';

/**
 * [cần bổ sung] Khối Trước & Sau tự động ẩn cho đến khi thay 2 ảnh chụp thật
 * cùng góc máy, cùng ánh sáng, cùng khung hình tại:
 * - public/images/before-after/01-before.webp (kính lái trước khi rửa)
 * - public/images/before-after/01-after.webp (kính lái sau khi rửa)
 * và đặt `BRAND_CONFIG.mediaReadiness.hasRealBeforeAfterPhotos = true`.
 */
export const BeforeAfterSection: React.FC = () => {
  const { ref, fadeClass } = useFadeInOnScroll<HTMLDivElement>();
  const [sliderValue, setSliderValue] = useState(50);

  if (!BRAND_CONFIG.mediaReadiness.hasRealBeforeAfterPhotos) {
    return null;
  }

  return (
    <section
      id="scene-before-after"
      aria-labelledby="before-after-heading"
      className="scroll-mt-20 py-24 md:py-36 bg-[#0B1626] text-white"
    >
      <div ref={ref} className={`container-standard flex flex-col gap-12 ${fadeClass}`}>
        <header className="flex flex-col gap-3 max-w-2xl">
          <p className="font-label text-label-sm text-[#56D4E3]">
            Một lần gạt sạch bóng.
          </p>
          <h2
            id="before-after-heading"
            className="font-cinema text-headline-lg-mobile md:text-headline-lg text-white text-balance"
          >
            Kính lái trước và sau khi dùng viên sủi VINALSTAR
          </h2>
          <p className="font-body text-[16px] md:text-[18px] text-white/75">
            Kéo thanh trượt ngang để so sánh bề mặt kính trước và sau khi rửa.
          </p>
        </header>

        <div
          id="wiper-compare"
          className="relative w-full aspect-[3/2] rounded-xl overflow-hidden select-none bg-[#111D29]"
        >
          <ResilientImage
            asset={MEDIA_MANIFEST.afterPhoto}
            sizes="(max-width: 767px) 100vw, 1120px"
            tone="editorial"
            alt="Kính lái sáng trong sau khi sử dụng viên sủi VINALSTAR"
            className="absolute inset-0 w-full h-full object-cover block"
          />
          <span className="absolute top-4 right-4 z-10 px-2.5 py-1 rounded bg-[#07132B]/75 text-white font-label text-[13px] tracking-wide">
            Sau
          </span>

          <div
            id="before-clip"
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderValue}% 0 0)` }}
          >
            <ResilientImage
              asset={MEDIA_MANIFEST.beforePhoto}
              sizes="(max-width: 767px) 100vw, 1120px"
              tone="editorial"
              alt="Kính lái bám bụi bẩn trước khi rửa bằng viên sủi VINALSTAR"
              className="absolute inset-0 w-full h-full object-cover block"
            />
            <span className="absolute top-4 left-4 z-10 px-2.5 py-1 rounded bg-[#07132B]/75 text-white font-label text-[13px] tracking-wide">
              Trước
            </span>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-10 w-[1.5px] bg-white/90"
            style={{ left: `${sliderValue}%` }}
          />

          <input
            id="wiper-range"
            type="range"
            min={5}
            max={95}
            value={sliderValue}
            onChange={(e) => setSliderValue(Number(e.target.value))}
            aria-label="Kéo để so sánh kính trước và sau khi dùng VINALSTAR"
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#56D4E3]"
          />

          <div
            id="wiper-handle"
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white text-[#0B1E47] flex items-center justify-center shadow-md"
            style={{ left: `${sliderValue}%` }}
          >
            <span className="font-label text-[13px] font-bold tracking-tighter">
              ‹›
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
