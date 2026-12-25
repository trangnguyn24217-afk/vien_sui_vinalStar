import React from 'react';
import { MEDIA_MANIFEST, type ResponsiveImageAsset } from '../constants/assets';
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll';
import { ResilientImage } from './ResilientImage';

interface MacroDetailItem {
  id: string;
  title: string;
  caption: string;
  asset: ResponsiveImageAsset;
  tone: 'product' | 'editorial';
  alt: string;
  gridClass: string;
}

const MACRO_ITEMS: MacroDetailItem[] = [
  {
    id: 'macro-tablet',
    title: 'Viên nén cô đặc 4g',
    caption: 'Bề mặt nén mịn, định lượng chuẩn cho 4 lít nước sạch.',
    asset: MEDIA_MANIFEST.macroTablet,
    tone: 'product',
    alt: 'Cận cảnh viên sủi nén đậm đặc VINALSTAR 4g',
    gridClass: 'md:col-span-5',
  },
  {
    id: 'macro-bubbles',
    title: 'Bọt sủi siêu mịn',
    caption: 'Phản ứng sủi tan nhanh khi chạm nước, phân tán đều trong bình chứa.',
    asset: MEDIA_MANIFEST.macroBubbles,
    tone: 'editorial',
    alt: 'Cận cảnh viên sủi VINALSTAR hòa tan trong nước sạch',
    gridClass: 'md:col-span-6 md:col-start-7 md:mt-24',
  },
  {
    id: 'macro-droplets',
    title: 'Giọt nước trên bề mặt kính',
    caption: 'Hỗ trợ làm sạch bụi bẩn, dầu mỡ, vết côn trùng trên kính lái.',
    asset: MEDIA_MANIFEST.macroDroplets,
    tone: 'editorial',
    alt: 'Cận cảnh lớp bọt làm sạch mịn trên bề mặt kính giúp loại bỏ dầu mỡ và vết côn trùng',
    gridClass: 'md:col-span-5 md:col-start-3 md:-mt-10',
  },
];

export const MacroGallerySection: React.FC = () => {
  const { ref, fadeClass } = useFadeInOnScroll<HTMLDivElement>();

  return (
    <section
      id="nhin-gan"
      aria-labelledby="macro-gallery-heading"
      className="scroll-mt-20 py-24 md:py-36 bg-white text-[#0F172A]"
    >
      <div ref={ref} className={`container-standard ${fadeClass}`}>
        <header className="max-w-2xl mb-16 md:mb-24 flex flex-col gap-3">
          <p className="font-label text-label-sm text-[#0E7490]">Nhìn gần</p>
          <h2
            id="macro-gallery-heading"
            className="font-cinema text-headline-lg-mobile md:text-headline-lg text-[#0B1E47] text-balance"
          >
            Chi tiết từ viên nén đến bề mặt kính sạch
          </h2>
          <p className="font-body text-[16px] md:text-[18px] text-[#475569]">
            Cận cảnh cấu trúc viên sủi, phản ứng hòa tan và độ trong của giọt nước.
          </p>
        </header>

        {/* Lưới lệch 3 ảnh cận cảnh khổ lớn tỷ lệ 1:1 cố định, nhiều khoảng trắng xung quanh */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-10 items-start">
          {MACRO_ITEMS.map((item) => (
            <figure key={item.id} className={`flex flex-col gap-5 ${item.gridClass}`}>
              <div className="w-full aspect-square overflow-hidden rounded-xl bg-[#F6F8FA]">
                <ResilientImage
                  asset={item.asset}
                  sizes="(max-width: 767px) 100vw, 560px"
                  tone={item.tone}
                  alt={item.alt}
                  className="w-full h-full object-cover block"
                />
              </div>
              <figcaption className="flex flex-col gap-1.5 max-w-md">
                <h3 className="font-cinema text-title-lg text-[#0B1E47]">
                  {item.title}
                </h3>
                <p className="font-body text-[16px] text-[#475569]">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
