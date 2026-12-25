import { BRAND_CONFIG } from '../config/brandConfig';

export interface FaqItem {
  id: string;
  question: string;
  /** Để rỗng ('') khi chưa có câu trả lời xác nhận — sẽ ẩn với khách cho đến khi điền */
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-liters',
    question: 'Một viên pha được bao nhiêu lít?',
    answer:
      'Mỗi viên sủi pha cùng 4 lít nước sạch để tạo dung dịch rửa kính dùng ngay. Nên pha đúng tỷ lệ hướng dẫn trên bao bì để đảm bảo hiệu quả làm sạch.',
  },
  {
    id: 'faq-safe',
    question: 'Có an toàn cho sơn và cần gạt không?',
    answer:
      'Dung dịch pha đúng tỷ lệ hỗ trợ cần gạt vận hành êm hơn trên bề mặt kính lái. Mức độ tương thích chi tiết với các lớp phủ sơn đặc biệt và gioăng cao su cần xác nhận từ nhà sản xuất.',
  },
  {
    id: 'faq-water',
    question: 'Nên dùng nước gì để pha?',
    answer:
      'Nên dùng nước sạch, ít cặn khoáng để hạn chế đóng cặn trong bình chứa và đầu phun. Tránh dùng nước chưa lọc hoặc nước có nhiều tạp chất.',
  },
  {
    id: 'faq-weather',
    question: 'Dùng trong mùa mưa và mùa nóng có khác không?',
    answer:
      'Tỷ lệ pha tiêu chuẩn vẫn là 1 viên với 4 lít nước sạch cho cả mùa mưa và mùa nóng. Khuyến nghị ngưỡng nhiệt độ sử dụng tối ưu trong điều kiện thời tiết khắc nghiệt cần xác nhận từ nhà sản xuất.',
  },
  {
    id: 'faq-storage',
    question: 'Bảo quản viên sủi thế nào?',
    answer:
      'Đậy kín nắp lọ ngay sau khi lấy viên, để nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và để xa tầm tay trẻ em. Thời hạn sử dụng cụ thể sau khi mở nắp cần xác nhận từ nhà sản xuất.',
  },
  // [cần bổ sung] Điền câu trả lời xác nhận vào 3 mục dưới đây để tự động hiển thị trên trang & FAQPage JSON-LD
  {
    id: 'faq-wrong-ratio',
    question: 'Pha sai tỷ lệ thì sao?',
    answer: '',
  },
  {
    id: 'faq-mixed-shelf-life',
    question: 'Pha xong để được bao lâu?',
    answer: '',
  },
  {
    id: 'faq-bottle-duration',
    question: 'Một lọ dùng được bao lâu?',
    answer: '',
  },
];

export function getPublishedFaqItems(): FaqItem[] {
  return FAQ_ITEMS.filter((item) => item.answer.trim().length > 0);
}

export interface HowToStepItem {
  number: string;
  title: string;
  detail: string;
  imagePath: string;
  alt: string;
}

export const HOW_TO_STEPS: HowToStepItem[] = [
  {
    number: '01',
    title: 'Thả 1 viên',
    detail:
      'Thả 1 viên sủi nước rửa kính VINALSTAR (4g) vào bình chứa nước rửa kính hoặc can pha.',
    imagePath: '/images/steps/step-1.webp',
    alt: 'Bước 1: Thả 1 viên sủi VINALSTAR vào bình nước rửa kính ô tô',
  },
  {
    number: '02',
    title: 'Đổ 4 lít nước sạch',
    detail:
      'Đổ 4 lít nước sạch vào bình chứa theo đúng tỷ lệ 1 viên / 4 lít (hoặc 2 viên / 8 lít).',
    imagePath: '/images/steps/step-2.webp',
    alt: 'Bước 2: Đổ 4 lít nước sạch vào bình chứa nước rửa kính ô tô',
  },
  {
    number: '03',
    title: 'Chờ tan và dùng',
    detail:
      'Chờ viên sủi hòa tan hoàn toàn trong nước sạch rồi sử dụng trực tiếp để làm sạch kính.',
    imagePath: '/images/steps/step-3.webp',
    alt: 'Bước 3: Chờ viên sủi hòa tan đều trong nước sạch và sử dụng ngay',
  },
];

export type CorporatePageSlug =
  | '/gioi-thieu'
  | '/chinh-sach-doi-tra'
  | '/chinh-sach-van-chuyen'
  | '/chinh-sach-bao-mat';

export interface PolicySection {
  heading: string;
  /** Để mảng rỗng ([]) khi chưa điền điều khoản chính thức — giao diện hiển thị khung chờ sạch, không tự bịa */
  paragraphs: string[];
  needsContentNote?: string;
}

export interface CorporatePageData {
  slug: CorporatePageSlug;
  navLabel: string;
  title: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  intro: string;
  sections: PolicySection[];
}

function buildCompanyInfoParagraphs(): string[] {
  const lines = [
    `Tên doanh nghiệp: ${BRAND_CONFIG.companyName}.`,
    `Thương hiệu: ${BRAND_CONFIG.brandName}.`,
    `Địa chỉ trụ sở: ${BRAND_CONFIG.address}.`,
    `Hotline: ${BRAND_CONFIG.phone}.`,
  ];
  if (BRAND_CONFIG.taxCode.trim()) {
    lines.push(`Mã số thuế: ${BRAND_CONFIG.taxCode}.`);
  }
  if (BRAND_CONFIG.email.trim()) {
    lines.push(`Email: ${BRAND_CONFIG.email}.`);
  }
  return lines;
}

