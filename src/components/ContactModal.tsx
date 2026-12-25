import React, { useEffect, useState } from 'react';
import { BRAND_CONFIG } from '../config/brandConfig';
import { trackEvent } from '../utils/analytics';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCopied(false);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_CONFIG.phoneDigits);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = BRAND_CONFIG.phoneDigits;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
      } catch {
        // Clipboard unavailable
      }
      document.body.removeChild(textarea);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07132B]/75 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-xl bg-[#0B1626] text-white border border-white/15 shadow-2xl p-6 sm:p-8 flex flex-col gap-6"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng hộp thoại liên hệ"
          className="absolute top-3 right-3 inline-flex items-center justify-center w-11 h-11 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#56D4E3]"
        >
          <span
            className="material-symbols-outlined text-[22px]"
            aria-hidden="true"
          >
            close
          </span>
        </button>

        <div className="flex flex-col items-center text-center gap-2 pt-2">
          <span className="font-label text-label-sm text-[#56D4E3]">
            Liên hệ VINALSTAR
          </span>
          <h2
            id="contact-modal-title"
            className="font-cinema text-headline-md text-white"
          >
            Thông tin hỗ trợ sản phẩm
          </h2>
          <p className="font-body text-[16px] text-white/80">
            Liên hệ trực tiếp để được giải đáp về viên sủi rửa kính VINALSTAR.
          </p>
        </div>

        <div className="rounded-lg bg-[#111D29] border border-white/10 px-5 py-4 text-center">
          <a
            href={`tel:${BRAND_CONFIG.phoneDigits}`}
            onClick={() =>
              trackEvent('click_hotline', { location: 'contact_modal' })
            }
            className="font-cinema text-[28px] sm:text-[32px] leading-tight font-bold tracking-tight text-[#56D4E3] tabular-nums hover:underline"
          >
            {BRAND_CONFIG.phone}
          </a>
        </div>

        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={`tel:${BRAND_CONFIG.phoneDigits}`}
              onClick={() =>
                trackEvent('click_hotline', { location: 'contact_modal' })
              }
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-lg bg-[#0E7490] text-white font-label text-[15px] font-semibold hover:brightness-110 transition whitespace-nowrap"
            >
              <span
                className="material-symbols-outlined text-[20px]"
                aria-hidden="true"
              >
                call
              </span>
              <span>Gọi hotline</span>
            </a>

            <a
              href={BRAND_CONFIG.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('click_zalo', { location: 'contact_modal' })
              }
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-lg border border-white/25 bg-white/5 text-white font-label text-[15px] font-semibold hover:bg-white/10 transition whitespace-nowrap"
            >
              <span
                className="material-symbols-outlined text-[20px]"
                aria-hidden="true"
              >
                chat
              </span>
              <span>Chat Zalo</span>
            </a>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-white/15 bg-transparent text-white/85 hover:border-[#56D4E3] hover:text-[#56D4E3] font-label text-[15px] transition cursor-pointer whitespace-nowrap"
          >
            <span
              className="material-symbols-outlined text-[18px]"
              aria-hidden="true"
            >
              {copied ? 'check' : 'content_copy'}
            </span>
            <span>{copied ? 'Đã sao chép số' : 'Sao chép số điện thoại'}</span>
          </button>
        </div>

        <div className="pt-4 border-t border-white/10 text-center">
          <p className="font-body text-[14px] text-white/70">
            {BRAND_CONFIG.companyName} · Phường Phúc Lợi, TP. Hà Nội
          </p>
        </div>
      </div>
    </div>
  );
};
