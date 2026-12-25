/**
 * Cấu hình tập trung cho thương hiệu VINALSTAR (CÔNG TY TNHH VINAL).
 * Các trường đánh dấu "[cần bổ sung]" đang để trống ('') hoặc mảng rỗng ([]):
 * giao diện sẽ tự động ẩn với khách hàng khi chưa có dữ liệu thật, không tự bịa.
 */

export interface CustomerReviewScreenshot {
  id: string;
  imageSrc: string;
  alt: string;
  platform: 'Shopee' | 'TikTok Shop';
}

export const BRAND_CONFIG = {
  companyName: 'CÔNG TY TNHH VINAL',
  brandName: 'VINALSTAR',

  /** [cần bổ sung] Tên miền chính thức (vd: 'https://vinalstar.vn') */
  siteDomain: 'https://[ĐIỀN TÊN MIỀN]',

  /** Số hotline chính thức */
  phone: '0986 284 528',
  phoneDigits: '0986284528',
  zaloUrl: 'https://zalo.me/0986284528',

  /** Địa chỉ trụ sở chính thức */
  address:
    'Số nhà 21/50/9, Ngõ 201, Đường Phúc Lợi, Phường Phúc Lợi, Thành phố Hà Nội, Việt Nam',
  streetAddress: 'Số nhà 21/50/9, Ngõ 201, Đường Phúc Lợi, Phường Phúc Lợi',
  city: 'Hà Nội',
  country: 'VN',

  /** [cần bổ sung] Giá bán chính thức hiển thị ngay cạnh tên sản phẩm (vd: '149.000đ') */
  price: '',

  /** Nút hành động chính thống nhất trên toàn trang */
  primaryCtaLabel: 'Mua trên Shopee / Đặt hàng',

  /** Đường dẫn gian hàng chính hãng Shopee */
  shopeeUrl: 'https://shopee.vn/vinalauto?is_from_login=true',

  /** Đường dẫn gian hàng chính hãng TikTok Shop */
  tiktokShopUrl: 'https://vt.tiktok.com/ZStJ5wCjt/?page=TikTokShop',

  /** [cần bổ sung] Số lượng đã bán thật trên sàn (vd: '1.200+ lọ') */
  soldCount: '',

  /**
   * [cần bổ sung] Ảnh chụp màn hình đánh giá thật từ Shopee / TikTok Shop.
   * Khi mảng rỗng ([]), toàn bộ khối "Khách hàng nói gì" sẽ tự động ẩn với khách.
   */
  customerReviews: [] as CustomerReviewScreenshot[],

  /** [cần bổ sung] Thông tin pháp lý & tiêu chuẩn sản phẩm (ẩn từng dòng nếu để trống) */
  productSpecs: {
    /** [cần bổ sung] Xuất xứ sản phẩm */
    origin: '',
    /** [cần bổ sung] Hạn sử dụng */
    shelfLife: '',
    /** [cần bổ sung] Số công bố / số phiếu kiểm nghiệm */
    declarationNumber: '',
    /** [cần bổ sung] Đường dẫn file PDF phiếu công bố / kiểm nghiệm (https://... hoặc /docs/...) */
    declarationFileUrl: '',
  },

  /** [cần bổ sung] Mã số thuế doanh nghiệp (ẩn ở chân trang nếu để trống) */
  taxCode: '',

  /** [cần bổ sung] Email liên hệ doanh nghiệp (ẩn ở chân trang nếu để trống) */
  email: '',

  /**
   * Trạng thái ảnh chụp thực tế do VINALSTAR cung cấp.
   * Đặt `hasRealBeforeAfterPhotos: true` sau khi thay 2 ảnh chụp thật cùng góc máy,
   * cùng ánh sáng tại public/images/before-after/01-before.webp & 01-after.webp.
   */
  mediaReadiness: {
    hasRealBeforeAfterPhotos: false,
  },

  /** [cần bổ sung] Mã đo lường & xác minh công cụ tìm kiếm */
  tracking: {
    /** [cần bổ sung] Google Analytics 4 Measurement ID (vd: 'G-XXXXXXXXXX') */
    gaMeasurementId: '',
    /** [cần bổ sung] Meta Pixel ID (chỉ gồm chữ số) */
    metaPixelId: '',
    /** [cần bổ sung] TikTok Pixel ID */
    tiktokPixelId: '',
    /** [cần bổ sung] Mã xác minh Google Search Console (giá trị content trong meta tag) */
    googleSearchConsoleCode: '',
  },
} as const;

export function isConfiguredExternalUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isSafeDocumentUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return true;
  }
  return isConfiguredExternalUrl(trimmed);
}
