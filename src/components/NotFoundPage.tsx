import React from 'react';
import { BRAND_CONFIG } from '../config/brandConfig';

interface NotFoundPageProps {
  onNavigateHome: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  onNavigateHome,
}) => {
  const handleHomeClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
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
    onNavigateHome();
  };

  return (
    <section
      aria-labelledby="not-found-heading"
      className="py-24 md:py-36 bg-[#F6F8FA] text-[#0F172A] flex-1 flex items-center"
    >
      <div className="container-standard">
        <div className="max-w-xl mx-auto card-standard bg-white p-8 sm:p-12 text-center flex flex-col items-center gap-5">
          <span className="font-label text-label-sm text-[#0E7490]">
            Lỗi 404
          </span>
          <h1
            id="not-found-heading"
            className="font-cinema text-headline-lg-mobile md:text-headline-lg text-[#0B1E47] text-balance"
          >
            Không tìm thấy trang bạn yêu cầu
          </h1>
          <p className="font-body text-[16px] leading-relaxed text-[#475569]">
            Đường dẫn có thể đã thay đổi hoặc không tồn tại trên website{' '}
            {BRAND_CONFIG.brandName}. Bạn có thể quay về trang chủ để xem thông
            tin sản phẩm viên sủi nước rửa kính ô tô.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="/"
              onClick={handleHomeClick}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-lg bg-[#0B1E47] text-white font-label text-[15px] font-semibold hover:opacity-90 transition"
            >
              <span
                className="material-symbols-outlined text-[20px]"
                aria-hidden="true"
              >
                arrow_back
              </span>
              <span>Về trang chủ</span>
            </a>
            <a
              href={`tel:${BRAND_CONFIG.phoneDigits}`}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-lg border border-[#E2E8F0] bg-white text-[#0B1E47] hover:bg-[#F6F8FA] font-label text-[15px] font-semibold tabular-nums transition"
            >
              <span>Hotline {BRAND_CONFIG.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
