import React from 'react';
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll';

interface MetricItem {
  value: string;
  description: string;
}

const METRICS: MetricItem[] = [
  { value: '4g', description: 'Mỗi viên nén đậm đặc' },
  { value: '4 lít', description: 'Nước sạch pha cùng 1 viên' },
  { value: '60 lít', description: 'Dung dịch rửa kính mỗi lọ 15 viên' },
];

export const MetricsSection: React.FC = () => {
  const { ref, fadeClass } = useFadeInOnScroll<HTMLDivElement>();

  return (
    <section
      id="scene-metrics"
      aria-labelledby="metrics-heading"
      className="scroll-mt-20 py-24 md:py-36 bg-[#F6F8FA] text-[#0F172A] border-y border-[#E2E8F0]"
    >
      <div
        ref={ref}
        className={`container-standard flex flex-col gap-16 md:gap-20 ${fadeClass}`}
      >
        <header className="max-w-2xl flex flex-col gap-3">
          <p className="font-label text-label-sm text-[#0E7490]">
            Định lượng cô đặc
          </p>
          <h2
            id="metrics-heading"
            className="font-cinema text-headline-lg-mobile md:text-headline-lg text-[#0B1E47] text-balance"
          >
            1 lọ 15 viên = 60 lít nước rửa kính
          </h2>
          <p className="font-body text-[16px] md:text-[18px] text-[#475569]">
            Gọn nhẹ trong cốp xe, dễ pha đúng tỷ lệ 1 viên / 4 lít nước sạch.
          </p>
        </header>

        {/* Nền trơn, con số thật to, chữ mô tả nhỏ gọn bên dưới, không ảnh nền */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10 pt-4 border-t border-[#E2E8F0]">
          {METRICS.map((metric) => (
            <div key={metric.value} className="flex flex-col gap-3 pt-4">
              <span className="font-cinema text-[56px] sm:text-[68px] lg:text-[80px] leading-none font-bold tracking-tight text-[#0B1E47] tabular-nums">
                {metric.value}
              </span>
              <span className="font-body text-[16px] text-[#475569]">
                {metric.description}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
