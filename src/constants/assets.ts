import { MEDIA_MANIFEST } from './mediaManifest';
import { resolveAssetUrl } from '../utils/assetUrl';

const assetUrl = (relativePath: string): string => resolveAssetUrl(relativePath);

export { MEDIA_MANIFEST };
export type { ResponsiveImageAsset } from './mediaManifest';

export const VINALSTAR_IMAGES = {
  logo: assetUrl('images/vinalstar-logo.webp'),
  logoDark: assetUrl('images/vinalstar-logo.webp'),
  ogImage: assetUrl('images/og-vinalstar.jpg'),

  // Ảnh sản phẩm thật độ phân giải cao (không vẽ lại, không biến dạng)
  heroDesktop: assetUrl(MEDIA_MANIFEST.heroDesktop.src),
  heroMobile: assetUrl(MEDIA_MANIFEST.heroMobile.src),
  tubeNoBg: assetUrl(MEDIA_MANIFEST.productStudio.src),

  // Video viên sủi tan trong nước cắt gọn, không âm thanh, không chữ chèn — điều khiển theo vị trí cuộn
  dissolveScrollVideo: assetUrl('media/vinalstar-dissolve-scroll.mp4'),
  videoPoster: assetUrl('images/video-poster.webp'),

  // Ảnh cận cảnh & bối cảnh đã cân màu đồng nhất
  macroTablet: assetUrl(MEDIA_MANIFEST.macroTablet.src),
  macroBubbles: assetUrl(MEDIA_MANIFEST.macroBubbles.src),
  macroDroplets: assetUrl(MEDIA_MANIFEST.macroDroplets.src),
  macroDissolve: assetUrl(MEDIA_MANIFEST.macroBubbles.src),
  splitWindshield: assetUrl(MEDIA_MANIFEST.contextWindshield.src),
  rainBeading: assetUrl(MEDIA_MANIFEST.contextWindshield.src),
  mountainRain: assetUrl(MEDIA_MANIFEST.contextRainPass.src),
  dustyRoad: assetUrl(MEDIA_MANIFEST.contextDustyRoad.src),
  sunGlare: assetUrl(MEDIA_MANIFEST.contextSunGlare.src),

  useKinhLai: assetUrl(MEDIA_MANIFEST.contextWindshield.src),
  useCuaSoGuong: assetUrl(MEDIA_MANIFEST.contextWindowMirror.src),
  useBotSach: assetUrl(MEDIA_MANIFEST.contextFoam.src),
  useCanGat: assetUrl(MEDIA_MANIFEST.contextWiper.src),

  step1: assetUrl(MEDIA_MANIFEST.step1.src),
  step2: assetUrl(MEDIA_MANIFEST.step2.src),
  step3: assetUrl(MEDIA_MANIFEST.step3.src),

  // [cần bổ sung] Thay bằng ảnh kính lái trước & sau chụp thực tế cùng góc máy, cùng ánh sáng
  beforeAfterBefore: assetUrl(MEDIA_MANIFEST.beforePhoto.src),
  beforeAfterAfter: assetUrl(MEDIA_MANIFEST.afterPhoto.src),
} as const;
