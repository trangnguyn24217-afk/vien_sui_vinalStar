import { BRAND_CONFIG } from '../config/brandConfig';
import {
  CORPORATE_PAGES,
  HOW_TO_STEPS,
  getPublishedFaqItems,
  isCorporatePageSlug,
} from '../data/siteContent';
import { renderTrackingHeadTags } from '../utils/analytics';

export interface RouteSeoMetadata {
  path: string;
  statusCode: 200 | 404;
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  ogUrl: string;
  ogImage: string;
  ogImageAlt: string;
  robots?: string;
  jsonLd: Record<string, unknown>;
}

export function normalizeRoutePath(rawPath: string): string {
  const withoutQuery = rawPath.split('?')[0].split('#')[0];
  if (!withoutQuery || withoutQuery === '/') return '/';
  return withoutQuery.replace(/\/+$/, '') || '/';
}

export function isKnownRoute(rawPath: string): boolean {
  const path = normalizeRoutePath(rawPath);
  return path === '/' || isCorporatePageSlug(path);
}

export function getCanonicalOrigin(): string {
  const envUrl =
    typeof process !== 'undefined' && process.env && process.env.SITE_URL
      ? process.env.SITE_URL
      : '';
  const raw = (envUrl || BRAND_CONFIG.siteDomain).trim().replace(/\/+$/, '');
  return raw;
}

export function toAbsoluteSiteUrl(relativePath: string): string {
  const origin = getCanonicalOrigin();
  const normalized = relativePath.startsWith('/')
    ? relativePath
    : `/${relativePath}`;
  return `${origin}${normalized}`;
}

export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    '@type': 'Organization',
    '@id': toAbsoluteSiteUrl('/#organization'),
    name: BRAND_CONFIG.companyName,
    url: toAbsoluteSiteUrl('/'),
    logo: toAbsoluteSiteUrl('/images/vinalstar-logo.webp'),
    brand: {
      '@type': 'Brand',
      name: BRAND_CONFIG.brandName,
    },
    telephone: BRAND_CONFIG.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BRAND_CONFIG.streetAddress,
      addressLocality: BRAND_CONFIG.city,
      addressCountry: BRAND_CONFIG.country,
    },
  };
}

export function buildHomeJsonLd(): Record<string, unknown> {
  const productUrl = toAbsoluteSiteUrl('/');
  const publishedFaqs = getPublishedFaqItems();

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationSchema(),
      {
        '@type': 'Product',
        '@id': toAbsoluteSiteUrl('/#product'),
        name: 'Viên sủi nước rửa kính ô tô VINALSTAR',
        description:
          'Viên sủi nước rửa kính ô tô VINALSTAR quy cách 15 viên x 4g, pha theo tỷ lệ 1 viên với 4 lít nước sạch, hỗ trợ làm sạch bụi bẩn, dầu mỡ, vết côn trùng trên kính lái và giúp cần gạt êm hơn.',
        brand: {
          '@type': 'Brand',
          name: BRAND_CONFIG.brandName,
        },
        manufacturer: {
          '@id': toAbsoluteSiteUrl('/#organization'),
        },
        size: '15 viên x 4g',
        image: [
          toAbsoluteSiteUrl('/images/vinalstar-product.webp'),
          toAbsoluteSiteUrl('/images/og-vinalstar.jpg'),
        ],
        url: productUrl,
      },
      {
        '@type': 'FAQPage',
        '@id': toAbsoluteSiteUrl('/#faq'),
        mainEntity: publishedFaqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
      {
        '@type': 'HowTo',
        '@id': toAbsoluteSiteUrl('/#howto'),
        name: 'Cách pha viên sủi nước rửa kính ô tô VINALSTAR trong 3 bước',
        description:
          'Hướng dẫn pha 1 viên sủi nước rửa kính ô tô VINALSTAR với 4 lít nước sạch chỉ trong 3 bước.',
        supply: [
          {
            '@type': 'HowToSupply',
            name: '1 viên sủi nước rửa kính ô tô VINALSTAR (4g)',
          },
          {
            '@type': 'HowToSupply',
            name: '4 lít nước sạch',
          },
        ],
        step: HOW_TO_STEPS.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: step.title,
          text: step.detail,
          image: toAbsoluteSiteUrl(step.imagePath),
        })),
      },
      {
        '@type': 'VideoObject',
        '@id': toAbsoluteSiteUrl('/#video'),
        name: 'Video trải nghiệm viên sủi nước rửa kính ô tô VINALSTAR hòa tan trong nước',
        description:
          'Viên sủi đậm đặc VINALSTAR hòa tan nhanh trong nước sạch — 1 viên pha 4 lít, 1 lọ 15 viên pha 60 lít nước rửa kính.',
        thumbnailUrl: [toAbsoluteSiteUrl('/images/video-poster.webp')],
        contentUrl: toAbsoluteSiteUrl('/media/vinalstar-dissolve-scroll.mp4'),
        uploadDate: '2026-01-01',
        duration: 'PT2S',
        publisher: {
          '@id': toAbsoluteSiteUrl('/#organization'),
        },
      },
    ],
  };
}

