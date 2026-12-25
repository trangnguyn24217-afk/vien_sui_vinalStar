import React from 'react';
import { BRAND_CONFIG } from '../config/brandConfig';
import { VINALSTAR_IMAGES } from '../constants/assets';
import { CORPORATE_PAGE_LIST } from '../data/siteContent';
import { trackEvent } from '../utils/analytics';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onNavigate?: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handlePolicyClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    if (
      !onNavigate ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <footer
      id="lien-he"
      className="bg-[#0B1626] text-white border-t border-white/10"
    >
      <div className="container-standard py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
        <div className="flex flex-col gap-3">
          <h3 className="font-cinema text-[15px] font-semibold text-[#56D4E3]">
            Sản phẩm
          </h3>
          <p className="font-body text-[16px] leading-relaxed text-white/90">
            Viên sủi rửa kính ô tô VINALSTAR · 15 viên x 4g
          </p>
          <p className="font-body text-[16px] leading-relaxed text-white/75">
            1 viên pha thành 4 lít dung dịch rửa kính
          </p>
          <p className="font-body text-[16px] leading-relaxed text-white/65">
            Không được uống. Để xa tầm tay trẻ em.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-cinema text-[15px] font-semibold text-[#56D4E3]">
            Thành phần chính
          </h3>
          <p className="font-body text-[16px] leading-relaxed text-white/90">
            Sodium Bicarbonate · Fumaric Acid
          </p>
          <p className="font-body text-[16px] leading-relaxed text-white/75">
            Sodium Lauryl Sulfate
          </p>
          <p className="font-body text-[16px] leading-relaxed text-white/65">
            Pha theo tỷ lệ 1 viên / 4 lít nước sạch.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-cinema text-[15px] font-semibold text-[#56D4E3]">
            Liên hệ doanh nghiệp
          </h3>
          <p className="font-body text-[16px] leading-relaxed text-white/90">
            <strong className="font-semibold text-white">
              Nhập khẩu &amp; phân phối:
            </strong>{' '}
            {BRAND_CONFIG.companyName}
          </p>
          {/* [cần bổ sung] Mã số thuế tự động hiển thị khi điền trong src/config/brandConfig.ts */}
          {BRAND_CONFIG.taxCode.trim() && (
            <p className="font-body text-[16px] leading-relaxed text-white/80">
              <strong className="font-semibold text-white">Mã số thuế:</strong>{' '}
              {BRAND_CONFIG.taxCode}
            </p>
          )}
          <p className="font-body text-[16px] leading-relaxed text-white/80">
            <strong className="font-semibold text-white">Địa chỉ:</strong>{' '}
            {BRAND_CONFIG.address}
          </p>
          {/* [cần bổ sung] Email tự động hiển thị khi điền trong src/config/brandConfig.ts */}
          {BRAND_CONFIG.email.trim() && (
            <p className="font-body text-[16px] leading-relaxed text-white/80">
              <strong className="font-semibold text-white">Email:</strong>{' '}
              <a
                href={`mailto:${BRAND_CONFIG.email}`}
                className="hover:text-[#56D4E3] underline underline-offset-2"
              >
                {BRAND_CONFIG.email}
              </a>
            </p>
          )}
          {BRAND_CONFIG.phone && (
            <a
              href={`tel:${BRAND_CONFIG.phoneDigits}`}
              onClick={() => trackEvent('click_hotline', { location: 'footer' })}
              className="inline-flex items-center min-h-[44px] font-body text-[16px] text-white hover:text-[#56D4E3] tabular-nums transition-colors"
            >
              <span>
                <strong className="font-semibold">Hotline:</strong>{' '}
                {BRAND_CONFIG.phone}
              </span>
            </a>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-cinema text-[15px] font-semibold text-[#56D4E3]">
            Thông tin &amp; Chính sách
          </h3>
          <nav
            aria-label="Liên kết doanh nghiệp và chính sách"
            className="flex flex-col gap-1"
          >
            {CORPORATE_PAGE_LIST.map((page) => (
              <a
                key={page.slug}
                href={page.slug}
                onClick={(e) => handlePolicyClick(e, page.slug)}
                className="inline-flex items-center min-h-[44px] font-body text-[16px] text-white/80 hover:text-[#56D4E3] transition-colors"
              >
                {page.navLabel}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <div className="container-standard flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="inline-flex items-center gap-4">
            <span className="inline-flex items-center rounded bg-white px-2 py-1">
              <ResilientImage
                src={VINALSTAR_IMAGES.logoDark}
                alt="Logo thương hiệu VINALSTAR"
                width={120}
                height={52}
                tone="none"
                className="h-7 w-auto object-contain block"
              />
            </span>
            <span className="font-body text-[14px] text-white/70">
              © 2026 {BRAND_CONFIG.companyName} — VINALSTAR. Bảo lưu mọi quyền.
            </span>
          </div>

          {BRAND_CONFIG.phone && (
            <a
              href={`tel:${BRAND_CONFIG.phoneDigits}`}
              onClick={() =>
                trackEvent('click_hotline', { location: 'footer_bar' })
              }
              className="inline-flex items-center min-h-[44px] font-label text-[15px] text-white/85 hover:text-[#56D4E3] tabular-nums transition-colors whitespace-nowrap"
            >
              Hotline: {BRAND_CONFIG.phone}
            </a>
          )}
        </div>
      </div>
    </footer>
  );
};
