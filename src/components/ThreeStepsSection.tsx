import React from 'react';
import { MEDIA_MANIFEST, type ResponsiveImageAsset } from '../constants/assets';
import { HOW_TO_STEPS } from '../data/siteContent';
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll';
import { ResilientImage } from './ResilientImage';

interface DilutionRatio {
  tablets: string;
  water: string;
  note: string;
}

const STEP_ASSETS: ResponsiveImageAsset[] = [
  MEDIA_MANIFEST.step1,
  MEDIA_MANIFEST.step2,
  MEDIA_MANIFEST.step3,
];

const DILUTION_RATIOS: DilutionRatio[] = [
  {
    tablets: '1 viên',
    water: '4 lít nước sạch',
    note: 'Phù hợp đa số bình nước rửa kính xe sedan và hatchback.',
  },
  {
    tablets: '2 viên',
    water: '8 lít nước sạch',
    note: 'Phù hợp bình dung tích lớn hoặc pha sẵn can dự trữ.',
  },
];

export const ThreeStepsSection: React.FC = () => {
  const { ref, fadeClass } = useFadeInOnScroll<HTMLDivElement>();

  return (
    <section
      id="huong-dan"
      aria-labelledby="three-steps-heading"
      className="scroll-mt-20 py-24 md:py-36 bg-[#0B1626] text-white"
    >
      <div ref={ref} className={`container-standard ${fadeClass}`}>
        <header className="max-w-2xl mb-14 md:mb-20 flex flex-col gap-3">
          <p className="font-label text-label-sm text-[#56D4E3]">
            Dùng chỉ 3 bước
          </p>
          <h2
            id="three-steps-heading"
            className="font-cinema text-headline-lg-mobile md:text-headline-lg text-white text-balance"
          >
            Cách pha viên sủi nước rửa kính ô tô trong 3 bước
          </h2>
          <p className="font-body text-[16px] md:text-[18px] text-white/75">
            Nhanh gọn trong cốp xe, không cần mang can nặng.
          </p>
        </header>

        {/* Ảnh bối cảnh tỷ lệ cố định 3:2, lớp phủ chuyển sắc phía sau chữ */}
        <div
          aria-label="3 bước sử dụng viên sủi VINALSTAR"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {HOW_TO_STEPS.map((step, index) => (
            <article
              key={step.number}
              className="relative overflow-hidden rounded-xl bg-[#111D29] aspect-[3/2]"
            >
              <ResilientImage
                asset={STEP_ASSETS[index]}
                sizes="(max-width: 767px) 100vw, 400px"
                tone="editorial"
                alt={step.alt}
                className="w-full h-full object-cover block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07132B]/90 via-[#07132B]/30 via-45% to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col items-start gap-1">
                <span className="font-cinema text-[20px] leading-none font-bold text-[#56D4E3] tabular-nums">
                  {step.number}
                </span>
                <h3 className="font-cinema text-[20px] leading-snug text-white">
                  {step.title}
                </h3>
              </div>
            </article>
          ))}
        </div>

        <div
          id="ty-le-pha"
          className="scroll-mt-24 mt-14 md:mt-16 pt-12 border-t border-white/10"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {DILUTION_RATIOS.map((ratio) => (
              <div key={ratio.tablets} className="flex flex-col gap-2">
                <div className="flex items-baseline gap-3">
                  <span className="font-cinema text-[22px] font-bold text-[#56D4E3] tabular-nums">
                    {ratio.tablets}
                  </span>
                  <span className="text-white/40" aria-hidden="true">
                    /
                  </span>
                  <span className="font-cinema text-[22px] font-bold text-white tabular-nums">
                    {ratio.water}
                  </span>
                </div>
                <p className="font-body text-[16px] text-white/75">
                  {ratio.note}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-10 font-body text-[16px] text-white/65">
            Nên dùng nước sạch. Thử trên vùng nhỏ trước khi dùng cho bề mặt khác.
          </p>
        </div>
      </div>
    </section>
  );
};
