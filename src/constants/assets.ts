import { MEDIA_MANIFEST } from './mediaManifest';

const assetUrl = (relativePath: string): string => {
  const normalizedPath = relativePath.replace(/^\/+/, '');
  return `/${normalizedPath}`;
};

export { MEDIA_MANIFEST };
export type { ResponsiveImageAsset } from './mediaManifest';

export const VINALSTAR_IMAGES = {
  logo: assetUrl('images/vinalstar-logo.webp'),
  logoDark: assetUrl('images/vinalstar-logo.webp'),
  ogImage: assetUrl('images/og-vinalstar.jpg'),

  // Ảnh sản phẩm thật độ phân giải cao (không vẽ lại, không biến dạng)
  heroDesktop: MEDIA_MANIFEST.heroDesktop.src,
  heroMobile: MEDIA_MANIFEST.heroMobile.src,
  tubeNoBg: MEDIA_MANIFEST.productStudio.src,

  // Video viên sủi tan trong nước cắt gọn, không âm thanh, không chữ chèn — điều khiển theo vị trí cuộn
  dissolveScrollVideo: assetUrl('media/vinalstar-dissolve-scroll.mp4'),
  videoDemo: assetUrl('media/vinalstar-demo.mp4'),
  videoPoster: assetUrl('images/video-poster.webp'),

  // Ảnh cận cảnh & bối cảnh đã cân màu đồng nhất
  macroTablet: MEDIA_MANIFEST.macroTablet.src,
  macroBubbles: MEDIA_MANIFEST.macroBubbles.src,
  macroDroplets: MEDIA_MANIFEST.macroDroplets.src,
  macroDissolve: MEDIA_MANIFEST.macroBubbles.src,
  splitWindshield: MEDIA_MANIFEST.contextWindshield.src,
  rainBeading: MEDIA_MANIFEST.contextWindshield.src,
  mountainRain: MEDIA_MANIFEST.contextRainPass.src,
  dustyRoad: MEDIA_MANIFEST.contextDustyRoad.src,
  sunGlare: MEDIA_MANIFEST.contextSunGlare.src,

  useKinhLai: MEDIA_MANIFEST.contextWindshield.src,
  useCuaSoGuong: MEDIA_MANIFEST.contextWindowMirror.src,
  useBotSach: MEDIA_MANIFEST.contextFoam.src,
  useCanGat: MEDIA_MANIFEST.contextWiper.src,
  useDenPha: assetUrl('images/uses/05-den-pha.webp'),

  step1: MEDIA_MANIFEST.step1.src,
  step2: MEDIA_MANIFEST.step2.src,
  step3: MEDIA_MANIFEST.step3.src,

  // [cần bổ sung] Thay bằng ảnh kính lái trước & sau chụp thực tế cùng góc máy, cùng ánh sáng
  beforeAfterBefore: MEDIA_MANIFEST.beforePhoto.src,
  beforeAfterAfter: MEDIA_MANIFEST.afterPhoto.src,
} as const;
