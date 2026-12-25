import React from 'react';
import { MEDIA_MANIFEST } from '../constants/assets';
import { ResilientImage } from './ResilientImage';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="scene-hero"
      aria-labelledby="hero-heading"
      className="relative w-full overflow-hidden bg-[#111D29] aspect-[4/5] md:aspect-[16/9] md:max-h-[860px]"
    >
      {/* Một ảnh tĩnh mạnh nhất của sản phẩm VINALSTAR thật (cắt riêng 16:9 desktop & 4:5 mobile) */}
      <ResilientImage
        asset={MEDIA_MANIFEST.heroDesktop}
        mobileAsset={MEDIA_MANIFEST.heroMobile}
        sizes="100vw"
        priority
        tone="product"
        alt="Lọ 15 viên sủi nước rửa kính ô tô VINALSTAR"
        className="absolute inset-0 w-full h-full object-cover object-center block"
      />

      {/* Lớp phủ chuyển sắc nhẹ phía sau chữ (trên cùng ở điện thoại, bên trái ở máy tính) để giữ độ tương phản cao mà không che lọ sản phẩm */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07132B]/85 via-[#07132B]/35 via-38% to-transparent md:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block bg-gradient-to-r from-[#07132B]/82 via-[#07132B]/42 via-42% to-transparent"
      />

      {/* Đúng 1 dòng tiêu đề chính và 1 dòng phụ, đặt gọn ở vùng ảnh trống */}
      <div className="relative z-10 h-full container-standard flex flex-col justify-start pt-5 sm:pt-9 md:justify-center md:pt-0">
        <div className="max-w-[350px] sm:max-w-[440px] md:max-w-[540px] mx-auto md:mx-0 text-center md:text-left flex flex-col gap-2.5 md:gap-4">
          <h1
            id="hero-heading"
            className="font-cinema text-[26px] leading-[1.16] sm:text-display-lg-mobile md:text-display-lg text-white text-balance tracking-tight"
          >
            Viên Sủi Nước Rửa Kính Ô Tô VINALSTAR
          </h1>
          <p className="font-body text-[16px] md:text-[18px] leading-[1.4] md:leading-relaxed text-white/85 text-pretty">
            15 viên x 4g · 1 viên pha 4 lít nước sạch — Gọn nhẹ trong cốp xe.
          </p>
        </div>
      </div>
    </section>
  );
};