export const CORPORATE_PAGES: Record<CorporatePageSlug, CorporatePageData> = {
  '/gioi-thieu': {
    slug: '/gioi-thieu',
    navLabel: 'Giới thiệu công ty',
    title: 'Giới thiệu CÔNG TY TNHH VINAL — Thương hiệu VINALSTAR',
    metaDescription:
      'Thông tin doanh nghiệp CÔNG TY TNHH VINAL — đơn vị nhập khẩu và phân phối viên sủi nước rửa kính ô tô VINALSTAR.',
    eyebrow: 'THÔNG TIN DOANH NGHIỆP',
    heading: 'Giới thiệu CÔNG TY TNHH VINAL',
    intro:
      'CÔNG TY TNHH VINAL là đơn vị nhập khẩu và phân phối sản phẩm viên sủi nước rửa kính ô tô VINALSTAR.',
    sections: [
      {
        heading: 'Thông tin đơn vị phân phối',
        paragraphs: buildCompanyInfoParagraphs(),
      },
      {
        heading: 'Hồ sơ năng lực và lịch sử doanh nghiệp',
        // [cần bổ sung] Điền nội dung giới thiệu chi tiết về CÔNG TY TNHH VINAL tại đây
        paragraphs: [],
        needsContentNote: '[cần bổ sung] Nội dung giới thiệu chi tiết doanh nghiệp',
      },
    ],
  },
  '/chinh-sach-doi-tra': {
    slug: '/chinh-sach-doi-tra',
    navLabel: 'Chính sách đổi trả',
    title: 'Chính sách đổi trả | VINALSTAR — CÔNG TY TNHH VINAL',
    metaDescription:
      'Chính sách đổi trả sản phẩm viên sủi nước rửa kính ô tô VINALSTAR do CÔNG TY TNHH VINAL công bố.',
    eyebrow: 'CHÍNH SÁCH KHÁCH HÀNG',
    heading: 'Chính sách đổi trả',
    intro:
      'Trang công bố quy định đổi trả chính thức của CÔNG TY TNHH VINAL đối với sản phẩm VINALSTAR.',
    sections: [
      {
        heading: 'Điều kiện và thời hạn đổi trả',
        // [cần bổ sung] Điền điều khoản đổi trả chính thức của doanh nghiệp
        paragraphs: [],
        needsContentNote: '[cần bổ sung] Điều kiện và thời hạn đổi trả',
      },
      {
        heading: 'Quy trình tiếp nhận và chi phí đổi trả',
        // [cần bổ sung] Điền quy trình và chi phí đổi trả chính thức
        paragraphs: [],
        needsContentNote: '[cần bổ sung] Quy trình và chi phí đổi trả',
      },
    ],
  },
  '/chinh-sach-van-chuyen': {
    slug: '/chinh-sach-van-chuyen',
    navLabel: 'Chính sách vận chuyển',
    title: 'Chính sách vận chuyển | VINALSTAR — CÔNG TY TNHH VINAL',
    metaDescription:
      'Chính sách giao hàng và vận chuyển sản phẩm viên sủi nước rửa kính ô tô VINALSTAR của CÔNG TY TNHH VINAL.',
    eyebrow: 'GIAO NHẬN & VẬN CHUYỂN',
    heading: 'Chính sách vận chuyển',
    intro:
      'Trang công bố quy định giao nhận và vận chuyển chính thức của CÔNG TY TNHH VINAL.',
    sections: [
      {
        heading: 'Phạm vi, thời gian và biểu phí giao hàng',
        // [cần bổ sung] Điền phạm vi, thời gian và biểu phí vận chuyển chính thức
        paragraphs: [],
        needsContentNote: '[cần bổ sung] Phạm vi, thời gian và biểu phí vận chuyển',
      },
      {
        heading: 'Quy định kiểm tra hàng khi nhận',
        // [cần bổ sung] Điền quy định đồng kiểm / nhận hàng chính thức
        paragraphs: [],
        needsContentNote: '[cần bổ sung] Quy định kiểm tra hàng khi nhận',
      },
    ],
  },
  '/chinh-sach-bao-mat': {
    slug: '/chinh-sach-bao-mat',
    navLabel: 'Chính sách bảo mật',
    title: 'Chính sách bảo mật | VINALSTAR — CÔNG TY TNHH VINAL',
    metaDescription:
      'Chính sách bảo mật thông tin khách hàng khi truy cập website VINALSTAR thuộc CÔNG TY TNHH VINAL.',
    eyebrow: 'QUYỀN RIÊNG TƯ',
    heading: 'Chính sách bảo mật',
    intro:
      'Trang công bố quy định thu thập, lưu trữ và bảo vệ thông tin khách hàng của CÔNG TY TNHH VINAL.',
    sections: [
      {
        heading: 'Phạm vi thu thập và sử dụng thông tin',
        // [cần bổ sung] Điền chính sách bảo mật chính thức của doanh nghiệp
        paragraphs: [],
        needsContentNote: '[cần bổ sung] Phạm vi thu thập và mục đích sử dụng thông tin',
      },
      {
        heading: 'Thời gian lưu trữ và quyền của khách hàng',
        // [cần bổ sung] Điền thời gian lưu trữ và quy trình yêu cầu chỉnh sửa/xóa dữ liệu
        paragraphs: [],
        needsContentNote: '[cần bổ sung] Thời gian lưu trữ và quyền chỉnh sửa/xóa thông tin',
      },
    ],
  },
};

export const CORPORATE_PAGE_LIST: CorporatePageData[] = [
  CORPORATE_PAGES['/gioi-thieu'],
  CORPORATE_PAGES['/chinh-sach-doi-tra'],
  CORPORATE_PAGES['/chinh-sach-van-chuyen'],
  CORPORATE_PAGES['/chinh-sach-bao-mat'],
];

export function isCorporatePageSlug(path: string): path is CorporatePageSlug {
  return path in CORPORATE_PAGES;
}
