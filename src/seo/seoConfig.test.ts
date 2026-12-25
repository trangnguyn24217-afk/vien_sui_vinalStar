import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getRouteSeoMetadata,
  isKnownRoute,
  normalizeRoutePath,
  renderSeoHeadTags,
} from './seoConfig';
import { BRAND_CONFIG, isConfiguredExternalUrl } from '../config/brandConfig';
import { FAQ_ITEMS, getPublishedFaqItems } from '../data/siteContent';
import {
  isValidGaId,
  isValidMetaPixelId,
  isValidSearchConsoleCode,
  isValidTiktokPixelId,
} from '../utils/analytics';
import { MEDIA_MANIFEST } from '../constants/mediaManifest';
import { computeScrollStoryState } from '../utils/scrollStory';
import {
  getNextImageFallbackStage,
  getPictureWrapperClass,
  resolveAssetUrl,
  resolveSrcSet,
} from '../utils/assetUrl';

test('normalizeRoutePath and isKnownRoute classify home, policy, and 404 paths', () => {
  assert.equal(normalizeRoutePath('/gioi-thieu/'), '/gioi-thieu');
  assert.equal(isKnownRoute('/'), true);
  assert.equal(isKnownRoute('/gioi-thieu'), true);
  assert.equal(isKnownRoute('/chinh-sach-doi-tra'), true);
  assert.equal(isKnownRoute('/chinh-sach-van-chuyen'), true);
  assert.equal(isKnownRoute('/chinh-sach-bao-mat'), true);
  assert.equal(isKnownRoute('/khong-ton-tai'), false);

  const notFoundSeo = getRouteSeoMetadata('/khong-ton-tai');
  assert.equal(notFoundSeo.statusCode, 404);
  assert.equal(notFoundSeo.robots, 'noindex, follow');
});

test('FAQ_ITEMS includes 5 published items and 3 pending placeholder questions', () => {
  assert.equal(FAQ_ITEMS.length, 8);
  assert.equal(getPublishedFaqItems().length, 5);
  const pendingQuestions = FAQ_ITEMS.filter((q) => !q.answer).map((q) => q.question);
  assert.deepEqual(pendingQuestions, [
    'Pha sai tỷ lệ thì sao?',
    'Pha xong để được bao lâu?',
    'Một lọ dùng được bao lâu?',
  ]);
});

test('home page JSON-LD includes Organization, Product (no offers), FAQPage, HowTo, VideoObject', () => {
  const seo = getRouteSeoMetadata('/');
  assert.equal(seo.statusCode, 200);
  const graph = seo.jsonLd['@graph'] as Array<Record<string, unknown>>;
  assert.deepEqual(
    graph.map((n) => n['@type']),
    ['Organization', 'Product', 'FAQPage', 'HowTo', 'VideoObject']
  );

  const product = graph.find((n) => n['@type'] === 'Product')!;
  assert.equal('offers' in product, false);

  const html = renderSeoHeadTags('/');
  assert.match(html, /Google Search Console/);
  assert.match(html, /Google Analytics/);
  assert.match(html, /Meta Pixel/);
  assert.match(html, /TikTok Pixel/);
});

test('official Shopee and TikTok Shop URLs are configured and valid HTTPS links', () => {
  assert.equal(
    BRAND_CONFIG.shopeeUrl,
    'https://shopee.vn/vinalauto?is_from_login=true'
  );
  assert.equal(
    BRAND_CONFIG.tiktokShopUrl,
    'https://vt.tiktok.com/ZStJ5wCjt/?page=TikTokShop'
  );
  assert.equal(isConfiguredExternalUrl(BRAND_CONFIG.shopeeUrl), true);
  assert.equal(isConfiguredExternalUrl(BRAND_CONFIG.tiktokShopUrl), true);
});

test('analytics ID validators reject placeholders and injection attempts', () => {
  assert.equal(isValidGaId('G-ABC1234567'), true);
  assert.equal(isValidGaId('[ID]'), false);
  assert.equal(isValidGaId("G-123');alert(1);//"), false);
  assert.equal(isValidMetaPixelId('123456789012345'), true);
  assert.equal(isValidMetaPixelId('[ID]'), false);
  assert.equal(isValidTiktokPixelId('C1234567890ABC'), true);
  assert.equal(isValidTiktokPixelId('<script>'), false);
  assert.equal(isValidSearchConsoleCode('abcDEF1234567890_xyz'), true);
  assert.equal(isValidSearchConsoleCode('[MÃ]'), false);
});

