import React from 'react';
import { MEDIA_MANIFEST, type ResponsiveImageAsset } from '../constants/assets';
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll';
import { ResilientImage } from './ResilientImage';

interface UseCaseTile {
  id: string;
  label: string;
  title: string;
  asset: ResponsiveImageAsset;
  alt: string;
}

/**
 * Chỉ dùng ảnh bối cảnh (tỷ lệ cố định 3:2) — không trộn lẫn ảnh cận cảnh hoặc ảnh sản phẩm trong cùng khối.
 */
const USE_CASE_TILES: UseCaseTile[] = [
  {
    id: 'kinh-lai',
    label: 'Trên mọi cung đường',
    title: 'Kính lái trong veo',
    asset: MEDIA_MANIFEST.contextWindshield,
    alt: 'Kính lái ô tô trong veo nhìn ra cung đường ven biển sạch bóng sau mưa',
  },
  {
    id: 'cua-so-guong',
    label: 'Không gian sống',
    title: 'Cửa sổ & gương tại nhà',
    asset: MEDIA_MANIFEST.contextWindowMirror,
    alt: 'Cửa sổ kính lớn và gương soi tại nhà sáng trong, ngập nắng tự nhiên',
  },
  {
    id: 'can-gat',
    label: 'Vận hành êm ái',
    title: 'Cần gạt êm hơn',
    asset: MEDIA_MANIFEST.contextWiper,
    alt: 'Cần gạt mưa ô tô quét mượt mà trên bề mặt kính lái ướt, để lại vệt kính trong sạch',
  },
  {
    id: 'duong-mua',
    label: 'Làm sạch bụi bẩn & dầu mỡ',
    title: 'Sạch côn trùng & dầu mỡ',
    asset: MEDIA_MANIFEST.contextRainPass,
    alt: 'Xe ô tô di chuyển dưới trời mưa lớn trên đường đèo',
  },
];

export const VersatileUsesSection: React.FC = () => {
  const { ref, fadeClass } = useFadeInOnScroll<HTMLDivElement>();

  return (
    <section
      id="cong-dung"
      aria-labelledby="versatile-uses-heading"
      className="scroll-mt-20 py-24 md:py-36 bg-white text-[#0F172A]"
    >
      <div ref={ref} className={`container-standard ${fadeClass}`}>
        <header className="max-w-3xl mb-14 md:mb-20 flex flex-col gap-3">
          <p className="font-label text-label-sm text-[#0E7490]">
            Một viên – Nhiều không gian trong sạch
          </p>
          <h2
            id="versatile-uses-heading"
            className="font-cinema text-headline-lg-mobile md:text-headline-lg text-[#0B1E47] text-balance"
          >
            Công dụng viên sủi rửa kính: kính lái, cửa sổ, gương
          </h2>
          <p className="font-body text-[16px] md:text-[18px] text-[#475569]">
            Từ kính lái đến ô cửa nhà bạn.
          </p>
        </header>

        {/* Lưới bối cảnh tỷ lệ cố định 3:2, lớp phủ chuyển sắc đảm bảo độ đọc chữ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {USE_CASE_TILES.map((tile) => (
            <article
              key={tile.id}
              className="relative overflow-hidden rounded-xl bg-[#0B1626] aspect-[3/2]"
            >
              <ResilientImage
                asset={tile.asset}
                sizes="(max-width: 767px) 100vw, 580px"
                tone="editorial"
                alt={tile.alt}
                className="w-full h-full object-cover block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07132B]/88 via-[#07132B]/28 via-45% to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex flex-col items-start gap-1">
                <span className="font-label text-label-sm text-[#56D4E3]">
                  {tile.label}
                </span>
                <h3 className="font-cinema text-[22px] leading-snug text-white">
                  {tile.title}
                </h3>
                <p className="font-body text-[15px] text-white/80">
                  Pha 1 viên / 4 lít nước sạch
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 font-body text-[16px] text-[#475569] max-w-2xl">
          Pha theo hướng dẫn trên bao bì. Nên thử trên vùng nhỏ trước khi dùng
          cho bề mặt khác.
        </p>
      </div>
    </section>
  );
};
