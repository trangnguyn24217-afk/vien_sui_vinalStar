import React, { useState } from 'react';
import { getPublishedFaqItems } from '../data/siteContent';
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll';

export const FaqSection: React.FC = () => {
  const { ref, fadeClass } = useFadeInOnScroll<HTMLDivElement>();
  const publishedItems = getPublishedFaqItems();
  const [openId, setOpenId] = useState<string | null>(
    publishedItems[0]?.id ?? null
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="hoi-dap"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 py-24 md:py-36 bg-[#F6F8FA] text-[#0F172A] border-t border-[#E2E8F0]"
    >
      <div ref={ref} className={`container-standard ${fadeClass}`}>
        <header className="max-w-2xl mb-14 md:mb-16 flex flex-col gap-3">
          <p className="font-label text-label-sm text-[#0E7490]">
            Hỏi đáp ngắn
          </p>
          <h2
            id="faq-heading"
            className="font-cinema text-headline-lg-mobile md:text-headline-lg text-[#0B1E47] text-balance"
          >
            Câu hỏi thường gặp về viên sủi rửa kính ô tô
          </h2>
          <p className="font-body text-[16px] md:text-[18px] text-[#475569]">
            Những câu hỏi thường gặp khi pha và sử dụng viên sủi VINALSTAR.
          </p>
        </header>

        <div className="border-t border-[#E2E8F0] divide-y divide-[#E2E8F0]">
          {publishedItems.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            return (
              <div key={item.id}>
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full min-h-[60px] py-5 flex items-center justify-between gap-6 text-left cursor-pointer hover:text-[#0E7490] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1E47] rounded-sm"
                  >
                    <span className="font-cinema text-[18px] leading-snug font-semibold text-[#0B1E47]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`material-symbols-outlined text-[22px] text-[#0B1E47] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      expand_more
                    </span>
                  </button>
                </h3>

                {/* Câu trả lời luôn nằm trong DOM kể cả khi đang thu gọn để tối ưu SEO */}
                <div
                  id={panelId}
                  role="region"
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="font-body text-[16px] leading-relaxed text-[#475569] pb-6 max-w-3xl">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