test('computeScrollStoryState caps scale at 1.05 and scrubs dissolve chapter smoothly', () => {
  for (let step = 0; step <= 20; step++) {
    const state = computeScrollStoryState(step / 20, 4, 2);
    assert.ok(state.activeIndex >= 0 && state.activeIndex <= 3);
    for (const s of state.chapterScales) {
      assert.ok(s >= 1 && s <= 1.05, `scale ${s} exceeded 1.05`);
    }
    for (const o of state.chapterOpacities) {
      assert.ok(o >= 0 && o <= 1, `opacity ${o} out of range`);
    }
  }
  const midDissolve = computeScrollStoryState(0.625, 4, 2);
  assert.equal(midDissolve.activeIndex, 2);
  assert.equal(midDissolve.dissolveProgress, 0.5);
});

test('MEDIA_MANIFEST provides Retina 2x/1x AVIF+WebP srcsets, aspect ratios, and LQIP blur placeholders', () => {
  // Hero desktop 16:9 & mobile 4:5
  assert.equal(
    Number((MEDIA_MANIFEST.heroDesktop.width / MEDIA_MANIFEST.heroDesktop.height).toFixed(2)),
    Number((16 / 9).toFixed(2))
  );
  assert.equal(
    Number((MEDIA_MANIFEST.heroMobile.width / MEDIA_MANIFEST.heroMobile.height).toFixed(2)),
    Number((4 / 5).toFixed(2))
  );
  // Macro 1:1
  assert.equal(MEDIA_MANIFEST.macroTablet.width, MEDIA_MANIFEST.macroTablet.height);
  assert.equal(MEDIA_MANIFEST.macroBubbles.width, MEDIA_MANIFEST.macroBubbles.height);
  assert.equal(MEDIA_MANIFEST.macroDroplets.width, MEDIA_MANIFEST.macroDroplets.height);
  // Contextual 3:2
  assert.equal(MEDIA_MANIFEST.contextWindshield.width / MEDIA_MANIFEST.contextWindshield.height, 1.5);
  assert.equal(MEDIA_MANIFEST.step1.width / MEDIA_MANIFEST.step1.height, 1.5);

  for (const [key, asset] of Object.entries(MEDIA_MANIFEST)) {
    assert.match(asset.avifSrcSet, /\.avif /, `${key} missing AVIF srcset`);
    assert.match(asset.webpSrcSet, /\.webp /, `${key} missing WebP srcset`);
    assert.match(asset.blurDataUrl, /^data:image\/webp;base64,/, `${key} missing LQIP blur`);
  }

  // Illustrative before/after stays hidden until real photos are provided
  assert.equal(BRAND_CONFIG.mediaReadiness.hasRealBeforeAfterPhotos, false);
});

test('assetUrl helpers support root, subpath, relative deploys and 3-stage image fallback', () => {
  assert.equal(resolveAssetUrl('/images/optimized/hero-desktop-2x.webp', '/'), '/images/optimized/hero-desktop-2x.webp');
  assert.equal(resolveAssetUrl('/images/optimized/hero-desktop-2x.webp', '/vinalstar/'), '/vinalstar/images/optimized/hero-desktop-2x.webp');
  assert.equal(resolveAssetUrl('/images/optimized/hero-desktop-2x.webp', './'), './images/optimized/hero-desktop-2x.webp');
  assert.equal(resolveAssetUrl('https://cdn.example.com/a.webp', '/vinalstar/'), 'https://cdn.example.com/a.webp');

  assert.equal(
    resolveSrcSet('/images/optimized/a-1x.avif 600w, /images/optimized/a-2x.avif 1200w', '/vinalstar/'),
    '/vinalstar/images/optimized/a-1x.avif 600w, /vinalstar/images/optimized/a-2x.avif 1200w'
  );

  // Multi-stage AVIF -> WebP -> direct src -> failed recovery chain
  assert.equal(getNextImageFallbackStage('picture', true), 'webp-direct');
  assert.equal(getNextImageFallbackStage('webp-direct', true), 'src-fallback');
  assert.equal(getNextImageFallbackStage('src-fallback', true), 'failed');
  assert.equal(getNextImageFallbackStage('src-fallback', false), 'failed');

  // Layout-safe <picture> wrapper (never fragile display:contents)
  assert.equal(getPictureWrapperClass('absolute inset-0 w-full h-full object-cover'), 'absolute inset-0 block w-full h-full');
  assert.equal(getPictureWrapperClass('w-full h-full object-cover'), 'block w-full h-full');
});


