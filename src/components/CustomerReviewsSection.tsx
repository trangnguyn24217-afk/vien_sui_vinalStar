import React from 'react';
import { BRAND_CONFIG } from '../config/brandConfig';
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll';
import { ResilientImage } from './ResilientImage';

/**
 * Khối "Khách hàng nói gì":
 * Chỉ hiển thị ảnh chụp màn hình đánh giá thật từ Shopee / TikTok Shop do chủ thương hiệu tải lên.
 * Nếu chưa tải ảnh (BRAND_CONFIG.customerReviews rỗng), toàn bộ khối sẽ tự động ẩn với khách truy cập.
 */
export const CustomerReviewsSection: React.FC = () => {
  const { ref, fadeClass } = useFadeInOnScroll<HTMLDivElement>();

  if (BRAND_CONFIG.customerReviews.length === 0) {
    return null;
  }

  return (
    <section
      id="khach-hang-noi-gi"
      aria-labelledby="customer-reviews-heading"
      className="scroll-mt-24 py-16 md:py-24 bg-[#F5F7FA] text-[#111827] border-t border-[#E5EAF2]"
    >
      <div ref={ref} className={`container-standard ${fadeClass}`}>
        <header className="max-w-3xl mx-auto text-center mb-10 md:mb-12">
          <p className="font-label text-[14px] uppercase tracking-[0.16em] text-[#0F2A6B] mb-2">
            PHẢN HỒI THỰC TẾ
          </p>
          <h2
            id="customer-reviews-heading"
            className="font-cinema text-headline-lg-mobile md:text-headline-lg uppercase tracking-tight text-[#0F2A6B] text-balance"
          >
            Khách hàng nói gì
          </h2>
          {BRAND_CONFIG.soldCount.trim() && (
            <p className="font-label text-[16px] text-[#0F2A6B] mt-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E5EAF2]">
              <span
                className="material-symbols-outlined text-[20px] text-[#0F2A6B]"
                aria-hidden="true"
              >
                verified_user
              </span>
              <span>Đã bán: {BRAND_CONFIG.soldCount}</span>
            </p>
          )}
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BRAND_CONFIG.customerReviews.map((review) => (
            <figure
              key={review.id}
              className="card-standard bg-white overflow-hidden flex flex-col"
            >
              <div className="bg-[#F5F7FA] aspect-[4/3] overflow-hidden">
                <ResilientImage
                  src={review.imageSrc}
                  alt={review.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover block"
                />
              </div>
              <figcaption className="px-4 py-3 border-t border-[#E5EAF2] flex items-center justify-between gap-2">
                <span className="font-label text-[14px] text-[#0F2A6B]">
                  Ảnh chụp đánh giá từ {review.platform}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
