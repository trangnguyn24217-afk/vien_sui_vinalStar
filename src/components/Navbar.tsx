import React, { useState } from 'react';
import { BRAND_CONFIG } from '../config/brandConfig';
import { VINALSTAR_IMAGES } from '../constants/assets';
import { scrollToPosition, scrollToSection } from '../utils/smoothScroll';
import { ResilientImage } from './ResilientImage';

interface NavLinkItem {
  label: string;
  href: string;
  targetId: string;
}

const BASE_NAV_LINKS: NavLinkItem[] = [
  { label: 'Câu chuyện', href: '/#cau-chuyen', targetId: 'cau-chuyen' },
  { label: 'Nhìn gần', href: '/#nhin-gan', targetId: 'nhin-gan' },
  { label: 'Cách pha', href: '/#huong-dan', targetId: 'huong-dan' },
  { label: 'Thông số', href: '/#thong-tin-san-pham', targetId: 'thong-tin-san-pham' },
  { label: 'Hỏi đáp', href: '/#hoi-dap', targetId: 'hoi-dap' },
];

interface NavbarProps {
  currentPath?: string;
  onNavigate?: (path: string, targetSectionId?: string) => void;
  onOpenContact?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath = '/',
  onNavigate,
  onOpenContact,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: NavLinkItem[] = BRAND_CONFIG.mediaReadiness
    .hasRealBeforeAfterPhotos
    ? [
        BASE_NAV_LINKS[0],
        BASE_NAV_LINKS[1],
        BASE_NAV_LINKS[2],
        {
          label: 'Trước & Sau',
          href: '/#scene-before-after',
          targetId: 'scene-before-after',
        },
        BASE_NAV_LINKS[4],
      ]
    : BASE_NAV_LINKS;

  const handleSmoothScroll = (
    event: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    if (currentPath !== '/' && onNavigate) {
      event.preventDefault();
      setMobileMenuOpen(false);
      onNavigate('/', targetId);
      return;
    }

    if (scrollToSection(targetId)) {
      event.preventDefault();
    }
    setMobileMenuOpen(false);
  };

  const handleLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    setMobileMenuOpen(false);
    if (currentPath !== '/' && onNavigate) {
      onNavigate('/');
      return;
    }
    scrollToPosition(0);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B1626]/92 backdrop-blur-md text-white border-b border-white/10">
      <div
        id="site-header-bar"
        className="container-standard h-[72px] flex items-center justify-between gap-8"
      >
        {/* Vùng 1: Logo thương hiệu */}
        <a
          href="/"
          onClick={handleLogoClick}
          aria-label="VINALSTAR — Về trang chủ"
          className="inline-flex items-center shrink-0 rounded-md bg-white px-2.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#56D4E3]"
        >
          <ResilientImage
            src={VINALSTAR_IMAGES.logo}
            alt="Logo thương hiệu VINALSTAR"
            width={160}
            height={70}
            priority
            tone="none"
            className="h-9 sm:h-10 w-auto object-contain block"
          />
        </a>

        {/* Vùng 2: 5 liên kết điều hướng dạng chữ tối giản */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-8"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleSmoothScroll(e, item.targetId)}
              className="inline-flex items-center min-h-[44px] font-label text-[15px] text-white/85 hover:text-[#56D4E3] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#56D4E3] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Vùng 3: 1 nút liên hệ thông tin (không bán hàng) + menu di động */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenContact?.()}
            className="hidden md:inline-flex items-center justify-center min-h-[40px] px-4 rounded-lg border border-white/25 text-white hover:border-[#56D4E3] hover:text-[#56D4E3] font-label text-[14px] whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#56D4E3]"
          >
            Liên hệ
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'
            }
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/20 text-white hover:border-[#56D4E3] hover:text-[#56D4E3] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#56D4E3]"
          >
            <span
              className="material-symbols-outlined text-[22px]"
              aria-hidden="true"
            >
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Menu điều hướng trên điện thoại */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Điều hướng di động"
          className="lg:hidden absolute left-0 right-0 top-full bg-[#0B1626] border-t border-white/10 shadow-xl px-6 py-4"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleSmoothScroll(e, item.targetId)}
                className="min-h-[44px] flex items-center font-label text-[16px] text-white/90 hover:text-[#56D4E3] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact?.();
              }}
              className="mt-2 min-h-[44px] flex items-center font-label text-[16px] text-[#56D4E3] cursor-pointer text-left"
            >
              Liên hệ · {BRAND_CONFIG.phone}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
