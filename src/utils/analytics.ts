import { BRAND_CONFIG } from '../config/brandConfig';

export type TrackingEventName =
  | 'click_buy'
  | 'click_zalo'
  | 'click_hotline'
  | 'submit_order_form';

export interface TrackingEventPayload {
  location?: string;
  quantity?: number;
  destination?: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    ttq?: {
      track?: (event: string, params?: Record<string, unknown>) => void;
    };
  }
}

export function isValidGaId(id: string): boolean {
  return /^G-[A-Z0-9]{4,20}$/i.test(id.trim());
}

export function isValidMetaPixelId(id: string): boolean {
  return /^\d{8,20}$/.test(id.trim());
}

export function isValidTiktokPixelId(id: string): boolean {
  return /^[A-Z0-9]{10,30}$/i.test(id.trim());
}

export function isValidSearchConsoleCode(code: string): boolean {
  return /^[A-Za-z0-9_-]{16,120}$/.test(code.trim());
}

/**
 * Tạo các thẻ xác minh Google Search Console và mã đo lường GA4 / Meta Pixel / TikTok Pixel
 * để nhúng vào <head> khi SSR. Chỉ xuất script khi ID hợp lệ, không xuất script rỗng.
 */
export function renderTrackingHeadTags(): string {
  const tags: string[] = [];
  const {
    gaMeasurementId,
    metaPixelId,
    tiktokPixelId,
    googleSearchConsoleCode,
  } = BRAND_CONFIG.tracking;

  if (isValidSearchConsoleCode(googleSearchConsoleCode)) {
    tags.push(
      `<meta name="google-site-verification" content="${googleSearchConsoleCode.trim()}" />`
    );
  } else {
    tags.push(
      '<!-- [cần bổ sung] Google Search Console: điền googleSearchConsoleCode trong src/config/brandConfig.ts -->'
    );
  }

  if (isValidGaId(gaMeasurementId)) {
    const id = gaMeasurementId.trim();
    tags.push(
      `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>`,
      `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');</script>`
    );
  } else {
    tags.push(
      '<!-- [cần bổ sung] Google Analytics (GA4): điền gaMeasurementId trong src/config/brandConfig.ts -->'
    );
  }

  if (isValidMetaPixelId(metaPixelId)) {
    const id = metaPixelId.trim();
    tags.push(
      `<script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${id}');fbq('track','PageView');</script>`
    );
  } else {
    tags.push(
      '<!-- [cần bổ sung] Meta Pixel: điền metaPixelId trong src/config/brandConfig.ts -->'
    );
  }

  if (isValidTiktokPixelId(tiktokPixelId)) {
    const id = tiktokPixelId.trim();
    tags.push(
      `<script>!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.load=function(e){var i="https://analytics.tiktok.com/i18n/pixel/events.js";var o=d.createElement("script");o.type="text/javascript";o.async=!0;o.src=i+"?sdkid="+e+"&lib="+t;var a=d.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};ttq.load('${id}');ttq.page();}(window,document,'ttq');</script>`
    );
  } else {
    tags.push(
      '<!-- [cần bổ sung] TikTok Pixel: điền tiktokPixelId trong src/config/brandConfig.ts -->'
    );
  }

  return tags.join('\n    ');
}

/**
 * Ghi nhận sự kiện chuyển đổi đồng thời sang GA4, Meta Pixel và TikTok Pixel (nếu đã kích hoạt).
 */
export function trackEvent(
  eventName: TrackingEventName,
  payload: TrackingEventPayload = {}
): void {
  if (typeof window === 'undefined') return;

  const eventParams: Record<string, unknown> = {
    brand: BRAND_CONFIG.brandName,
    ...payload,
  };

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, eventParams);
  }

  if (typeof window.fbq === 'function') {
    const metaMap: Record<TrackingEventName, string> = {
      click_buy: 'InitiateCheckout',
      click_zalo: 'Contact',
      click_hotline: 'Contact',
      submit_order_form: 'Lead',
    };
    window.fbq('track', metaMap[eventName], {
      content_name: eventName,
      ...eventParams,
    });
  }

  if (window.ttq && typeof window.ttq.track === 'function') {
    const tiktokMap: Record<TrackingEventName, string> = {
      click_buy: 'InitiateCheckout',
      click_zalo: 'Contact',
      click_hotline: 'Contact',
      submit_order_form: 'SubmitForm',
    };
    window.ttq.track(tiktokMap[eventName], {
      content_name: eventName,
      ...eventParams,
    });
  }
}
