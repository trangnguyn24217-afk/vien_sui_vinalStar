import React from 'react';
import { BRAND_CONFIG } from '../config/brandConfig';
import {
  CORPORATE_PAGE_LIST,
  type CorporatePageData,
  type CorporatePageSlug,
} from '../data/siteContent';

interface CorporatePolicyPageProps {
  page: CorporatePageData;
  onNavigate: (path: string, targetSectionId?: string) => void;
}

export const CorporatePolicyPage: React.FC<CorporatePolicyPageProps> = ({
  page,
  onNavigate,
}) => {
  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    targetPath: string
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
    event.preventDefault();
    onNavigate(targetPath);
  };

  return (
    <>
      <section className="bg-[#0B1626] text-white border-b border-white/10 py-16 md:py-24">
        <div className="container-standard">
          <nav
            aria-label="Đường dẫn trang"
            className="flex items-center flex-wrap gap-2 text-[15px] text-white/70 mb-6"
          >
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="hover:text-[#56D4E3] transition-colors"
            >
              Trang chủ
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-white font-medium">{page.navLabel}</span>
          </nav>

          <p className="font-label text-label-sm text-[#56D4E3] mb-3">
            {page.eyebrow}
          </p>
          <h1 className="font-cinema text-display-lg-mobile md:text-display-lg text-white text-balance">
            {page.heading}
          </h1>
          <p className="font-body text-[16px] md:text-[18px] leading-relaxed text-white/80 max-w-3xl mt-4">
            {page.intro}
          </p>
        </div>
      </section>

      <section className="bg-[#F6F8FA] text-[#0F172A] py-16 md:py-24">
        <div className="container-standard grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <article className="lg:col-span-8 card-standard bg-white p-8 sm:p-10 flex flex-col gap-10">
            {page.sections.map((section) => (
              <div key={section.heading} className="flex flex-col gap-3">
                <h2 className="font-cinema text-[22px] leading-snug text-[#0B1E47]">
                  {section.heading}
                </h2>
                {section.paragraphs.length > 0 ? (
                  <div className="flex flex-col gap-2.5">
                    {section.paragraphs.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="font-body text-[16px] leading-relaxed text-[#0F172A]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-lg bg-[#F6F8FA] border border-[#E2E8F0] p-5">
                    <p className="font-body text-[16px] leading-relaxed text-[#475569]">
                      Nội dung mục này đang được {BRAND_CONFIG.companyName} cập
                      nhật chính thức. Quý khách cần giải đáp trực tiếp vui lòng
                      liên hệ Hotline{' '}
                      <a
                        href={`tel:${BRAND_CONFIG.phoneDigits}`}
                        className="font-semibold text-[#0B1E47] underline underline-offset-2 tabular-nums"
                      >
                        {BRAND_CONFIG.phone}
                      </a>
                      .
                    </p>
                  </div>
                )}
              </div>
            ))}

            <div className="pt-6 border-t border-[#E2E8F0]">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="inline-flex items-center gap-2 min-h-[48px] px-6 py-2.5 rounded-lg bg-[#0B1E47] text-white hover:opacity-90 font-label text-[15px] transition"
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  aria-hidden="true"
                >
                  arrow_back
                </span>
                <span>Quay lại trang sản phẩm VINALSTAR</span>
              </a>
            </div>
          </article>

          <aside className="lg:col-span-4 card-standard bg-white p-6 flex flex-col gap-3">
            <h2 className="font-cinema text-[17px] text-[#0B1E47] pb-3 border-b border-[#E2E8F0]">
              Thông tin &amp; Chính sách
            </h2>
            <nav
              aria-label="Danh mục trang thông tin doanh nghiệp"
              className="flex flex-col gap-1.5"
            >
              {CORPORATE_PAGE_LIST.map((item) => {
                const isActive = item.slug === (page.slug as CorporatePageSlug);
                return (
                  <a
                    key={item.slug}
                    href={item.slug}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, item.slug)}
                    className={`min-h-[44px] px-3.5 py-2.5 rounded-lg flex items-center font-body text-[16px] transition-colors ${
                      isActive
                        ? 'bg-[#0B1E47] text-white font-semibold'
                        : 'text-[#0F172A] hover:bg-[#F6F8FA] hover:text-[#0B1E47]'
                    }`}
                  >
                    {item.navLabel}
                  </a>
                );
              })}
            </nav>
          </aside>
        </div>
      </section>
    </>
  );
};
