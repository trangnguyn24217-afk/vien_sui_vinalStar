import React from 'react';
import { MEDIA_MANIFEST, type ResponsiveImageAsset } from '../constants/assets';
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll';
import { ResilientImage } from './ResilientImage';

interface WeatherItem {
  title: string;
  asset: ResponsiveImageAsset;
  alt: string;
}

const WEATHER_ITEMS: WeatherItem[] = [
  {
    title: 'Mưa đèo',
    asset: MEDIA_MANIFEST.contextRainPass,
    alt: 'Lái xe qua mưa đèo với kính lái rõ tầm nhìn',
  },
  {
    title: 'Bụi đường',
    asset: MEDIA_MANIFEST.contextDustyRoad,
    alt: 'Lái xe trên đường bụi với dung dịch rửa kính VINALSTAR',
  },
  {
    title: 'Nắng gắt',
    asset: MEDIA_MANIFEST.contextSunGlare,
    alt: 'Lái xe dưới nắng gắt với bề mặt kính lái sạch trong',
  },
];

export const WeatherGallerySection: React.FC = () => {
  const { ref, fadeClass } = useFadeInOnScroll<HTMLDivElement>();

  return (
    <section
      id="scene-gallery"
      aria-labelledby="weather-gallery-heading"
      className="scroll-mt-20 py-24 md:py-36 bg-[#F6F8FA] text-[#0F172A] border-t border-[#E2E8F0]"
    >
      <div ref={ref} className={`container-standard flex flex-col gap-14 md:gap-16 ${fadeClass}`}>
        <header className="max-w-2xl flex flex-col gap-3">
          <p className="font-label text-label-sm text-[#0E7490]">
            Mọi điều kiện thời tiết
          </p>
          <h2
            id="weather-gallery-heading"
            className="font-cinema text-headline-lg-mobile md:text-headline-lg text-[#0B1E47] text-balance"
          >
            Vững lái mọi cung đường.
          </h2>
          <p className="font-body text-[16px] md:text-[18px] text-[#475569]">
            Mưa đèo · Bụi đường · Nắng gắt.
          </p>
        </header>

        {/* Ảnh bối cảnh tỷ lệ cố định 3:2 đồng nhất toàn trang */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {WEATHER_ITEMS.map((item) => (
            <article
              key={item.title}
              className="relative aspect-[3/2] rounded-xl overflow-hidden bg-[#0B1626]"
            >
              <ResilientImage
                asset={item.asset}
                sizes="(max-width: 767px) 100vw, 400px"
                tone="editorial"
                alt={item.alt}
                className="w-full h-full object-cover block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07132B]/85 via-[#07132B]/20 via-40% to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-cinema text-[20px] text-white">
                  {item.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