export function getRouteSeoMetadata(rawPath: string): RouteSeoMetadata {
  const path = normalizeRoutePath(rawPath);
  const ogImage = toAbsoluteSiteUrl('/images/og-vinalstar.jpg');
  const ogImageAlt =
    'Viên sủi nước rửa kính ô tô VINALSTAR — Sạch bóng kính lái mọi cơn mưa';

  if (path === '/') {
    const homeUrl = toAbsoluteSiteUrl('/');
    return {
      path: '/',
      statusCode: 200,
      title: 'VINALSTAR — Viên Sủi Nước Rửa Kính Ô Tô | 1 Viên Pha 4 Lít',
      description:
        'Viên sủi nước rửa kính ô tô VINALSTAR — 1 viên 4g pha 4 lít nước sạch, hỗ trợ làm sạch bụi bẩn, dầu mỡ, vết côn trùng trên kính lái và giúp cần gạt êm hơn.',
      canonicalUrl: homeUrl,
      ogType: 'website',
      ogUrl: homeUrl,
      ogImage,
      ogImageAlt,
      jsonLd: buildHomeJsonLd(),
    };
  }

  if (isCorporatePageSlug(path)) {
    const page = CORPORATE_PAGES[path];
    const canonicalUrl = toAbsoluteSiteUrl(page.slug);
    return {
      path: page.slug,
      statusCode: 200,
      title: page.title,
      description: page.metaDescription,
      canonicalUrl,
      ogType: 'article',
      ogUrl: canonicalUrl,
      ogImage,
      ogImageAlt,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          buildOrganizationSchema(),
          {
            '@type': 'WebPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: page.title,
            description: page.metaDescription,
            inLanguage: 'vi',
            isPartOf: {
              '@id': toAbsoluteSiteUrl('/#organization'),
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Trang chủ',
                item: toAbsoluteSiteUrl('/'),
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: page.navLabel,
                item: canonicalUrl,
              },
            ],
          },
        ],
      },
    };
  }

  const homeUrl = toAbsoluteSiteUrl('/');
  return {
    path,
    statusCode: 404,
    title: 'Không tìm thấy trang (404) | VINALSTAR',
    description:
      'Đường dẫn bạn truy cập không tồn tại. Vui lòng quay lại trang chủ VINALSTAR để xem thông tin sản phẩm.',
    canonicalUrl: homeUrl,
    ogType: 'website',
    ogUrl: homeUrl,
    ogImage,
    ogImageAlt,
    robots: 'noindex, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [buildOrganizationSchema()],
    },
  };
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderSeoHeadTags(rawPath: string): string {
  const seo = getRouteSeoMetadata(rawPath);
  const safeJsonLd = JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c');

  const lines = [
    `<title>${escapeHtmlAttr(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
    seo.robots
      ? `<meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />`
      : '',
    `<link rel="canonical" href="${escapeHtmlAttr(seo.canonicalUrl)}" />`,
    `<meta property="og:type" content="${seo.ogType}" />`,
    `<meta property="og:locale" content="vi_VN" />`,
    `<meta property="og:site_name" content="${escapeHtmlAttr(BRAND_CONFIG.brandName)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(seo.ogUrl)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(seo.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
    renderTrackingHeadTags(),
    `<script type="application/ld+json">${safeJsonLd}</script>`,
  ].filter(Boolean);

  return lines.join('\n    ');
}

export function syncClientDocumentSeo(rawPath: string): void {
  if (typeof document === 'undefined') return;
  const seo = getRouteSeoMetadata(rawPath);

  document.title = seo.title;

  const setMeta = (
    selector: string,
    attrName: 'name' | 'property',
    attrVal: string,
    content: string
  ) => {
    let el = document.head.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrVal);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', seo.description);
  setMeta('meta[property="og:type"]', 'property', 'og:type', seo.ogType);
  setMeta('meta[property="og:url"]', 'property', 'og:url', seo.ogUrl);
  setMeta('meta[property="og:title"]', 'property', 'og:title', seo.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', seo.description);
  setMeta('meta[property="og:image"]', 'property', 'og:image', seo.ogImage);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);
  setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', seo.ogImage);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', seo.canonicalUrl);

  let ldScript = document.head.querySelector<HTMLScriptElement>('script[type="application/ld+json"]');
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.setAttribute('type', 'application/ld+json');
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(seo.jsonLd);
}
