import React from 'react';
import {
  BRAND_CONFIG,
  isSafeDocumentUrl,
} from '../config/brandConfig';
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll';

interface SpecRow {
  label: string;
  value: string;
}

export const ProductSpecsSection: React.FC = () => {
  const { ref, fadeClass } = useFadeInOnScroll<HTMLDivElement>();
  const { productSpecs } = BRAND_CONFIG;

  const rows: SpecRow[] = [
    {
      label: 'Tên sản phẩm',
      value: 'Viên sủi nước rửa kính ô tô VINALSTAR',
    },
    {
      label: 'Quy cách đóng gói',
      value: '15 viên x 4g (1 viên pha 4 lít, 1 lọ pha 60 lít nước rửa kính)',
    },
    {
      label: 'Thành phần chính',
      value: 'Sodium Bicarbonate, Fumaric Acid, Sodium Lauryl Sulfate',
    },
    {
      label: 'Đơn vị nhập khẩu & phân phối',
      value: `${BRAND_CONFIG.companyName} — ${BRAND_CONFIG.address}`,
    },
  ];

  if (productSpecs.origin.trim()) {
    rows.push({ label: 'Xuất xứ', value: productSpecs.origin.trim() });
  }
  if (productSpecs.shelfLife.trim()) {
    rows.push({ label: 'Hạn sử dụng', value: productSpecs.shelfLife.trim() });
  }
  if (productSpecs.declarationNumber.trim()) {
    rows.push({
      label: 'Số công bố / Phiếu kiểm nghiệm',
      value: productSpecs.declarationNumber.trim(),
    });
  }

  const hasDocFile = isSafeDocumentUrl(productSpecs.declarationFileUrl);

  return (
    <section
      id="thong-tin-san-pham"
      aria-labelledby="product-specs-heading"
      className="scroll-mt-20 py-24 md:py-36 bg-white text-[#0F172A] border-t border-[#E2E8F0]"
    >
      <div ref={ref} className={`container-standard ${fadeClass}`}>
        <header className="max-w-2xl mb-14 md:mb-16 flex flex-col gap-3">
          <p className="font-label text-label-sm text-[#0E7490]">
            Minh bạch thông số
          </p>
          <h2
            id="product-specs-heading"
            className="font-cinema text-headline-lg-mobile md:text-headline-lg text-[#0B1E47] text-balance"
          >
            Thông tin sản phẩm VINALSTAR
          </h2>
          <p className="font-body text-[16px] md:text-[18px] text-[#475569]">
            Thông số quy cách, thành phần và đơn vị phân phối chính thức.
          </p>
        </header>

        <div className="border-t border-[#E2E8F0]">
          <dl className="divide-y divide-[#E2E8F0]">
            {rows.map((row) => (
              <div
                key={row.label}
                className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-8 items-baseline"
              >
                <dt className="sm:col-span-4 font-label text-[16px] font-semibold text-[#0B1E47]">
                  {row.label}
                </dt>
                <dd className="sm:col-span-8 font-body text-[16px] leading-relaxed text-[#0F172A] m-0">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          {hasDocFile && (
            <div className="pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
              <span className="font-body text-[16px] text-[#0F172A]">
                Tài liệu công bố / phiếu kiểm nghiệm sản phẩm
              </span>
              <a
                href={productSpecs.declarationFileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0B1E47] text-white hover:opacity-90 font-label text-[15px] transition"
              >
                <span>Xem file công bố</span>
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  open_in_new
                </span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
