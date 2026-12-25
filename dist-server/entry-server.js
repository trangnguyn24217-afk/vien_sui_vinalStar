import { renderToString } from "react-dom/server";
import { useCallback, useEffect, useRef, useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/config/brandConfig.ts
var BRAND_CONFIG = {
	companyName: "CÔNG TY TNHH VINAL",
	brandName: "VINALSTAR",
	/** [cần bổ sung] Tên miền chính thức (vd: 'https://vinalstar.vn') */
	siteDomain: "https://[ĐIỀN TÊN MIỀN]",
	/** Số hotline chính thức */
	phone: "0986 284 528",
	phoneDigits: "0986284528",
	zaloUrl: "https://zalo.me/0986284528",
	/** Địa chỉ trụ sở chính thức */
	address: "Số nhà 21/50/9, Ngõ 201, Đường Phúc Lợi, Phường Phúc Lợi, Thành phố Hà Nội, Việt Nam",
	streetAddress: "Số nhà 21/50/9, Ngõ 201, Đường Phúc Lợi, Phường Phúc Lợi",
	city: "Hà Nội",
	country: "VN",
	/** [cần bổ sung] Giá bán chính thức hiển thị ngay cạnh tên sản phẩm (vd: '149.000đ') */
	price: "",
	/** Nút hành động chính thống nhất trên toàn trang */
	primaryCtaLabel: "Mua trên Shopee / Đặt hàng",
	/** Đường dẫn gian hàng chính hãng Shopee */
	shopeeUrl: "https://shopee.vn/vinalauto?is_from_login=true",
	/** Đường dẫn gian hàng chính hãng TikTok Shop */
	tiktokShopUrl: "https://vt.tiktok.com/ZStJ5wCjt/?page=TikTokShop",
	/** [cần bổ sung] Số lượng đã bán thật trên sàn (vd: '1.200+ lọ') */
	soldCount: "",
	/**
	* [cần bổ sung] Ảnh chụp màn hình đánh giá thật từ Shopee / TikTok Shop.
	* Khi mảng rỗng ([]), toàn bộ khối "Khách hàng nói gì" sẽ tự động ẩn với khách.
	*/
	customerReviews: [],
	/** [cần bổ sung] Thông tin pháp lý & tiêu chuẩn sản phẩm (ẩn từng dòng nếu để trống) */
	productSpecs: {
		/** [cần bổ sung] Xuất xứ sản phẩm */
		origin: "",
		/** [cần bổ sung] Hạn sử dụng */
		shelfLife: "",
		/** [cần bổ sung] Số công bố / số phiếu kiểm nghiệm */
		declarationNumber: "",
		/** [cần bổ sung] Đường dẫn file PDF phiếu công bố / kiểm nghiệm (https://... hoặc /docs/...) */
		declarationFileUrl: ""
	},
	/** [cần bổ sung] Mã số thuế doanh nghiệp (ẩn ở chân trang nếu để trống) */
	taxCode: "",
	/** [cần bổ sung] Email liên hệ doanh nghiệp (ẩn ở chân trang nếu để trống) */
	email: "",
	/**
	* Trạng thái ảnh chụp thực tế do VINALSTAR cung cấp.
	* Đặt `hasRealBeforeAfterPhotos: true` sau khi thay 2 ảnh chụp thật cùng góc máy,
	* cùng ánh sáng tại public/images/before-after/01-before.webp & 01-after.webp.
	*/
	mediaReadiness: { hasRealBeforeAfterPhotos: false },
	/** [cần bổ sung] Mã đo lường & xác minh công cụ tìm kiếm */
	tracking: {
		/** [cần bổ sung] Google Analytics 4 Measurement ID (vd: 'G-XXXXXXXXXX') */
		gaMeasurementId: "",
		/** [cần bổ sung] Meta Pixel ID (chỉ gồm chữ số) */
		metaPixelId: "",
		/** [cần bổ sung] TikTok Pixel ID */
		tiktokPixelId: "",
		/** [cần bổ sung] Mã xác minh Google Search Console (giá trị content trong meta tag) */
		googleSearchConsoleCode: ""
	}
};
function isConfiguredExternalUrl(value) {
	const trimmed = value.trim();
	if (!trimmed) return false;
	try {
		return new URL(trimmed).protocol === "https:";
	} catch {
		return false;
	}
}
function isSafeDocumentUrl(value) {
	const trimmed = value.trim();
	if (!trimmed) return false;
	if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
	return isConfiguredExternalUrl(trimmed);
}
// src/constants/mediaManifest.ts
var MEDIA_MANIFEST = {
	"heroDesktop": {
		"width": 2560,
		"height": 1440,
		"width1x": 1280,
		"src": "/images/optimized/hero-desktop-2x.webp",
		"webpSrcSet": "/images/optimized/hero-desktop-1x.webp 1280w, /images/optimized/hero-desktop-2x.webp 2560w",
		"avifSrcSet": "/images/optimized/hero-desktop-1x.avif 1280w, /images/optimized/hero-desktop-2x.avif 2560w",
		"blurDataUrl": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAADQAwCdASoYAA4APt1kqU2opaQiMAgBEBuJYwC7ACHf1TlR6guHQAAA/uvyrL+ZT5aFW38qMXIkklzKq0zrHpSye5ubK7kjzUY3h8CWiOFqbs0AAAA="
	},
	"heroMobile": {
		"width": 1080,
		"height": 1350,
		"width1x": 540,
		"src": "/images/optimized/hero-mobile-2x.webp",
		"webpSrcSet": "/images/optimized/hero-mobile-1x.webp 540w, /images/optimized/hero-mobile-2x.webp 1080w",
		"avifSrcSet": "/images/optimized/hero-mobile-1x.avif 540w, /images/optimized/hero-mobile-2x.avif 1080w",
		"blurDataUrl": "data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAACwBACdASoTABgAPt1apEyopSOisAgBEBuJZQCxHxgDTqzgQpbXOaJSJRwvU9QAAP7r3wUnFhtiF3dEYoC7DjXTx1qlVxuPG/+9/lSn9rUsR2mH+uzY38xcab6eHGBAueFyUr81aul+VOlN8draiU1R8frXLrgAAAA="
	},
	"productStudio": {
		"width": 1800,
		"height": 1200,
		"width1x": 900,
		"src": "/images/optimized/product-studio-2x.webp",
		"webpSrcSet": "/images/optimized/product-studio-1x.webp 900w, /images/optimized/product-studio-2x.webp 1800w",
		"avifSrcSet": "/images/optimized/product-studio-1x.avif 900w, /images/optimized/product-studio-2x.avif 1800w",
		"blurDataUrl": "data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAABwBACdASoYABAAPt1cpkyopSOiMAgBEBuJQBYdsX1b9mPyNFQ0dNDvOpAsAAD+7pDKCiG5PF8+5flwMqahErxQND7CKQGVrt0os3+VtEtWIa5ns7dyRImgQM7ez+PYv2a9Z7wjvTfFnF8/3NRKK0R6GRbuIUKFalGsAzMAAAA="
	},
	"macroTablet": {
		"width": 1200,
		"height": 1200,
		"width1x": 600,
		"src": "/images/optimized/macro-tablet-2x.webp",
		"webpSrcSet": "/images/optimized/macro-tablet-1x.webp 600w, /images/optimized/macro-tablet-2x.webp 1200w",
		"avifSrcSet": "/images/optimized/macro-tablet-1x.avif 600w, /images/optimized/macro-tablet-2x.avif 1200w",
		"blurDataUrl": "data:image/webp;base64,UklGRtQAAABXRUJQVlA4IMgAAADwBACdASoYABgAPt1ep02opSOiKA1REBuJYwAALYcTKnWlawM41gIt+7Oa+i+J7cAA/qMjrGagRtc5Cxz0vm7FU6T8v+UhQX+IRprWViQBtlHO518afqud+jbS8Ez2XKCNUEyKd+s4Tej8yVLO5ecdzfviDuKvOrdNV9oWFCSz/D7NtqBWmOx+7w1gOrCxMgC84fLKPgHaolCq5E4apy7TzGbVt8YdRFuZs+8IGuJY63r8LoFiVqIuXR++wdhEMl24I91LNqQAAA=="
	},
	"macroBubbles": {
		"width": 1200,
		"height": 1200,
		"width1x": 600,
		"src": "/images/optimized/macro-bubbles-2x.webp",
		"webpSrcSet": "/images/optimized/macro-bubbles-1x.webp 600w, /images/optimized/macro-bubbles-2x.webp 1200w",
		"avifSrcSet": "/images/optimized/macro-bubbles-1x.avif 600w, /images/optimized/macro-bubbles-2x.avif 1200w",
		"blurDataUrl": "data:image/webp;base64,UklGRrgAAABXRUJQVlA4IKwAAAAQBQCdASoYABgAPt1mq1EopSOiqAgBEBuJbACdAA3ysE69guKVtJX9LyhB0B6U6wGIAP7y4780Zy9zfrDEEaoz8+PI5sYyzcW+1NO1NfCByJO1VwZYEASamuXt/IjTbwe23DsJsrDdH6LoYNV5XC8dbIfvydDowKMFwr2fjsbnhyMYI3FqiDAx/rJQCT2+Nsblj+iE+oz2Y6BLRc/0k+P5ED6xOOuMmEoMAAAA"
	},
	"macroDroplets": {
		"width": 1200,
		"height": 1200,
		"width1x": 600,
		"src": "/images/optimized/macro-droplets-2x.webp",
		"webpSrcSet": "/images/optimized/macro-droplets-1x.webp 600w, /images/optimized/macro-droplets-2x.webp 1200w",
		"avifSrcSet": "/images/optimized/macro-droplets-1x.avif 600w, /images/optimized/macro-droplets-2x.avif 1200w",
		"blurDataUrl": "data:image/webp;base64,UklGRsoAAABXRUJQVlA4IL4AAAAwBgCdASoYABgAPt1kqk+opaOiKAqpEBuJZACdMoPIFYAA1ZSueehNN9FrLRJg/J54EaakA1P9+afgAP7T3OpWl9mNQGMEHF3IzHi7U1dFawyZltZk0X/giXlK1XQpW3pkcdA9p0xA/b8KJA5xQb15DbtqsaXZnCv49VI++mtNiVVKUW0j5UB1zyQ/VmiOUSj74N2bkE7MrGManv+WRRFTYm/L/3PqBVJHeIMICp0ynF5bALiXaJH8QT08jYAA"
	},
	"dissolvePoster": {
		"width": 1500,
		"height": 1e3,
		"width1x": 750,
		"src": "/images/optimized/dissolve-poster-2x.webp",
		"webpSrcSet": "/images/optimized/dissolve-poster-1x.webp 750w, /images/optimized/dissolve-poster-2x.webp 1500w",
		"avifSrcSet": "/images/optimized/dissolve-poster-1x.avif 750w, /images/optimized/dissolve-poster-2x.avif 1500w",
		"blurDataUrl": "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAAAwBACdASoYABAAPt1apkyopSOiMAgBEBuJQBOgBFKP4j2gup9R4sfCgqAA/vGAb41yn54d1FD58k2QsmNloWGpvMkQiy00ndsqTAp1cLnsI74hmj4fhSySCxtiRlRcbzjIWew9Rs4svDaaipi4XeWYhIfkaHZuYgJYAA=="
	},
	"contextWindshield": {
		"width": 1440,
		"height": 960,
		"width1x": 720,
		"src": "/images/optimized/context-windshield-2x.webp",
		"webpSrcSet": "/images/optimized/context-windshield-1x.webp 720w, /images/optimized/context-windshield-2x.webp 1440w",
		"avifSrcSet": "/images/optimized/context-windshield-1x.avif 720w, /images/optimized/context-windshield-2x.avif 1440w",
		"blurDataUrl": "data:image/webp;base64,UklGRsoAAABXRUJQVlA4IL4AAACQBACdASoYABAAPt1apkyopSOiMAgBEBuJagCdIIjgthWlUz1weiT7Ea2f6uAAzj8VMOITEu8cwvYL4FM5RhrhS2Rk6TPauYFgXDZn3a5IJW8/uusoxwAWyzskCywdlwcjk/+tD/g3daMEbXaSeFmyX/Ij+m2bM2Yrn/DZlhLDnrVE8tKK0n9P1RPRtuIEnYrxq8ardKlx3h5/MpH6qpDOi3Mp/ZwoTRe8v0b9SD7mRH2sF58RVoSU1F7MSQAA"
	},
	"contextWindowMirror": {
		"width": 1440,
		"height": 960,
		"width1x": 720,
		"src": "/images/optimized/context-window-mirror-2x.webp",
		"webpSrcSet": "/images/optimized/context-window-mirror-1x.webp 720w, /images/optimized/context-window-mirror-2x.webp 1440w",
		"avifSrcSet": "/images/optimized/context-window-mirror-1x.avif 720w, /images/optimized/context-window-mirror-2x.avif 1440w",
		"blurDataUrl": "data:image/webp;base64,UklGRq4AAABXRUJQVlA4IKIAAAAwBACdASoYABAAPt1apkyopSOiMAgBEBuJQBOgMYdcmI6g1rdt69YA4LAA/uDVS9YaIqU3RQnCZq+8CaRTjvOWC84sZ4WkTRLANxxaFd76Q0+LGvrWWL9eLUM1naEHmsF0WP2zTBRiam+68n5oRwurqu28sZyXp+RneEmAOTUgWOT+lYKCLjAvr8W6J/niqAPXCdu6IudxbO9K6UiOsq6AAAA="
	},
	"contextWiper": {
		"width": 1440,
		"height": 960,
		"width1x": 720,
		"src": "/images/optimized/context-wiper-2x.webp",
		"webpSrcSet": "/images/optimized/context-wiper-1x.webp 720w, /images/optimized/context-wiper-2x.webp 1440w",
		"avifSrcSet": "/images/optimized/context-wiper-1x.avif 720w, /images/optimized/context-wiper-2x.avif 1440w",
		"blurDataUrl": "data:image/webp;base64,UklGRsYAAABXRUJQVlA4ILoAAAAQBQCdASoYABAAPt1apkyopSOiMAgBEBuJZQCdMoCiTCv4siHrPek4Xvj8QUencXcAAP7QotTO6bw9CrX30Ti6u7o6HsW7hJfI73IFvzN3gpVd0MFHknnj+pO5qdE3EeQusqL1QrVEeRj2P+xhks98DrdEeQWU8pOXFecd/ywPQPDKLu7XFL/GnlsjqVo2TC38IPVffEp/sPa9A/O0PYZX6dirqdXhii3Vexd5GQXrANafuV1YYnTRAAA="
	},
	"contextFoam": {
		"width": 1440,
		"height": 960,
		"width1x": 720,
		"src": "/images/optimized/context-foam-2x.webp",
		"webpSrcSet": "/images/optimized/context-foam-1x.webp 720w, /images/optimized/context-foam-2x.webp 1440w",
		"avifSrcSet": "/images/optimized/context-foam-1x.avif 720w, /images/optimized/context-foam-2x.avif 1440w",
		"blurDataUrl": "data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAAAwBACdASoYABAAPt1apkyopSOiMAgBEBuJaACdMoADgkcGwyUen3eP6oAA/tTexu9rxp9JbfRx8bCvCYvk+rfq6ZeVkYcRrd/eU3w2HbLnuBPgpNyWcVSiFSjX+qebxCrnYsWHvfn8cwJJZnFQkN85EI5eRD7wpUfKewCQQEXxoQgqsfaeAAAA"
	},
	"contextRainPass": {
		"width": 1440,
		"height": 960,
		"width1x": 720,
		"src": "/images/optimized/context-rain-pass-2x.webp",
		"webpSrcSet": "/images/optimized/context-rain-pass-1x.webp 720w, /images/optimized/context-rain-pass-2x.webp 1440w",
		"avifSrcSet": "/images/optimized/context-rain-pass-1x.avif 720w, /images/optimized/context-rain-pass-2x.avif 1440w",
		"blurDataUrl": "data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAAAQBACdASoYABAAPt1cpkyopSOiMAgBEBuJQBOmUABpbn9PdhruM9JvYAD+8XroZXjDbNFMkXhsDRqsQUc40NSAPOslcHDj20gzXINF6VJvVQDgLATtwmRyMEw03exAfdPodo9c/oebbLbz6fSaLee1td+LFPbFCyMzxpINhAvMVFcRwrpdwo2wlmx6wqG1l+C3k9gA"
	},
	"contextDustyRoad": {
		"width": 1440,
		"height": 960,
		"width1x": 720,
		"src": "/images/optimized/context-dusty-road-2x.webp",
		"webpSrcSet": "/images/optimized/context-dusty-road-1x.webp 720w, /images/optimized/context-dusty-road-2x.webp 1440w",
		"avifSrcSet": "/images/optimized/context-dusty-road-1x.avif 720w, /images/optimized/context-dusty-road-2x.avif 1440w",
		"blurDataUrl": "data:image/webp;base64,UklGRrwAAABXRUJQVlA4ILAAAACQBACdASoYABAAPt1cpkyopSOiMAgBEBuJQBOmUBDABIRloJhJsftSyGz+XTAA+ONQV3Lnr4WT1p820bp3XEBl2MJ2KT5zbKt38odf8vHUGDAbH8ouahPlvIcOZp4H0zp1U2KurfQUrhfaE2wmIHOwb5/NWCdHxD5SFJdBomC+a/Gs1p9EPpxg7eBeJSB6TxvEsICvNX+nPhcS4bJ/FdY8aokjihlK8jJj13dmGAAAAA=="
	},
	"contextSunGlare": {
		"width": 1440,
		"height": 960,
		"width1x": 720,
		"src": "/images/optimized/context-sun-glare-2x.webp",
		"webpSrcSet": "/images/optimized/context-sun-glare-1x.webp 720w, /images/optimized/context-sun-glare-2x.webp 1440w",
		"avifSrcSet": "/images/optimized/context-sun-glare-1x.avif 720w, /images/optimized/context-sun-glare-2x.avif 1440w",
		"blurDataUrl": "data:image/webp;base64,UklGRrYAAABXRUJQVlA4IKoAAAAQBACdASoYABAAPt1cpkyopSOiMAgBEBuJbAC7AYxstcMFGJXu3PFbgAD+8aD+qBwifznJhMyZKN/xUaW0EMPMqhyUiRO1vjzJxY83ATRSKZvajrTfejHqYg7H7Ftw4FnfXorWyYCKZyfGucuaRL1M8Qw25vUNhr5foH0u1IDDYgX5oQcYsEi8TI9HWnRS8MaEdivJedj24y43A7E0zNsMlLhxGOHzFmgAAA=="
	},
	"step1": {
		"width": 1440,
		"height": 960,
		"width1x": 720,
		"src": "/images/optimized/step-1-2x.webp",
		"webpSrcSet": "/images/optimized/step-1-1x.webp 720w, /images/optimized/step-1-2x.webp 1440w",
		"avifSrcSet": "/images/optimized/step-1-1x.avif 720w, /images/optimized/step-1-2x.avif 1440w",
		"blurDataUrl": "data:image/webp;base64,UklGRtwAAABXRUJQVlA4INAAAACQBACdASoYABAAPt1apkyopSOiMAgBEBuJYwCsMoAlqhW2SUgRIrAHwo4RTJAA/hnm6wn5qCloKyhmJwc5wALjB+wBI0gO7Ug0nWjPt6F0Qm3TZ27FtbTXGiErIJWPLRIpwpTMJPL21hxTELxDylEdrLw4KcaaHpDR+ehidrUJxRYXCQQwRjfdb+3B6OWvzTgoOhaoob6vTfhDYvrjri/egQAOuvzkOLl89ZQb/cMTEH7sAb9Rz0/vo2nxPmGC6ljNWcQZPiZL90PthNEddaAA"
	},
	"step2": {
		"width": 1440,
		"height": 960,
		"width1x": 720,
		"src": "/images/optimized/step-2-2x.webp",
		"webpSrcSet": "/images/optimized/step-2-1x.webp 720w, /images/optimized/step-2-2x.webp 1440w",
		"avifSrcSet": "/images/optimized/step-2-1x.avif 720w, /images/optimized/step-2-2x.avif 1440w",
		"blurDataUrl": "data:image/webp;base64,UklGRt4AAABXRUJQVlA4INIAAACwBACdASoYABAAPt1apkyopSOiMAgBEBuJYwCdAywYYJmwTgPF+Lqx+Wc0kEfQAP4A8iIZeEMQBsdGwaTseJRs/hDoFmOGqVQl4IF8Nowe5SrVcpZu9QvYYGNOC7f8D6u7458yJ8Iil1SLEVblZ4nqStDY1+t+chtU5XqOF8kVJDdMpPv/2kMIMJi1v9YQ8JfdWmSd9eaootpr81fRUUqkEiRcABXSPeExIP7z8zPk4wMt4wpeqjQxO+kOt5aFgz2VIvd+uUp0w1BectShbDIAAAA="
	},
	"step3": {
		"width": 1440,
		"height": 960,
		"width1x": 720,
		"src": "/images/optimized/step-3-2x.webp",
		"webpSrcSet": "/images/optimized/step-3-1x.webp 720w, /images/optimized/step-3-2x.webp 1440w",
		"avifSrcSet": "/images/optimized/step-3-1x.avif 720w, /images/optimized/step-3-2x.avif 1440w",
		"blurDataUrl": "data:image/webp;base64,UklGRs4AAABXRUJQVlA4IMIAAACQBACdASoYABAAPt1apkyopSOiMAgBEBuJZgCw8agWwJnQUvMbsyYhvpLSygAA/Xf59lswaCubW3lTBNq3TzCsuGfc2ovx6Th/lgEORIIe1kEWl+J4+ECDKvmYwZwXnEVMX26Cyd9DIEv9LMkm6itVHxohAvpO/8On2eh0eZxJJsA9hW5nCf/teDKcbDcblpG7c2zpQtwNQ+H6TER6ggPEY6iu0/ktM2nNEygwXCeZGssJ310yrujyNJrmCVergK8IAA=="
	},
	"beforePhoto": {
		"width": 1440,
		"height": 960,
		"width1x": 720,
		"src": "/images/optimized/before-photo-2x.webp",
		"webpSrcSet": "/images/optimized/before-photo-1x.webp 720w, /images/optimized/before-photo-2x.webp 1440w",
		"avifSrcSet": "/images/optimized/before-photo-1x.avif 720w, /images/optimized/before-photo-2x.avif 1440w",
		"blurDataUrl": "data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAAAwBACdASoYABAAPt1cp0yopSOiMAgBEBuJZwAAYf/QZlY56ri6rRo/F5AA/u+RQqc8/V/ige/7wDNFQu2s2+2YVPBz5ykEEbHr/KjY1f43p3GLiXyQgwkq05DI++3sFxbOo1qI6lBhJs2ZoTTs8M60kf+7CoCS/g9JhNh/nwCeAAAA"
	},
	"afterPhoto": {
		"width": 1440,
		"height": 960,
		"width1x": 720,
		"src": "/images/optimized/after-photo-2x.webp",
		"webpSrcSet": "/images/optimized/after-photo-1x.webp 720w, /images/optimized/after-photo-2x.webp 1440w",
		"avifSrcSet": "/images/optimized/after-photo-1x.avif 720w, /images/optimized/after-photo-2x.avif 1440w",
		"blurDataUrl": "data:image/webp;base64,UklGRqYAAABXRUJQVlA4IJoAAACQBACdASoYABAAPt1apkyopSOiMAgBEBuJQBOj+AhwBPPpQO7z3iI7Quxy7kAA/uoAB0gIFj0NPiE3W6B9AdfNUbTw3sZIhNPCdYOpiIvuilyl4woh40ga5uR19BlA94HbZk47SCR258UAS7f4lbddvNR2gYMXyv5gOqbB17EwjMyObAO8uRLGJ4dPTfBekblJnegJ9gowsAAA"
	}
};
// src/utils/assetUrl.ts
var EXTERNAL_PROTOCOL_RE = /^(?:[a-z][a-z\d+\-.]*:|\/\/)/i;
function getRuntimeBaseUrl() {
	try {
		const metaEnv = {
			"BASE_URL": "/",
			"DEV": false,
			"MODE": "production",
			"PROD": true,
			"SSR": true
		};
		if (metaEnv && typeof metaEnv.BASE_URL === "string" && metaEnv.BASE_URL.length > 0) return metaEnv.BASE_URL;
	} catch {}
	return "/";
}
/**
* Resolves a static asset path against Vite's configured BASE_URL so images and videos
* load reliably on root domains ("/"), subpath hosts ("/vinalstar/"), and relative deploys ("./").
*/
function resolveAssetUrl(inputPath, baseUrl) {
	const trimmed = inputPath.trim();
	if (!trimmed || EXTERNAL_PROTOCOL_RE.test(trimmed)) return trimmed;
	const base = (baseUrl ?? getRuntimeBaseUrl()).trim() || "/";
	const cleanPath = trimmed.replace(/^\/+/, "");
	if (base === "./" || base === ".") return `./${cleanPath}`;
	return `${base.endsWith("/") ? base : `${base}/`}${cleanPath}`;
}
/**
* Resolves every candidate URL inside an HTML srcset attribute.
*/
function resolveSrcSet(srcSet, baseUrl) {
	return srcSet.split(",").map((entry) => {
		const parts = entry.trim().split(/\s+/);
		if (parts.length === 0 || !parts[0]) return "";
		const [url, ...descriptors] = parts;
		const resolved = resolveAssetUrl(url, baseUrl);
		return descriptors.length > 0 ? `${resolved} ${descriptors.join(" ")}` : resolved;
	}).filter(Boolean).join(", ");
}
/**
* Multi-stage recovery chain for responsive images:
* picture (AVIF + WebP) -> webp-direct (no AVIF, responsive WebP) -> src-fallback (single URL) -> failed.
*/
function getNextImageFallbackStage(current, hasResponsiveAsset) {
	if (!hasResponsiveAsset) return "failed";
	switch (current) {
		case "picture": return "webp-direct";
		case "webp-direct": return "src-fallback";
		case "src-fallback":
		case "failed": return "failed";
	}
}
/**
* Picks a layout-safe className for <picture> instead of fragile `display: contents`
* which can collapse positioned images in older Safari / mobile in-app WebViews.
*/
function getPictureWrapperClass(imgClassName) {
	if (imgClassName.trim().split(/\s+/).filter(Boolean).includes("absolute")) return "absolute inset-0 block w-full h-full";
	return "block w-full h-full";
}
// src/constants/assets.ts
var assetUrl = (relativePath) => resolveAssetUrl(relativePath);
var VINALSTAR_IMAGES = {
	logo: assetUrl("images/vinalstar-logo.webp"),
	logoDark: assetUrl("images/vinalstar-logo.webp"),
	ogImage: assetUrl("images/og-vinalstar.jpg"),
	heroDesktop: assetUrl(MEDIA_MANIFEST.heroDesktop.src),
	heroMobile: assetUrl(MEDIA_MANIFEST.heroMobile.src),
	tubeNoBg: assetUrl(MEDIA_MANIFEST.productStudio.src),
	dissolveScrollVideo: assetUrl("media/vinalstar-dissolve-scroll.mp4"),
	videoPoster: assetUrl("images/video-poster.webp"),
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
	beforeAfterBefore: assetUrl(MEDIA_MANIFEST.beforePhoto.src),
	beforeAfterAfter: assetUrl(MEDIA_MANIFEST.afterPhoto.src)
};
// src/hooks/useFadeInOnScroll.ts
/**
* Hiệu ứng hiện nhẹ khi cuộn trang (tôn trọng prefers-reduced-motion và không che nội dung SSR).
*/
function useFadeInOnScroll() {
	const ref = useRef(null);
	const [isVisible, setIsVisible] = useState(true);
	const [hasMounted, setHasMounted] = useState(false);
	useEffect(() => {
		setHasMounted(true);
		const el = ref.current;
		if (!el || typeof window === "undefined") return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof IntersectionObserver === "undefined") {
			setIsVisible(true);
			return;
		}
		if (el.getBoundingClientRect().top < window.innerHeight * .95) {
			setIsVisible(true);
			return;
		}
		setIsVisible(false);
		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) if (entry.isIntersecting) {
				setIsVisible(true);
				observer.disconnect();
				break;
			}
		}, {
			threshold: .08,
			rootMargin: "0px 0px -32px 0px"
		});
		observer.observe(el);
		return () => observer.disconnect();
	}, []);
	return {
		ref,
		isVisible,
		fadeClass: !hasMounted ? "" : isVisible ? "opacity-100 translate-y-0 transition-all duration-500 ease-out motion-reduce:transition-none" : "opacity-0 translate-y-4 transition-all duration-500 ease-out motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none"
	};
}
// src/components/ResilientImage.tsx
var ResilientImage = ({ src, asset, mobileAsset, sizes = "(max-width: 767px) 100vw, 1200px", priority = false, tone = "editorial", alt = "", className = "", width, height, loading, decoding, fetchPriority, fallbackLabel, style, ...rest }) => {
	const hasResponsiveAsset = Boolean(asset || mobileAsset);
	const [stage, setStage] = useState(hasResponsiveAsset ? "picture" : "src-fallback");
	const [loaded, setLoaded] = useState(priority);
	const imgRef = useRef(null);
	const rawSrc = asset?.src ?? mobileAsset?.src ?? src;
	const resolvedSrc = rawSrc ? resolveAssetUrl(rawSrc) : void 0;
	const resolvedWidth = width ?? asset?.width ?? mobileAsset?.width;
	const resolvedHeight = height ?? asset?.height ?? mobileAsset?.height;
	const resolvedLoading = priority ? "eager" : loading ?? "lazy";
	const resolvedDecoding = priority ? "sync" : decoding ?? "async";
	const resolvedFetchPriority = priority ? "high" : fetchPriority;
	const toneClass = tone === "editorial" ? "vinal-photo-grade" : tone === "product" ? "vinal-product-grade" : "";
	const advanceFallback = () => {
		setStage((prev) => getNextImageFallbackStage(prev, hasResponsiveAsset));
	};
	useEffect(() => {
		const img = imgRef.current;
		if (!img) return;
		if (img.complete) {
			if (img.naturalWidth > 0) setLoaded(true);
			else setStage((prev) => getNextImageFallbackStage(prev, hasResponsiveAsset));
		}
	}, [
		stage,
		hasResponsiveAsset,
		resolvedSrc
	]);
	if (stage === "failed" || !resolvedSrc) return /* @__PURE__ */ jsx("div", {
		role: "img",
		"aria-label": alt || fallbackLabel || "VINALSTAR",
		className: `flex items-center justify-center bg-[#0D1926] text-white/75 p-6 text-center ${className}`,
		children: /* @__PURE__ */ jsx("span", {
			className: "font-label text-label-sm tracking-wide",
			children: fallbackLabel || alt || "VINALSTAR"
		})
	});
	const blurStyle = !priority && asset?.blurDataUrl && !loaded ? {
		backgroundImage: `url("${asset.blurDataUrl}")`,
		backgroundSize: "cover",
		backgroundPosition: "center",
		...style
	} : style;
	const pictureImgClassName = stage === "picture" && className.includes("absolute") ? `${toneClass} ${className.replace(/\babsolute\b/g, "").trim()}`.trim() : `${toneClass} ${className}`.trim();
	if (stage === "webp-direct" && asset) return /* @__PURE__ */ jsx("img", {
		ref: imgRef,
		src: resolvedSrc,
		srcSet: resolveSrcSet(asset.webpSrcSet),
		sizes,
		alt,
		width: resolvedWidth,
		height: resolvedHeight,
		loading: resolvedLoading,
		decoding: resolvedDecoding,
		fetchPriority: resolvedFetchPriority,
		onLoad: () => setLoaded(true),
		onError: advanceFallback,
		style: blurStyle,
		className: `${toneClass} ${className}`.trim(),
		...rest
	});
	if (stage === "src-fallback" || !hasResponsiveAsset) return /* @__PURE__ */ jsx("img", {
		ref: imgRef,
		src: resolvedSrc,
		alt,
		width: resolvedWidth,
		height: resolvedHeight,
		loading: resolvedLoading,
		decoding: resolvedDecoding,
		fetchPriority: resolvedFetchPriority,
		onLoad: () => setLoaded(true),
		onError: advanceFallback,
		style: blurStyle,
		className: `${toneClass} ${className}`.trim(),
		...rest
	});
	return /* @__PURE__ */ jsxs("picture", {
		className: getPictureWrapperClass(className),
		children: [
			mobileAsset && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("source", {
				media: "(max-width: 767px)",
				type: "image/avif",
				srcSet: resolveSrcSet(mobileAsset.avifSrcSet),
				sizes: "100vw"
			}), /* @__PURE__ */ jsx("source", {
				media: "(max-width: 767px)",
				type: "image/webp",
				srcSet: resolveSrcSet(mobileAsset.webpSrcSet),
				sizes: "100vw"
			})] }),
			asset && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("source", {
				type: "image/avif",
				srcSet: resolveSrcSet(asset.avifSrcSet),
				sizes
			}), /* @__PURE__ */ jsx("source", {
				type: "image/webp",
				srcSet: resolveSrcSet(asset.webpSrcSet),
				sizes
			})] }),
			/* @__PURE__ */ jsx("img", {
				ref: imgRef,
				src: resolvedSrc,
				alt,
				width: resolvedWidth,
				height: resolvedHeight,
				loading: resolvedLoading,
				decoding: resolvedDecoding,
				fetchPriority: resolvedFetchPriority,
				onLoad: () => setLoaded(true),
				onError: advanceFallback,
				style: blurStyle,
				className: pictureImgClassName,
				...rest
			})
		]
	});
};
// src/components/BeforeAfterSection.tsx
/**
* [cần bổ sung] Khối Trước & Sau tự động ẩn cho đến khi thay 2 ảnh chụp thật
* cùng góc máy, cùng ánh sáng, cùng khung hình tại:
* - public/images/before-after/01-before.webp (kính lái trước khi rửa)
* - public/images/before-after/01-after.webp (kính lái sau khi rửa)
* và đặt `BRAND_CONFIG.mediaReadiness.hasRealBeforeAfterPhotos = true`.
*/
var BeforeAfterSection = () => {
	const { ref, fadeClass } = useFadeInOnScroll();
	const [sliderValue, setSliderValue] = useState(50);
	if (!BRAND_CONFIG.mediaReadiness.hasRealBeforeAfterPhotos) return null;
	return /* @__PURE__ */ jsx("section", {
		id: "scene-before-after",
		"aria-labelledby": "before-after-heading",
		className: "scroll-mt-20 py-24 md:py-36 bg-[#0B1626] text-white",
		children: /* @__PURE__ */ jsxs("div", {
			ref,
			className: `container-standard flex flex-col gap-12 ${fadeClass}`,
			children: [/* @__PURE__ */ jsxs("header", {
				className: "flex flex-col gap-3 max-w-2xl",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "font-label text-label-sm text-[#56D4E3]",
						children: "Một lần gạt sạch bóng."
					}),
					/* @__PURE__ */ jsx("h2", {
						id: "before-after-heading",
						className: "font-cinema text-headline-lg-mobile md:text-headline-lg text-white text-balance",
						children: "Kính lái trước và sau khi dùng viên sủi VINALSTAR"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "font-body text-[16px] md:text-[18px] text-white/75",
						children: "Kéo thanh trượt ngang để so sánh bề mặt kính trước và sau khi rửa."
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				id: "wiper-compare",
				className: "relative w-full aspect-[3/2] rounded-xl overflow-hidden select-none bg-[#111D29]",
				children: [
					/* @__PURE__ */ jsx(ResilientImage, {
						asset: MEDIA_MANIFEST.afterPhoto,
						sizes: "(max-width: 767px) 100vw, 1120px",
						tone: "editorial",
						alt: "Kính lái sáng trong sau khi sử dụng viên sủi VINALSTAR",
						className: "absolute inset-0 w-full h-full object-cover block"
					}),
					/* @__PURE__ */ jsx("span", {
						className: "absolute top-4 right-4 z-10 px-2.5 py-1 rounded bg-[#07132B]/75 text-white font-label text-[13px] tracking-wide",
						children: "Sau"
					}),
					/* @__PURE__ */ jsxs("div", {
						id: "before-clip",
						className: "absolute inset-0 overflow-hidden",
						style: { clipPath: `inset(0 ${100 - sliderValue}% 0 0)` },
						children: [/* @__PURE__ */ jsx(ResilientImage, {
							asset: MEDIA_MANIFEST.beforePhoto,
							sizes: "(max-width: 767px) 100vw, 1120px",
							tone: "editorial",
							alt: "Kính lái bám bụi bẩn trước khi rửa bằng viên sủi VINALSTAR",
							className: "absolute inset-0 w-full h-full object-cover block"
						}), /* @__PURE__ */ jsx("span", {
							className: "absolute top-4 left-4 z-10 px-2.5 py-1 rounded bg-[#07132B]/75 text-white font-label text-[13px] tracking-wide",
							children: "Trước"
						})]
					}),
					/* @__PURE__ */ jsx("div", {
						"aria-hidden": "true",
						className: "pointer-events-none absolute inset-y-0 z-10 w-[1.5px] bg-white/90",
						style: { left: `${sliderValue}%` }
					}),
					/* @__PURE__ */ jsx("input", {
						id: "wiper-range",
						type: "range",
						min: 5,
						max: 95,
						value: sliderValue,
						onChange: (e) => setSliderValue(Number(e.target.value)),
						"aria-label": "Kéo để so sánh kính trước và sau khi dùng VINALSTAR",
						className: "absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#56D4E3]"
					}),
					/* @__PURE__ */ jsx("div", {
						id: "wiper-handle",
						"aria-hidden": "true",
						className: "pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white text-[#0B1E47] flex items-center justify-center shadow-md",
						style: { left: `${sliderValue}%` },
						children: /* @__PURE__ */ jsx("span", {
							className: "font-label text-[13px] font-bold tracking-tighter",
							children: "‹›"
						})
					})
				]
			})]
		})
	});
};
// src/utils/analytics.ts
function isValidGaId(id) {
	return /^G-[A-Z0-9]{4,20}$/i.test(id.trim());
}
function isValidMetaPixelId(id) {
	return /^\d{8,20}$/.test(id.trim());
}
function isValidTiktokPixelId(id) {
	return /^[A-Z0-9]{10,30}$/i.test(id.trim());
}
function isValidSearchConsoleCode(code) {
	return /^[A-Za-z0-9_-]{16,120}$/.test(code.trim());
}
/**
* Tạo các thẻ xác minh Google Search Console và mã đo lường GA4 / Meta Pixel / TikTok Pixel
* để nhúng vào <head> khi SSR. Chỉ xuất script khi ID hợp lệ, không xuất script rỗng.
*/
function renderTrackingHeadTags() {
	const tags = [];
	const { gaMeasurementId, metaPixelId, tiktokPixelId, googleSearchConsoleCode } = BRAND_CONFIG.tracking;
	if (isValidSearchConsoleCode(googleSearchConsoleCode)) tags.push(`<meta name="google-site-verification" content="${googleSearchConsoleCode.trim()}" />`);
	else tags.push("<!-- [cần bổ sung] Google Search Console: điền googleSearchConsoleCode trong src/config/brandConfig.ts -->");
	if (isValidGaId(gaMeasurementId)) {
		const id = gaMeasurementId.trim();
		tags.push(`<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"><\/script>`, `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');<\/script>`);
	} else tags.push("<!-- [cần bổ sung] Google Analytics (GA4): điền gaMeasurementId trong src/config/brandConfig.ts -->");
	if (isValidMetaPixelId(metaPixelId)) {
		const id = metaPixelId.trim();
		tags.push(`<script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${id}');fbq('track','PageView');<\/script>`);
	} else tags.push("<!-- [cần bổ sung] Meta Pixel: điền metaPixelId trong src/config/brandConfig.ts -->");
	if (isValidTiktokPixelId(tiktokPixelId)) {
		const id = tiktokPixelId.trim();
		tags.push(`<script>!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.load=function(e){var i="https://analytics.tiktok.com/i18n/pixel/events.js";var o=d.createElement("script");o.type="text/javascript";o.async=!0;o.src=i+"?sdkid="+e+"&lib="+t;var a=d.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};ttq.load('${id}');ttq.page();}(window,document,'ttq');<\/script>`);
	} else tags.push("<!-- [cần bổ sung] TikTok Pixel: điền tiktokPixelId trong src/config/brandConfig.ts -->");
	return tags.join("\n    ");
}
/**
* Ghi nhận sự kiện chuyển đổi đồng thời sang GA4, Meta Pixel và TikTok Pixel (nếu đã kích hoạt).
*/
function trackEvent(eventName, payload = {}) {
	if (typeof window === "undefined") return;
	const eventParams = {
		brand: BRAND_CONFIG.brandName,
		...payload
	};
	if (typeof window.gtag === "function") window.gtag("event", eventName, eventParams);
	if (typeof window.fbq === "function") window.fbq("track", {
		click_buy: "InitiateCheckout",
		click_zalo: "Contact",
		click_hotline: "Contact",
		submit_order_form: "Lead"
	}[eventName], {
		content_name: eventName,
		...eventParams
	});
	if (window.ttq && typeof window.ttq.track === "function") window.ttq.track({
		click_buy: "InitiateCheckout",
		click_zalo: "Contact",
		click_hotline: "Contact",
		submit_order_form: "SubmitForm"
	}[eventName], {
		content_name: eventName,
		...eventParams
	});
}
// src/components/ContactModal.tsx
var ContactModal = ({ isOpen, onClose }) => {
	const [copied, setCopied] = useState(false);
	useEffect(() => {
		if (!isOpen) {
			setCopied(false);
			return;
		}
		const handleKeyDown = (e) => {
			if (e.key === "Escape") onClose();
		};
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", handleKeyDown);
		return () => {
			document.body.style.overflow = prevOverflow;
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [isOpen, onClose]);
	if (!isOpen) return null;
	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(BRAND_CONFIG.phoneDigits);
			setCopied(true);
		} catch {
			const textarea = document.createElement("textarea");
			textarea.value = BRAND_CONFIG.phoneDigits;
			textarea.style.position = "fixed";
			textarea.style.opacity = "0";
			document.body.appendChild(textarea);
			textarea.select();
			try {
				document.execCommand("copy");
				setCopied(true);
			} catch {}
			document.body.removeChild(textarea);
		}
	};
	return /* @__PURE__ */ jsx("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07132B]/75 backdrop-blur-sm",
		onClick: onClose,
		role: "presentation",
		children: /* @__PURE__ */ jsxs("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "contact-modal-title",
			onClick: (e) => e.stopPropagation(),
			className: "relative w-full max-w-md rounded-xl bg-[#0B1626] text-white border border-white/15 shadow-2xl p-6 sm:p-8 flex flex-col gap-6",
			children: [
				/* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "Đóng hộp thoại liên hệ",
					className: "absolute top-3 right-3 inline-flex items-center justify-center w-11 h-11 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#56D4E3]",
					children: /* @__PURE__ */ jsx("span", {
						className: "material-symbols-outlined text-[22px]",
						"aria-hidden": "true",
						children: "close"
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-col items-center text-center gap-2 pt-2",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "font-label text-label-sm text-[#56D4E3]",
							children: "Liên hệ VINALSTAR"
						}),
						/* @__PURE__ */ jsx("h2", {
							id: "contact-modal-title",
							className: "font-cinema text-headline-md text-white",
							children: "Thông tin hỗ trợ sản phẩm"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "font-body text-[16px] text-white/80",
							children: "Liên hệ trực tiếp để được giải đáp về viên sủi rửa kính VINALSTAR."
						})
					]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "rounded-lg bg-[#111D29] border border-white/10 px-5 py-4 text-center",
					children: /* @__PURE__ */ jsx("a", {
						href: `tel:${BRAND_CONFIG.phoneDigits}`,
						onClick: () => trackEvent("click_hotline", { location: "contact_modal" }),
						className: "font-cinema text-[28px] sm:text-[32px] leading-tight font-bold tracking-tight text-[#56D4E3] tabular-nums hover:underline",
						children: BRAND_CONFIG.phone
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-col gap-3",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: [/* @__PURE__ */ jsxs("a", {
							href: `tel:${BRAND_CONFIG.phoneDigits}`,
							onClick: () => trackEvent("click_hotline", { location: "contact_modal" }),
							className: "inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-lg bg-[#0E7490] text-white font-label text-[15px] font-semibold hover:brightness-110 transition whitespace-nowrap",
							children: [/* @__PURE__ */ jsx("span", {
								className: "material-symbols-outlined text-[20px]",
								"aria-hidden": "true",
								children: "call"
							}), /* @__PURE__ */ jsx("span", { children: "Gọi hotline" })]
						}), /* @__PURE__ */ jsxs("a", {
							href: BRAND_CONFIG.zaloUrl,
							target: "_blank",
							rel: "noopener noreferrer",
							onClick: () => trackEvent("click_zalo", { location: "contact_modal" }),
							className: "inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-lg border border-white/25 bg-white/5 text-white font-label text-[15px] font-semibold hover:bg-white/10 transition whitespace-nowrap",
							children: [/* @__PURE__ */ jsx("span", {
								className: "material-symbols-outlined text-[20px]",
								"aria-hidden": "true",
								children: "chat"
							}), /* @__PURE__ */ jsx("span", { children: "Chat Zalo" })]
						})]
					}), /* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: handleCopy,
						className: "inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-white/15 bg-transparent text-white/85 hover:border-[#56D4E3] hover:text-[#56D4E3] font-label text-[15px] transition cursor-pointer whitespace-nowrap",
						children: [/* @__PURE__ */ jsx("span", {
							className: "material-symbols-outlined text-[18px]",
							"aria-hidden": "true",
							children: copied ? "check" : "content_copy"
						}), /* @__PURE__ */ jsx("span", { children: copied ? "Đã sao chép số" : "Sao chép số điện thoại" })]
					})]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "pt-4 border-t border-white/10 text-center",
					children: /* @__PURE__ */ jsxs("p", {
						className: "font-body text-[14px] text-white/70",
						children: [BRAND_CONFIG.companyName, " · Phường Phúc Lợi, TP. Hà Nội"]
					})
				})
			]
		})
	});
};
// src/data/siteContent.ts
var FAQ_ITEMS = [
	{
		id: "faq-liters",
		question: "Một viên pha được bao nhiêu lít?",
		answer: "Mỗi viên sủi pha cùng 4 lít nước sạch để tạo dung dịch rửa kính dùng ngay. Nên pha đúng tỷ lệ hướng dẫn trên bao bì để đảm bảo hiệu quả làm sạch."
	},
	{
		id: "faq-safe",
		question: "Có an toàn cho sơn và cần gạt không?",
		answer: "Dung dịch pha đúng tỷ lệ hỗ trợ cần gạt vận hành êm hơn trên bề mặt kính lái. Mức độ tương thích chi tiết với các lớp phủ sơn đặc biệt và gioăng cao su cần xác nhận từ nhà sản xuất."
	},
	{
		id: "faq-water",
		question: "Nên dùng nước gì để pha?",
		answer: "Nên dùng nước sạch, ít cặn khoáng để hạn chế đóng cặn trong bình chứa và đầu phun. Tránh dùng nước chưa lọc hoặc nước có nhiều tạp chất."
	},
	{
		id: "faq-weather",
		question: "Dùng trong mùa mưa và mùa nóng có khác không?",
		answer: "Tỷ lệ pha tiêu chuẩn vẫn là 1 viên với 4 lít nước sạch cho cả mùa mưa và mùa nóng. Khuyến nghị ngưỡng nhiệt độ sử dụng tối ưu trong điều kiện thời tiết khắc nghiệt cần xác nhận từ nhà sản xuất."
	},
	{
		id: "faq-storage",
		question: "Bảo quản viên sủi thế nào?",
		answer: "Đậy kín nắp lọ ngay sau khi lấy viên, để nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và để xa tầm tay trẻ em. Thời hạn sử dụng cụ thể sau khi mở nắp cần xác nhận từ nhà sản xuất."
	},
	{
		id: "faq-wrong-ratio",
		question: "Pha sai tỷ lệ thì sao?",
		answer: ""
	},
	{
		id: "faq-mixed-shelf-life",
		question: "Pha xong để được bao lâu?",
		answer: ""
	},
	{
		id: "faq-bottle-duration",
		question: "Một lọ dùng được bao lâu?",
		answer: ""
	}
];
function getPublishedFaqItems() {
	return FAQ_ITEMS.filter((item) => item.answer.trim().length > 0);
}
var HOW_TO_STEPS = [
	{
		number: "01",
		title: "Thả 1 viên",
		detail: "Thả 1 viên sủi nước rửa kính VINALSTAR (4g) vào bình chứa nước rửa kính hoặc can pha.",
		imagePath: "/images/steps/step-1.webp",
		alt: "Bước 1: Thả 1 viên sủi VINALSTAR vào bình nước rửa kính ô tô"
	},
	{
		number: "02",
		title: "Đổ 4 lít nước sạch",
		detail: "Đổ 4 lít nước sạch vào bình chứa theo đúng tỷ lệ 1 viên / 4 lít (hoặc 2 viên / 8 lít).",
		imagePath: "/images/steps/step-2.webp",
		alt: "Bước 2: Đổ 4 lít nước sạch vào bình chứa nước rửa kính ô tô"
	},
	{
		number: "03",
		title: "Chờ tan và dùng",
		detail: "Chờ viên sủi hòa tan hoàn toàn trong nước sạch rồi sử dụng trực tiếp để làm sạch kính.",
		imagePath: "/images/steps/step-3.webp",
		alt: "Bước 3: Chờ viên sủi hòa tan đều trong nước sạch và sử dụng ngay"
	}
];
function buildCompanyInfoParagraphs() {
	const lines = [
		`Tên doanh nghiệp: ${BRAND_CONFIG.companyName}.`,
		`Thương hiệu: ${BRAND_CONFIG.brandName}.`,
		`Địa chỉ trụ sở: ${BRAND_CONFIG.address}.`,
		`Hotline: ${BRAND_CONFIG.phone}.`
	];
	if (BRAND_CONFIG.taxCode.trim()) lines.push(`Mã số thuế: ${BRAND_CONFIG.taxCode}.`);
	if (BRAND_CONFIG.email.trim()) lines.push(`Email: ${BRAND_CONFIG.email}.`);
	return lines;
}
var CORPORATE_PAGES = {
	"/gioi-thieu": {
		slug: "/gioi-thieu",
		navLabel: "Giới thiệu công ty",
		title: "Giới thiệu CÔNG TY TNHH VINAL — Thương hiệu VINALSTAR",
		metaDescription: "Thông tin doanh nghiệp CÔNG TY TNHH VINAL — đơn vị nhập khẩu và phân phối viên sủi nước rửa kính ô tô VINALSTAR.",
		eyebrow: "THÔNG TIN DOANH NGHIỆP",
		heading: "Giới thiệu CÔNG TY TNHH VINAL",
		intro: "CÔNG TY TNHH VINAL là đơn vị nhập khẩu và phân phối sản phẩm viên sủi nước rửa kính ô tô VINALSTAR.",
		sections: [{
			heading: "Thông tin đơn vị phân phối",
			paragraphs: buildCompanyInfoParagraphs()
		}, {
			heading: "Hồ sơ năng lực và lịch sử doanh nghiệp",
			paragraphs: [],
			needsContentNote: "[cần bổ sung] Nội dung giới thiệu chi tiết doanh nghiệp"
		}]
	},
	"/chinh-sach-doi-tra": {
		slug: "/chinh-sach-doi-tra",
		navLabel: "Chính sách đổi trả",
		title: "Chính sách đổi trả | VINALSTAR — CÔNG TY TNHH VINAL",
		metaDescription: "Chính sách đổi trả sản phẩm viên sủi nước rửa kính ô tô VINALSTAR do CÔNG TY TNHH VINAL công bố.",
		eyebrow: "CHÍNH SÁCH KHÁCH HÀNG",
		heading: "Chính sách đổi trả",
		intro: "Trang công bố quy định đổi trả chính thức của CÔNG TY TNHH VINAL đối với sản phẩm VINALSTAR.",
		sections: [{
			heading: "Điều kiện và thời hạn đổi trả",
			paragraphs: [],
			needsContentNote: "[cần bổ sung] Điều kiện và thời hạn đổi trả"
		}, {
			heading: "Quy trình tiếp nhận và chi phí đổi trả",
			paragraphs: [],
			needsContentNote: "[cần bổ sung] Quy trình và chi phí đổi trả"
		}]
	},
	"/chinh-sach-van-chuyen": {
		slug: "/chinh-sach-van-chuyen",
		navLabel: "Chính sách vận chuyển",
		title: "Chính sách vận chuyển | VINALSTAR — CÔNG TY TNHH VINAL",
		metaDescription: "Chính sách giao hàng và vận chuyển sản phẩm viên sủi nước rửa kính ô tô VINALSTAR của CÔNG TY TNHH VINAL.",
		eyebrow: "GIAO NHẬN & VẬN CHUYỂN",
		heading: "Chính sách vận chuyển",
		intro: "Trang công bố quy định giao nhận và vận chuyển chính thức của CÔNG TY TNHH VINAL.",
		sections: [{
			heading: "Phạm vi, thời gian và biểu phí giao hàng",
			paragraphs: [],
			needsContentNote: "[cần bổ sung] Phạm vi, thời gian và biểu phí vận chuyển"
		}, {
			heading: "Quy định kiểm tra hàng khi nhận",
			paragraphs: [],
			needsContentNote: "[cần bổ sung] Quy định kiểm tra hàng khi nhận"
		}]
	},
	"/chinh-sach-bao-mat": {
		slug: "/chinh-sach-bao-mat",
		navLabel: "Chính sách bảo mật",
		title: "Chính sách bảo mật | VINALSTAR — CÔNG TY TNHH VINAL",
		metaDescription: "Chính sách bảo mật thông tin khách hàng khi truy cập website VINALSTAR thuộc CÔNG TY TNHH VINAL.",
		eyebrow: "QUYỀN RIÊNG TƯ",
		heading: "Chính sách bảo mật",
		intro: "Trang công bố quy định thu thập, lưu trữ và bảo vệ thông tin khách hàng của CÔNG TY TNHH VINAL.",
		sections: [{
			heading: "Phạm vi thu thập và sử dụng thông tin",
			paragraphs: [],
			needsContentNote: "[cần bổ sung] Phạm vi thu thập và mục đích sử dụng thông tin"
		}, {
			heading: "Thời gian lưu trữ và quyền của khách hàng",
			paragraphs: [],
			needsContentNote: "[cần bổ sung] Thời gian lưu trữ và quyền chỉnh sửa/xóa thông tin"
		}]
	}
};
var CORPORATE_PAGE_LIST = [
	CORPORATE_PAGES["/gioi-thieu"],
	CORPORATE_PAGES["/chinh-sach-doi-tra"],
	CORPORATE_PAGES["/chinh-sach-van-chuyen"],
	CORPORATE_PAGES["/chinh-sach-bao-mat"]
];
function isCorporatePageSlug(path) {
	return path in CORPORATE_PAGES;
}
// src/components/CorporatePolicyPage.tsx
var CorporatePolicyPage = ({ page, onNavigate }) => {
	const handleLinkClick = (event, targetPath) => {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
		event.preventDefault();
		onNavigate(targetPath);
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("section", {
		className: "bg-[#0B1626] text-white border-b border-white/10 py-16 md:py-24",
		children: /* @__PURE__ */ jsxs("div", {
			className: "container-standard",
			children: [
				/* @__PURE__ */ jsxs("nav", {
					"aria-label": "Đường dẫn trang",
					className: "flex items-center flex-wrap gap-2 text-[15px] text-white/70 mb-6",
					children: [
						/* @__PURE__ */ jsx("a", {
							href: "/",
							onClick: (e) => handleLinkClick(e, "/"),
							className: "hover:text-[#56D4E3] transition-colors",
							children: "Trang chủ"
						}),
						/* @__PURE__ */ jsx("span", {
							"aria-hidden": "true",
							children: "/"
						}),
						/* @__PURE__ */ jsx("span", {
							className: "text-white font-medium",
							children: page.navLabel
						})
					]
				}),
				/* @__PURE__ */ jsx("p", {
					className: "font-label text-label-sm text-[#56D4E3] mb-3",
					children: page.eyebrow
				}),
				/* @__PURE__ */ jsx("h1", {
					className: "font-cinema text-display-lg-mobile md:text-display-lg text-white text-balance",
					children: page.heading
				}),
				/* @__PURE__ */ jsx("p", {
					className: "font-body text-[16px] md:text-[18px] leading-relaxed text-white/80 max-w-3xl mt-4",
					children: page.intro
				})
			]
		})
	}), /* @__PURE__ */ jsx("section", {
		className: "bg-[#F6F8FA] text-[#0F172A] py-16 md:py-24",
		children: /* @__PURE__ */ jsxs("div", {
			className: "container-standard grid grid-cols-1 lg:grid-cols-12 gap-10 items-start",
			children: [/* @__PURE__ */ jsxs("article", {
				className: "lg:col-span-8 card-standard bg-white p-8 sm:p-10 flex flex-col gap-10",
				children: [page.sections.map((section) => /* @__PURE__ */ jsxs("div", {
					className: "flex flex-col gap-3",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "font-cinema text-[22px] leading-snug text-[#0B1E47]",
						children: section.heading
					}), section.paragraphs.length > 0 ? /* @__PURE__ */ jsx("div", {
						className: "flex flex-col gap-2.5",
						children: section.paragraphs.map((paragraph, idx) => /* @__PURE__ */ jsx("p", {
							className: "font-body text-[16px] leading-relaxed text-[#0F172A]",
							children: paragraph
						}, idx))
					}) : /* @__PURE__ */ jsx("div", {
						className: "rounded-lg bg-[#F6F8FA] border border-[#E2E8F0] p-5",
						children: /* @__PURE__ */ jsxs("p", {
							className: "font-body text-[16px] leading-relaxed text-[#475569]",
							children: [
								"Nội dung mục này đang được ",
								BRAND_CONFIG.companyName,
								" cập nhật chính thức. Quý khách cần giải đáp trực tiếp vui lòng liên hệ Hotline",
								" ",
								/* @__PURE__ */ jsx("a", {
									href: `tel:${BRAND_CONFIG.phoneDigits}`,
									className: "font-semibold text-[#0B1E47] underline underline-offset-2 tabular-nums",
									children: BRAND_CONFIG.phone
								}),
								"."
							]
						})
					})]
				}, section.heading)), /* @__PURE__ */ jsx("div", {
					className: "pt-6 border-t border-[#E2E8F0]",
					children: /* @__PURE__ */ jsxs("a", {
						href: "/",
						onClick: (e) => handleLinkClick(e, "/"),
						className: "inline-flex items-center gap-2 min-h-[48px] px-6 py-2.5 rounded-lg bg-[#0B1E47] text-white hover:opacity-90 font-label text-[15px] transition",
						children: [/* @__PURE__ */ jsx("span", {
							className: "material-symbols-outlined text-[20px]",
							"aria-hidden": "true",
							children: "arrow_back"
						}), /* @__PURE__ */ jsx("span", { children: "Quay lại trang sản phẩm VINALSTAR" })]
					})
				})]
			}), /* @__PURE__ */ jsxs("aside", {
				className: "lg:col-span-4 card-standard bg-white p-6 flex flex-col gap-3",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "font-cinema text-[17px] text-[#0B1E47] pb-3 border-b border-[#E2E8F0]",
					children: "Thông tin & Chính sách"
				}), /* @__PURE__ */ jsx("nav", {
					"aria-label": "Danh mục trang thông tin doanh nghiệp",
					className: "flex flex-col gap-1.5",
					children: CORPORATE_PAGE_LIST.map((item) => {
						const isActive = item.slug === page.slug;
						return /* @__PURE__ */ jsx("a", {
							href: item.slug,
							"aria-current": isActive ? "page" : void 0,
							onClick: (e) => handleLinkClick(e, item.slug),
							className: `min-h-[44px] px-3.5 py-2.5 rounded-lg flex items-center font-body text-[16px] transition-colors ${isActive ? "bg-[#0B1E47] text-white font-semibold" : "text-[#0F172A] hover:bg-[#F6F8FA] hover:text-[#0B1E47]"}`,
							children: item.navLabel
						}, item.slug);
					})
				})]
			})]
		})
	})] });
};
// src/components/CustomerReviewsSection.tsx
/**
* Khối "Khách hàng nói gì":
* Chỉ hiển thị ảnh chụp màn hình đánh giá thật từ Shopee / TikTok Shop do chủ thương hiệu tải lên.
* Nếu chưa tải ảnh (BRAND_CONFIG.customerReviews rỗng), toàn bộ khối sẽ tự động ẩn với khách truy cập.
*/
var CustomerReviewsSection = () => {
	const { ref, fadeClass } = useFadeInOnScroll();
	if (BRAND_CONFIG.customerReviews.length === 0) return null;
	return /* @__PURE__ */ jsx("section", {
		id: "khach-hang-noi-gi",
		"aria-labelledby": "customer-reviews-heading",
		className: "scroll-mt-24 py-16 md:py-24 bg-[#F5F7FA] text-[#111827] border-t border-[#E5EAF2]",
		children: /* @__PURE__ */ jsxs("div", {
			ref,
			className: `container-standard ${fadeClass}`,
			children: [/* @__PURE__ */ jsxs("header", {
				className: "max-w-3xl mx-auto text-center mb-10 md:mb-12",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "font-label text-[14px] uppercase tracking-[0.16em] text-[#0F2A6B] mb-2",
						children: "PHẢN HỒI THỰC TẾ"
					}),
					/* @__PURE__ */ jsx("h2", {
						id: "customer-reviews-heading",
						className: "font-cinema text-headline-lg-mobile md:text-headline-lg uppercase tracking-tight text-[#0F2A6B] text-balance",
						children: "Khách hàng nói gì"
					}),
					BRAND_CONFIG.soldCount.trim() && /* @__PURE__ */ jsxs("p", {
						className: "font-label text-[16px] text-[#0F2A6B] mt-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E5EAF2]",
						children: [/* @__PURE__ */ jsx("span", {
							className: "material-symbols-outlined text-[20px] text-[#0F2A6B]",
							"aria-hidden": "true",
							children: "verified_user"
						}), /* @__PURE__ */ jsxs("span", { children: ["Đã bán: ", BRAND_CONFIG.soldCount] })]
					})
				]
			}), /* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
				children: BRAND_CONFIG.customerReviews.map((review) => /* @__PURE__ */ jsxs("figure", {
					className: "card-standard bg-white overflow-hidden flex flex-col",
					children: [/* @__PURE__ */ jsx("div", {
						className: "bg-[#F5F7FA] aspect-[4/3] overflow-hidden",
						children: /* @__PURE__ */ jsx(ResilientImage, {
							src: review.imageSrc,
							alt: review.alt,
							width: 800,
							height: 600,
							loading: "lazy",
							decoding: "async",
							className: "w-full h-full object-cover block"
						})
					}), /* @__PURE__ */ jsx("figcaption", {
						className: "px-4 py-3 border-t border-[#E5EAF2] flex items-center justify-between gap-2",
						children: /* @__PURE__ */ jsxs("span", {
							className: "font-label text-[14px] text-[#0F2A6B]",
							children: ["Ảnh chụp đánh giá từ ", review.platform]
						})
					})]
				}, review.id))
			})]
		})
	});
};
// src/components/FaqSection.tsx
var FaqSection = () => {
	const { ref, fadeClass } = useFadeInOnScroll();
	const publishedItems = getPublishedFaqItems();
	const [openId, setOpenId] = useState(publishedItems[0]?.id ?? null);
	const toggleItem = (id) => {
		setOpenId((prev) => prev === id ? null : id);
	};
	return /* @__PURE__ */ jsx("section", {
		id: "hoi-dap",
		"aria-labelledby": "faq-heading",
		className: "scroll-mt-20 py-24 md:py-36 bg-[#F6F8FA] text-[#0F172A] border-t border-[#E2E8F0]",
		children: /* @__PURE__ */ jsxs("div", {
			ref,
			className: `container-standard ${fadeClass}`,
			children: [/* @__PURE__ */ jsxs("header", {
				className: "max-w-2xl mb-14 md:mb-16 flex flex-col gap-3",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "font-label text-label-sm text-[#0E7490]",
						children: "Hỏi đáp ngắn"
					}),
					/* @__PURE__ */ jsx("h2", {
						id: "faq-heading",
						className: "font-cinema text-headline-lg-mobile md:text-headline-lg text-[#0B1E47] text-balance",
						children: "Câu hỏi thường gặp về viên sủi rửa kính ô tô"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "font-body text-[16px] md:text-[18px] text-[#475569]",
						children: "Những câu hỏi thường gặp khi pha và sử dụng viên sủi VINALSTAR."
					})
				]
			}), /* @__PURE__ */ jsx("div", {
				className: "border-t border-[#E2E8F0] divide-y divide-[#E2E8F0]",
				children: publishedItems.map((item) => {
					const isOpen = openId === item.id;
					const panelId = `${item.id}-panel`;
					return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
						className: "m-0",
						children: /* @__PURE__ */ jsxs("button", {
							type: "button",
							"aria-expanded": isOpen,
							"aria-controls": panelId,
							onClick: () => toggleItem(item.id),
							className: "w-full min-h-[60px] py-5 flex items-center justify-between gap-6 text-left cursor-pointer hover:text-[#0E7490] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1E47] rounded-sm",
							children: [/* @__PURE__ */ jsx("span", {
								className: "font-cinema text-[18px] leading-snug font-semibold text-[#0B1E47]",
								children: item.question
							}), /* @__PURE__ */ jsx("span", {
								"aria-hidden": "true",
								className: `material-symbols-outlined text-[22px] text-[#0B1E47] shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`,
								children: "expand_more"
							})]
						})
					}), /* @__PURE__ */ jsx("div", {
						id: panelId,
						role: "region",
						"aria-hidden": !isOpen,
						className: `grid transition-[grid-template-rows,opacity] duration-200 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`,
						children: /* @__PURE__ */ jsx("div", {
							className: "overflow-hidden",
							children: /* @__PURE__ */ jsx("p", {
								className: "font-body text-[16px] leading-relaxed text-[#475569] pb-6 max-w-3xl",
								children: item.answer
							})
						})
					})] }, item.id);
				})
			})]
		})
	});
};
// src/components/Footer.tsx
var Footer = ({ onNavigate }) => {
	const handlePolicyClick = (event, path) => {
		if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
		event.preventDefault();
		onNavigate(path);
	};
	return /* @__PURE__ */ jsxs("footer", {
		id: "lien-he",
		className: "bg-[#0B1626] text-white border-t border-white/10",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "container-standard py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-col gap-3",
					children: [
						/* @__PURE__ */ jsx("h3", {
							className: "font-cinema text-[15px] font-semibold text-[#56D4E3]",
							children: "Sản phẩm"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "font-body text-[16px] leading-relaxed text-white/90",
							children: "Viên sủi rửa kính ô tô VINALSTAR · 15 viên x 4g"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "font-body text-[16px] leading-relaxed text-white/75",
							children: "1 viên pha thành 4 lít dung dịch rửa kính"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "font-body text-[16px] leading-relaxed text-white/65",
							children: "Không được uống. Để xa tầm tay trẻ em."
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-col gap-3",
					children: [
						/* @__PURE__ */ jsx("h3", {
							className: "font-cinema text-[15px] font-semibold text-[#56D4E3]",
							children: "Thành phần chính"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "font-body text-[16px] leading-relaxed text-white/90",
							children: "Sodium Bicarbonate · Fumaric Acid"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "font-body text-[16px] leading-relaxed text-white/75",
							children: "Sodium Lauryl Sulfate"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "font-body text-[16px] leading-relaxed text-white/65",
							children: "Pha theo tỷ lệ 1 viên / 4 lít nước sạch."
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-col gap-3",
					children: [
						/* @__PURE__ */ jsx("h3", {
							className: "font-cinema text-[15px] font-semibold text-[#56D4E3]",
							children: "Liên hệ doanh nghiệp"
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "font-body text-[16px] leading-relaxed text-white/90",
							children: [
								/* @__PURE__ */ jsx("strong", {
									className: "font-semibold text-white",
									children: "Nhập khẩu & phân phối:"
								}),
								" ",
								BRAND_CONFIG.companyName
							]
						}),
						BRAND_CONFIG.taxCode.trim() && /* @__PURE__ */ jsxs("p", {
							className: "font-body text-[16px] leading-relaxed text-white/80",
							children: [
								/* @__PURE__ */ jsx("strong", {
									className: "font-semibold text-white",
									children: "Mã số thuế:"
								}),
								" ",
								BRAND_CONFIG.taxCode
							]
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "font-body text-[16px] leading-relaxed text-white/80",
							children: [
								/* @__PURE__ */ jsx("strong", {
									className: "font-semibold text-white",
									children: "Địa chỉ:"
								}),
								" ",
								BRAND_CONFIG.address
							]
						}),
						BRAND_CONFIG.email.trim() && /* @__PURE__ */ jsxs("p", {
							className: "font-body text-[16px] leading-relaxed text-white/80",
							children: [
								/* @__PURE__ */ jsx("strong", {
									className: "font-semibold text-white",
									children: "Email:"
								}),
								" ",
								/* @__PURE__ */ jsx("a", {
									href: `mailto:${BRAND_CONFIG.email}`,
									className: "hover:text-[#56D4E3] underline underline-offset-2",
									children: BRAND_CONFIG.email
								})
							]
						}),
						BRAND_CONFIG.phone && /* @__PURE__ */ jsx("a", {
							href: `tel:${BRAND_CONFIG.phoneDigits}`,
							onClick: () => trackEvent("click_hotline", { location: "footer" }),
							className: "inline-flex items-center min-h-[44px] font-body text-[16px] text-white hover:text-[#56D4E3] tabular-nums transition-colors",
							children: /* @__PURE__ */ jsxs("span", { children: [
								/* @__PURE__ */ jsx("strong", {
									className: "font-semibold",
									children: "Hotline:"
								}),
								" ",
								BRAND_CONFIG.phone
							] })
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-col gap-3",
					children: [/* @__PURE__ */ jsx("h3", {
						className: "font-cinema text-[15px] font-semibold text-[#56D4E3]",
						children: "Thông tin & Chính sách"
					}), /* @__PURE__ */ jsx("nav", {
						"aria-label": "Liên kết doanh nghiệp và chính sách",
						className: "flex flex-col gap-1",
						children: CORPORATE_PAGE_LIST.map((page) => /* @__PURE__ */ jsx("a", {
							href: page.slug,
							onClick: (e) => handlePolicyClick(e, page.slug),
							className: "inline-flex items-center min-h-[44px] font-body text-[16px] text-white/80 hover:text-[#56D4E3] transition-colors",
							children: page.navLabel
						}, page.slug))
					})]
				})
			]
		}), /* @__PURE__ */ jsx("div", {
			className: "border-t border-white/10 py-6",
			children: /* @__PURE__ */ jsxs("div", {
				className: "container-standard flex flex-col sm:flex-row items-center justify-between gap-4",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "inline-flex items-center gap-4",
					children: [/* @__PURE__ */ jsx("span", {
						className: "inline-flex items-center rounded bg-white px-2 py-1",
						children: /* @__PURE__ */ jsx(ResilientImage, {
							src: VINALSTAR_IMAGES.logoDark,
							alt: "Logo thương hiệu VINALSTAR",
							width: 120,
							height: 52,
							tone: "none",
							className: "h-7 w-auto object-contain block"
						})
					}), /* @__PURE__ */ jsxs("span", {
						className: "font-body text-[14px] text-white/70",
						children: [
							"© 2026 ",
							BRAND_CONFIG.companyName,
							" — VINALSTAR. Bảo lưu mọi quyền."
						]
					})]
				}), BRAND_CONFIG.phone && /* @__PURE__ */ jsxs("a", {
					href: `tel:${BRAND_CONFIG.phoneDigits}`,
					onClick: () => trackEvent("click_hotline", { location: "footer_bar" }),
					className: "inline-flex items-center min-h-[44px] font-label text-[15px] text-white/85 hover:text-[#56D4E3] tabular-nums transition-colors whitespace-nowrap",
					children: ["Hotline: ", BRAND_CONFIG.phone]
				})]
			})
		})]
	});
};
// src/components/HeroSection.tsx
var HeroSection = () => {
	return /* @__PURE__ */ jsxs("section", {
		id: "scene-hero",
		"aria-labelledby": "hero-heading",
		className: "relative w-full overflow-hidden bg-[#111D29] aspect-[4/5] md:aspect-[16/9] md:max-h-[860px]",
		children: [
			/* @__PURE__ */ jsx(ResilientImage, {
				asset: MEDIA_MANIFEST.heroDesktop,
				mobileAsset: MEDIA_MANIFEST.heroMobile,
				sizes: "100vw",
				priority: true,
				tone: "product",
				alt: "Lọ 15 viên sủi nước rửa kính ô tô VINALSTAR",
				className: "absolute inset-0 w-full h-full object-cover object-center block"
			}),
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07132B]/85 via-[#07132B]/35 via-38% to-transparent md:hidden"
			}),
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute inset-0 hidden md:block bg-gradient-to-r from-[#07132B]/82 via-[#07132B]/42 via-42% to-transparent"
			}),
			/* @__PURE__ */ jsx("div", {
				className: "relative z-10 h-full container-standard flex flex-col justify-start pt-5 sm:pt-9 md:justify-center md:pt-0",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-[350px] sm:max-w-[440px] md:max-w-[540px] mx-auto md:mx-0 text-center md:text-left flex flex-col gap-2.5 md:gap-4",
					children: [/* @__PURE__ */ jsx("h1", {
						id: "hero-heading",
						className: "font-cinema text-[26px] leading-[1.16] sm:text-display-lg-mobile md:text-display-lg text-white text-balance tracking-tight",
						children: "Viên Sủi Nước Rửa Kính Ô Tô VINALSTAR"
					}), /* @__PURE__ */ jsx("p", {
						className: "font-body text-[16px] md:text-[18px] leading-[1.4] md:leading-relaxed text-white/85 text-pretty",
						children: "15 viên x 4g · 1 viên pha 4 lít nước sạch — Gọn nhẹ trong cốp xe."
					})]
				})
			})
		]
	});
};
// src/components/MacroGallerySection.tsx
var MACRO_ITEMS = [
	{
		id: "macro-tablet",
		title: "Viên nén cô đặc 4g",
		caption: "Bề mặt nén mịn, định lượng chuẩn cho 4 lít nước sạch.",
		asset: MEDIA_MANIFEST.macroTablet,
		tone: "product",
		alt: "Cận cảnh viên sủi nén đậm đặc VINALSTAR 4g",
		gridClass: "md:col-span-5"
	},
	{
		id: "macro-bubbles",
		title: "Bọt sủi siêu mịn",
		caption: "Phản ứng sủi tan nhanh khi chạm nước, phân tán đều trong bình chứa.",
		asset: MEDIA_MANIFEST.macroBubbles,
		tone: "editorial",
		alt: "Cận cảnh viên sủi VINALSTAR hòa tan trong nước sạch",
		gridClass: "md:col-span-6 md:col-start-7 md:mt-24"
	},
	{
		id: "macro-droplets",
		title: "Giọt nước trên bề mặt kính",
		caption: "Hỗ trợ làm sạch bụi bẩn, dầu mỡ, vết côn trùng trên kính lái.",
		asset: MEDIA_MANIFEST.macroDroplets,
		tone: "editorial",
		alt: "Cận cảnh lớp bọt làm sạch mịn trên bề mặt kính giúp loại bỏ dầu mỡ và vết côn trùng",
		gridClass: "md:col-span-5 md:col-start-3 md:-mt-10"
	}
];
var MacroGallerySection = () => {
	const { ref, fadeClass } = useFadeInOnScroll();
	return /* @__PURE__ */ jsx("section", {
		id: "nhin-gan",
		"aria-labelledby": "macro-gallery-heading",
		className: "scroll-mt-20 py-24 md:py-36 bg-white text-[#0F172A]",
		children: /* @__PURE__ */ jsxs("div", {
			ref,
			className: `container-standard ${fadeClass}`,
			children: [/* @__PURE__ */ jsxs("header", {
				className: "max-w-2xl mb-16 md:mb-24 flex flex-col gap-3",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "font-label text-label-sm text-[#0E7490]",
						children: "Nhìn gần"
					}),
					/* @__PURE__ */ jsx("h2", {
						id: "macro-gallery-heading",
						className: "font-cinema text-headline-lg-mobile md:text-headline-lg text-[#0B1E47] text-balance",
						children: "Chi tiết từ viên nén đến bề mặt kính sạch"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "font-body text-[16px] md:text-[18px] text-[#475569]",
						children: "Cận cảnh cấu trúc viên sủi, phản ứng hòa tan và độ trong của giọt nước."
					})
				]
			}), /* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-10 items-start",
				children: MACRO_ITEMS.map((item) => /* @__PURE__ */ jsxs("figure", {
					className: `flex flex-col gap-5 ${item.gridClass}`,
					children: [/* @__PURE__ */ jsx("div", {
						className: "w-full aspect-square overflow-hidden rounded-xl bg-[#F6F8FA]",
						children: /* @__PURE__ */ jsx(ResilientImage, {
							asset: item.asset,
							sizes: "(max-width: 767px) 100vw, 560px",
							tone: item.tone,
							alt: item.alt,
							className: "w-full h-full object-cover block"
						})
					}), /* @__PURE__ */ jsxs("figcaption", {
						className: "flex flex-col gap-1.5 max-w-md",
						children: [/* @__PURE__ */ jsx("h3", {
							className: "font-cinema text-title-lg text-[#0B1E47]",
							children: item.title
						}), /* @__PURE__ */ jsx("p", {
							className: "font-body text-[16px] text-[#475569]",
							children: item.caption
						})]
					})]
				}, item.id))
			})]
		})
	});
};
// src/components/MetricsSection.tsx
var METRICS = [
	{
		value: "4g",
		description: "Mỗi viên nén đậm đặc"
	},
	{
		value: "4 lít",
		description: "Nước sạch pha cùng 1 viên"
	},
	{
		value: "60 lít",
		description: "Dung dịch rửa kính mỗi lọ 15 viên"
	}
];
var MetricsSection = () => {
	const { ref, fadeClass } = useFadeInOnScroll();
	return /* @__PURE__ */ jsx("section", {
		id: "scene-metrics",
		"aria-labelledby": "metrics-heading",
		className: "scroll-mt-20 py-24 md:py-36 bg-[#F6F8FA] text-[#0F172A] border-y border-[#E2E8F0]",
		children: /* @__PURE__ */ jsxs("div", {
			ref,
			className: `container-standard flex flex-col gap-16 md:gap-20 ${fadeClass}`,
			children: [/* @__PURE__ */ jsxs("header", {
				className: "max-w-2xl flex flex-col gap-3",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "font-label text-label-sm text-[#0E7490]",
						children: "Định lượng cô đặc"
					}),
					/* @__PURE__ */ jsx("h2", {
						id: "metrics-heading",
						className: "font-cinema text-headline-lg-mobile md:text-headline-lg text-[#0B1E47] text-balance",
						children: "1 lọ 15 viên = 60 lít nước rửa kính"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "font-body text-[16px] md:text-[18px] text-[#475569]",
						children: "Gọn nhẹ trong cốp xe, dễ pha đúng tỷ lệ 1 viên / 4 lít nước sạch."
					})
				]
			}), /* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10 pt-4 border-t border-[#E2E8F0]",
				children: METRICS.map((metric) => /* @__PURE__ */ jsxs("div", {
					className: "flex flex-col gap-3 pt-4",
					children: [/* @__PURE__ */ jsx("span", {
						className: "font-cinema text-[56px] sm:text-[68px] lg:text-[80px] leading-none font-bold tracking-tight text-[#0B1E47] tabular-nums",
						children: metric.value
					}), /* @__PURE__ */ jsx("span", {
						className: "font-body text-[16px] text-[#475569]",
						children: metric.description
					})]
				}, metric.value))
			})]
		})
	});
};
// src/utils/smoothScroll.ts
function getStickyHeaderOffset() {
	const headerBar = document.getElementById("site-header-bar") || document.querySelector("header");
	if (!headerBar) return 80;
	return Math.round(headerBar.getBoundingClientRect().height) + 8;
}
function computeTargetScrollY(target) {
	const offset = getStickyHeaderOffset();
	const rawY = window.scrollY + target.getBoundingClientRect().top - offset;
	const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
	return Math.max(0, Math.min(Math.round(rawY), maxScroll));
}
/**
* Cuộn mượt tự nhiên tới section mục tiêu, tôn trọng prefers-reduced-motion và chiều cao header cố định.
*/
function scrollToSection(targetId) {
	if (typeof window === "undefined") return false;
	const target = document.getElementById(targetId);
	if (!target) return false;
	const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	const targetY = computeTargetScrollY(target);
	window.scrollTo({
		top: targetY,
		behavior: reducedMotion ? "auto" : "smooth"
	});
	return true;
}
/**
* Cuộn mượt tới vị trí Y cụ thể trên trang (ví dụ về đầu trang khi bấm logo).
*/
function scrollToPosition(topY) {
	if (typeof window === "undefined") return;
	const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
	const clampedY = Math.max(0, Math.min(Math.round(topY), maxScroll));
	const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	window.scrollTo({
		top: clampedY,
		behavior: reducedMotion ? "auto" : "smooth"
	});
}
// src/components/Navbar.tsx
var BASE_NAV_LINKS = [
	{
		label: "Câu chuyện",
		href: "/#cau-chuyen",
		targetId: "cau-chuyen"
	},
	{
		label: "Nhìn gần",
		href: "/#nhin-gan",
		targetId: "nhin-gan"
	},
	{
		label: "Cách pha",
		href: "/#huong-dan",
		targetId: "huong-dan"
	},
	{
		label: "Thông số",
		href: "/#thong-tin-san-pham",
		targetId: "thong-tin-san-pham"
	},
	{
		label: "Hỏi đáp",
		href: "/#hoi-dap",
		targetId: "hoi-dap"
	}
];
var Navbar = ({ currentPath = "/", onNavigate, onOpenContact }) => {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const navLinks = BRAND_CONFIG.mediaReadiness.hasRealBeforeAfterPhotos ? [
		BASE_NAV_LINKS[0],
		BASE_NAV_LINKS[1],
		BASE_NAV_LINKS[2],
		{
			label: "Trước & Sau",
			href: "/#scene-before-after",
			targetId: "scene-before-after"
		},
		BASE_NAV_LINKS[4]
	] : BASE_NAV_LINKS;
	const handleSmoothScroll = (event, targetId) => {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
		if (currentPath !== "/" && onNavigate) {
			event.preventDefault();
			setMobileMenuOpen(false);
			onNavigate("/", targetId);
			return;
		}
		if (scrollToSection(targetId)) event.preventDefault();
		setMobileMenuOpen(false);
	};
	const handleLogoClick = (event) => {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
		event.preventDefault();
		setMobileMenuOpen(false);
		if (currentPath !== "/" && onNavigate) {
			onNavigate("/");
			return;
		}
		scrollToPosition(0);
	};
	return /* @__PURE__ */ jsxs("header", {
		className: "sticky top-0 z-40 bg-[#0B1626]/92 backdrop-blur-md text-white border-b border-white/10",
		children: [/* @__PURE__ */ jsxs("div", {
			id: "site-header-bar",
			className: "container-standard h-[72px] flex items-center justify-between gap-8",
			children: [
				/* @__PURE__ */ jsx("a", {
					href: "/",
					onClick: handleLogoClick,
					"aria-label": "VINALSTAR — Về trang chủ",
					className: "inline-flex items-center shrink-0 rounded-md bg-white px-2.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#56D4E3]",
					children: /* @__PURE__ */ jsx(ResilientImage, {
						src: VINALSTAR_IMAGES.logo,
						alt: "Logo thương hiệu VINALSTAR",
						width: 160,
						height: 70,
						priority: true,
						tone: "none",
						className: "h-9 sm:h-10 w-auto object-contain block"
					})
				}),
				/* @__PURE__ */ jsx("nav", {
					"aria-label": "Điều hướng chính",
					className: "hidden lg:flex items-center gap-8",
					children: navLinks.map((item) => /* @__PURE__ */ jsx("a", {
						href: item.href,
						onClick: (e) => handleSmoothScroll(e, item.targetId),
						className: "inline-flex items-center min-h-[44px] font-label text-[15px] text-white/85 hover:text-[#56D4E3] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#56D4E3] rounded-sm",
						children: item.label
					}, item.href))
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3 shrink-0",
					children: [/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => onOpenContact?.(),
						className: "hidden md:inline-flex items-center justify-center min-h-[40px] px-4 rounded-lg border border-white/25 text-white hover:border-[#56D4E3] hover:text-[#56D4E3] font-label text-[14px] whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#56D4E3]",
						children: "Liên hệ"
					}), /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => setMobileMenuOpen((prev) => !prev),
						"aria-expanded": mobileMenuOpen,
						"aria-controls": "mobile-nav-drawer",
						"aria-label": mobileMenuOpen ? "Đóng menu điều hướng" : "Mở menu điều hướng",
						className: "lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/20 text-white hover:border-[#56D4E3] hover:text-[#56D4E3] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#56D4E3]",
						children: /* @__PURE__ */ jsx("span", {
							className: "material-symbols-outlined text-[22px]",
							"aria-hidden": "true",
							children: mobileMenuOpen ? "close" : "menu"
						})
					})]
				})
			]
		}), mobileMenuOpen && /* @__PURE__ */ jsx("nav", {
			id: "mobile-nav-drawer",
			"aria-label": "Điều hướng di động",
			className: "lg:hidden absolute left-0 right-0 top-full bg-[#0B1626] border-t border-white/10 shadow-xl px-6 py-4",
			children: /* @__PURE__ */ jsxs("div", {
				className: "flex flex-col gap-1",
				children: [navLinks.map((item) => /* @__PURE__ */ jsx("a", {
					href: item.href,
					onClick: (e) => handleSmoothScroll(e, item.targetId),
					className: "min-h-[44px] flex items-center font-label text-[16px] text-white/90 hover:text-[#56D4E3] transition-colors",
					children: item.label
				}, item.href)), /* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: () => {
						setMobileMenuOpen(false);
						onOpenContact?.();
					},
					className: "mt-2 min-h-[44px] flex items-center font-label text-[16px] text-[#56D4E3] cursor-pointer text-left",
					children: ["Liên hệ · ", BRAND_CONFIG.phone]
				})]
			})
		})]
	});
};
// src/components/NotFoundPage.tsx
var NotFoundPage = ({ onNavigateHome }) => {
	const handleHomeClick = (event) => {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
		event.preventDefault();
		onNavigateHome();
	};
	return /* @__PURE__ */ jsx("section", {
		"aria-labelledby": "not-found-heading",
		className: "py-24 md:py-36 bg-[#F6F8FA] text-[#0F172A] flex-1 flex items-center",
		children: /* @__PURE__ */ jsx("div", {
			className: "container-standard",
			children: /* @__PURE__ */ jsxs("div", {
				className: "max-w-xl mx-auto card-standard bg-white p-8 sm:p-12 text-center flex flex-col items-center gap-5",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "font-label text-label-sm text-[#0E7490]",
						children: "Lỗi 404"
					}),
					/* @__PURE__ */ jsx("h1", {
						id: "not-found-heading",
						className: "font-cinema text-headline-lg-mobile md:text-headline-lg text-[#0B1E47] text-balance",
						children: "Không tìm thấy trang bạn yêu cầu"
					}),
					/* @__PURE__ */ jsxs("p", {
						className: "font-body text-[16px] leading-relaxed text-[#475569]",
						children: [
							"Đường dẫn có thể đã thay đổi hoặc không tồn tại trên website",
							" ",
							BRAND_CONFIG.brandName,
							". Bạn có thể quay về trang chủ để xem thông tin sản phẩm viên sủi nước rửa kính ô tô."
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap items-center justify-center gap-3 pt-2",
						children: [/* @__PURE__ */ jsxs("a", {
							href: "/",
							onClick: handleHomeClick,
							className: "inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-lg bg-[#0B1E47] text-white font-label text-[15px] font-semibold hover:opacity-90 transition",
							children: [/* @__PURE__ */ jsx("span", {
								className: "material-symbols-outlined text-[20px]",
								"aria-hidden": "true",
								children: "arrow_back"
							}), /* @__PURE__ */ jsx("span", { children: "Về trang chủ" })]
						}), /* @__PURE__ */ jsx("a", {
							href: `tel:${BRAND_CONFIG.phoneDigits}`,
							className: "inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-lg border border-[#E2E8F0] bg-white text-[#0B1E47] hover:bg-[#F6F8FA] font-label text-[15px] font-semibold tabular-nums transition",
							children: /* @__PURE__ */ jsxs("span", { children: ["Hotline ", BRAND_CONFIG.phone] })
						})]
					})
				]
			})
		})
	});
};
// src/components/ProductSpecsSection.tsx
var ProductSpecsSection = () => {
	const { ref, fadeClass } = useFadeInOnScroll();
	const { productSpecs } = BRAND_CONFIG;
	const rows = [
		{
			label: "Tên sản phẩm",
			value: "Viên sủi nước rửa kính ô tô VINALSTAR"
		},
		{
			label: "Quy cách đóng gói",
			value: "15 viên x 4g (1 viên pha 4 lít, 1 lọ pha 60 lít nước rửa kính)"
		},
		{
			label: "Thành phần chính",
			value: "Sodium Bicarbonate, Fumaric Acid, Sodium Lauryl Sulfate"
		},
		{
			label: "Đơn vị nhập khẩu & phân phối",
			value: `${BRAND_CONFIG.companyName} — ${BRAND_CONFIG.address}`
		}
	];
	if (productSpecs.origin.trim()) rows.push({
		label: "Xuất xứ",
		value: productSpecs.origin.trim()
	});
	if (productSpecs.shelfLife.trim()) rows.push({
		label: "Hạn sử dụng",
		value: productSpecs.shelfLife.trim()
	});
	if (productSpecs.declarationNumber.trim()) rows.push({
		label: "Số công bố / Phiếu kiểm nghiệm",
		value: productSpecs.declarationNumber.trim()
	});
	const hasDocFile = isSafeDocumentUrl(productSpecs.declarationFileUrl);
	return /* @__PURE__ */ jsx("section", {
		id: "thong-tin-san-pham",
		"aria-labelledby": "product-specs-heading",
		className: "scroll-mt-20 py-24 md:py-36 bg-white text-[#0F172A] border-t border-[#E2E8F0]",
		children: /* @__PURE__ */ jsxs("div", {
			ref,
			className: `container-standard ${fadeClass}`,
			children: [/* @__PURE__ */ jsxs("header", {
				className: "max-w-2xl mb-14 md:mb-16 flex flex-col gap-3",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "font-label text-label-sm text-[#0E7490]",
						children: "Minh bạch thông số"
					}),
					/* @__PURE__ */ jsx("h2", {
						id: "product-specs-heading",
						className: "font-cinema text-headline-lg-mobile md:text-headline-lg text-[#0B1E47] text-balance",
						children: "Thông tin sản phẩm VINALSTAR"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "font-body text-[16px] md:text-[18px] text-[#475569]",
						children: "Thông số quy cách, thành phần và đơn vị phân phối chính thức."
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "border-t border-[#E2E8F0]",
				children: [/* @__PURE__ */ jsx("dl", {
					className: "divide-y divide-[#E2E8F0]",
					children: rows.map((row) => /* @__PURE__ */ jsxs("div", {
						className: "py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-8 items-baseline",
						children: [/* @__PURE__ */ jsx("dt", {
							className: "sm:col-span-4 font-label text-[16px] font-semibold text-[#0B1E47]",
							children: row.label
						}), /* @__PURE__ */ jsx("dd", {
							className: "sm:col-span-8 font-body text-[16px] leading-relaxed text-[#0F172A] m-0",
							children: row.value
						})]
					}, row.label))
				}), hasDocFile && /* @__PURE__ */ jsxs("div", {
					className: "pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4",
					children: [/* @__PURE__ */ jsx("span", {
						className: "font-body text-[16px] text-[#0F172A]",
						children: "Tài liệu công bố / phiếu kiểm nghiệm sản phẩm"
					}), /* @__PURE__ */ jsxs("a", {
						href: productSpecs.declarationFileUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0B1E47] text-white hover:opacity-90 font-label text-[15px] transition",
						children: [/* @__PURE__ */ jsx("span", { children: "Xem file công bố" }), /* @__PURE__ */ jsx("span", {
							className: "material-symbols-outlined text-[18px]",
							"aria-hidden": "true",
							children: "open_in_new"
						})]
					})]
				})]
			})]
		})
	});
};
// src/utils/scrollStory.ts
function clamp01(value) {
	if (!Number.isFinite(value)) return 0;
	if (value < 0) return 0;
	if (value > 1) return 1;
	return value;
}
/**
* Computes smooth editorial crossfade opacities, gentle scale (strictly <= 1.05),
* active chapter index, and scroll-scrub progress for the dissolve chapter.
*/
function computeScrollStoryState(rawProgress, chapterCount, dissolveChapterIndex = 2) {
	const progress = clamp01(rawProgress);
	const count = Math.max(1, Math.floor(chapterCount));
	const scaled = progress * count;
	const activeIndex = Math.min(count - 1, Math.floor(scaled));
	const chapterOpacities = [];
	const chapterScales = [];
	for (let i = 0; i < count; i++) {
		const start = i / count;
		const end = (i + 1) / count;
		const span = end - start;
		const local = clamp01((progress - start) / span);
		chapterScales.push(Number((1 + local * .05).toFixed(4)));
		const fadeEdge = .16;
		let opacity = 0;
		if (progress >= start - span * fadeEdge && progress <= end + span * fadeEdge) {
			if (i === 0 && progress <= end - span * fadeEdge) opacity = 1;
			else if (i === count - 1 && progress >= start + span * fadeEdge) opacity = 1;
			else if (progress < start + span * fadeEdge) opacity = clamp01((progress - (start - span * fadeEdge)) / (2 * span * fadeEdge));
			else if (progress > end - span * fadeEdge) opacity = clamp01((end + span * fadeEdge - progress) / (2 * span * fadeEdge));
			else opacity = 1;
		}
		chapterOpacities.push(Number(opacity.toFixed(4)));
	}
	const dissolveStart = dissolveChapterIndex / count;
	const dissolveSpan = 1 / count;
	return {
		activeIndex,
		chapterOpacities,
		chapterScales,
		dissolveProgress: clamp01((progress - dissolveStart) / dissolveSpan)
	};
}
// src/components/StoryScrollytelling.tsx
var STORY_BEATS = [
	{
		id: "story-bottle",
		stepLabel: "01 · Lọ sản phẩm",
		heading: "Viên sủi rửa kính ô tô VINALSTAR là gì?",
		subtitle: "15 viên nén 4g cô đặc — 1 lọ pha thành 60 lít nước rửa kính dùng ngay.",
		kind: "image",
		asset: MEDIA_MANIFEST.productStudio,
		tone: "product",
		alt: "Lọ 15 viên sủi nén đậm đặc VINALSTAR 4g mỗi viên",
		isMainHeading: true
	},
	{
		id: "story-tablet",
		stepLabel: "02 · Viên sủi cận cảnh",
		heading: "4g nén phân tử đậm đặc",
		subtitle: "Gọn nhẹ trong cốp xe, không lo đổ tràn, sẵn sàng cho mọi chuyến đi.",
		kind: "image",
		asset: MEDIA_MANIFEST.macroTablet,
		tone: "product",
		alt: "Cận cảnh viên sủi nén đậm đặc VINALSTAR 4g"
	},
	{
		id: "story-dissolve",
		stepLabel: "03 · Viên tan trong nước",
		heading: "Chạm nước là tan nhanh",
		subtitle: "Viên sủi tạo bọt mịn và hòa tan đều trong 4 lít nước sạch trong giây lát.",
		kind: "dissolve-video",
		asset: MEDIA_MANIFEST.dissolvePoster,
		tone: "editorial",
		alt: "Viên sủi bọt mịn VINALSTAR hòa tan đều trong nước sạch"
	},
	{
		id: "story-windshield",
		stepLabel: "04 · Kính lái sạch",
		heading: "Một viên nhỏ. Tầm nhìn lớn.",
		subtitle: "Hỗ trợ làm sạch bụi bẩn, dầu mỡ, vết côn trùng và giúp cần gạt êm hơn.",
		kind: "image",
		asset: MEDIA_MANIFEST.contextWindshield,
		tone: "editorial",
		alt: "Kính lái ô tô sáng trong sau khi sử dụng dung dịch VINALSTAR"
	}
];
var StoryScrollytelling = () => {
	const trackRef = useRef(null);
	const videoRef = useRef(null);
	const [progress, setProgress] = useState(0);
	const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
	useEffect(() => {
		if (typeof window === "undefined") return;
		const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
		setPrefersReducedMotion(motionQuery.matches);
		const handleMotionChange = (e) => {
			setPrefersReducedMotion(e.matches);
		};
		motionQuery.addEventListener("change", handleMotionChange);
		let rafId = 0;
		const updateProgress = () => {
			rafId = 0;
			const el = trackRef.current;
			if (!el) return;
			const rect = el.getBoundingClientRect();
			const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
			const next = clamp01(-rect.top / scrollable);
			setProgress(next);
		};
		const onScroll = () => {
			if (rafId) return;
			rafId = window.requestAnimationFrame(updateProgress);
		};
		updateProgress();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll, { passive: true });
		return () => {
			motionQuery.removeEventListener("change", handleMotionChange);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
			if (rafId) window.cancelAnimationFrame(rafId);
		};
	}, []);
	const storyState = computeScrollStoryState(progress, STORY_BEATS.length, 2);
	useEffect(() => {
		if (prefersReducedMotion) return;
		const video = videoRef.current;
		if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
		const targetTime = storyState.dissolveProgress * Math.max(0, video.duration - .04);
		if (Math.abs(video.currentTime - targetTime) > .025) try {
			video.currentTime = targetTime;
		} catch {}
	}, [storyState.dissolveProgress, prefersReducedMotion]);
	const jumpToBeat = (index) => {
		const el = trackRef.current;
		if (!el || typeof window === "undefined") return;
		const trackTop = el.getBoundingClientRect().top + window.scrollY;
		const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
		const targetFraction = (index + .35) / STORY_BEATS.length;
		window.scrollTo({
			top: trackTop + scrollable * targetFraction,
			behavior: prefersReducedMotion ? "auto" : "smooth"
		});
	};
	if (prefersReducedMotion) return /* @__PURE__ */ jsx("section", {
		id: "cau-chuyen",
		"aria-labelledby": "story-heading",
		className: "scroll-mt-20 py-24 md:py-36 bg-[#0B1626] text-white",
		children: /* @__PURE__ */ jsx("div", {
			className: "container-standard flex flex-col gap-20",
			children: STORY_BEATS.map((beat) => /* @__PURE__ */ jsxs("article", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center",
				children: [/* @__PURE__ */ jsx("div", {
					className: "lg:col-span-7 overflow-hidden rounded-xl aspect-[3/2] bg-[#111D29]",
					children: /* @__PURE__ */ jsx(ResilientImage, {
						asset: beat.asset,
						sizes: "(max-width: 1023px) 100vw, 700px",
						tone: beat.tone,
						alt: beat.alt,
						className: "w-full h-full object-cover block"
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "lg:col-span-5 flex flex-col gap-3",
					children: [
						/* @__PURE__ */ jsx("p", {
							className: "font-label text-label-sm text-[#56D4E3]",
							children: beat.stepLabel
						}),
						beat.isMainHeading ? /* @__PURE__ */ jsx("h2", {
							id: "story-heading",
							className: "font-cinema text-headline-lg-mobile md:text-headline-lg text-white text-balance",
							children: beat.heading
						}) : /* @__PURE__ */ jsx("h3", {
							className: "font-cinema text-headline-lg-mobile md:text-headline-lg text-white text-balance",
							children: beat.heading
						}),
						/* @__PURE__ */ jsx("p", {
							className: "font-body text-[16px] md:text-[18px] leading-relaxed text-white/80",
							children: beat.subtitle
						})
					]
				})]
			}, beat.id))
		})
	});
	return /* @__PURE__ */ jsx("section", {
		id: "cau-chuyen",
		"aria-labelledby": "story-heading",
		ref: trackRef,
		className: "relative scroll-mt-20 bg-[#0B1626] text-white h-[360vh]",
		children: /* @__PURE__ */ jsx("div", {
			className: "sticky top-0 h-screen w-full flex items-center overflow-hidden",
			children: /* @__PURE__ */ jsxs("div", {
				className: "container-standard py-20 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center w-full",
				children: [/* @__PURE__ */ jsx("div", {
					className: "lg:col-span-7 relative w-full aspect-[3/2] rounded-xl overflow-hidden bg-[#111D29]",
					children: STORY_BEATS.map((beat, idx) => {
						const opacity = storyState.chapterOpacities[idx] ?? 0;
						const scale = storyState.chapterScales[idx] ?? 1;
						return /* @__PURE__ */ jsx("div", {
							"aria-hidden": storyState.activeIndex !== idx,
							className: "absolute inset-0 will-change-[opacity,transform]",
							style: {
								opacity,
								transform: `scale(${scale})`,
								transition: "opacity 140ms linear"
							},
							children: beat.kind === "dissolve-video" ? /* @__PURE__ */ jsx("video", {
								ref: videoRef,
								src: VINALSTAR_IMAGES.dissolveScrollVideo,
								poster: beat.asset.src,
								muted: true,
								playsInline: true,
								preload: "metadata",
								"aria-label": beat.alt,
								className: "w-full h-full object-cover block"
							}) : /* @__PURE__ */ jsx(ResilientImage, {
								asset: beat.asset,
								sizes: "(max-width: 1023px) 100vw, 720px",
								tone: beat.tone,
								alt: beat.alt,
								className: "w-full h-full object-cover block"
							})
						}, beat.id);
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "lg:col-span-5 flex flex-col justify-center gap-8",
					children: [/* @__PURE__ */ jsx("div", {
						className: "relative min-h-[156px] sm:min-h-[172px]",
						children: STORY_BEATS.map((beat, idx) => {
							const isActive = storyState.activeIndex === idx;
							return /* @__PURE__ */ jsxs("div", {
								className: `transition-opacity duration-300 ease-out ${isActive ? "opacity-100 relative z-10" : "opacity-0 pointer-events-none absolute inset-0"}`,
								children: [
									/* @__PURE__ */ jsx("p", {
										className: "font-label text-label-sm text-[#56D4E3] mb-3",
										children: beat.stepLabel
									}),
									beat.isMainHeading ? /* @__PURE__ */ jsx("h2", {
										id: "story-heading",
										className: "font-cinema text-headline-lg-mobile md:text-headline-lg text-white text-balance mb-4",
										children: beat.heading
									}) : /* @__PURE__ */ jsx("h3", {
										className: "font-cinema text-headline-lg-mobile md:text-headline-lg text-white text-balance mb-4",
										children: beat.heading
									}),
									/* @__PURE__ */ jsx("p", {
										className: "font-body text-[16px] md:text-[18px] leading-relaxed text-white/80 max-w-md text-pretty",
										children: beat.subtitle
									})
								]
							}, beat.id);
						})
					}), /* @__PURE__ */ jsx("div", {
						role: "tablist",
						"aria-label": "Các phân đoạn câu chuyện sản phẩm VINALSTAR",
						className: "flex items-center gap-3 pt-2",
						children: STORY_BEATS.map((beat, idx) => {
							const isActive = storyState.activeIndex === idx;
							return /* @__PURE__ */ jsx("button", {
								type: "button",
								role: "tab",
								"aria-selected": isActive,
								"aria-label": beat.stepLabel,
								onClick: () => jumpToBeat(idx),
								className: "group min-h-[44px] flex-1 flex items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#56D4E3] rounded-sm",
								children: /* @__PURE__ */ jsx("span", { className: `block w-full h-[2px] transition-colors duration-200 ${isActive ? "bg-[#56D4E3]" : "bg-white/25 group-hover:bg-white/50"}` })
							}, beat.id);
						})
					})]
				})]
			})
		})
	});
};
// src/components/ThreeStepsSection.tsx
var STEP_ASSETS = [
	MEDIA_MANIFEST.step1,
	MEDIA_MANIFEST.step2,
	MEDIA_MANIFEST.step3
];
var DILUTION_RATIOS = [{
	tablets: "1 viên",
	water: "4 lít nước sạch",
	note: "Phù hợp đa số bình nước rửa kính xe sedan và hatchback."
}, {
	tablets: "2 viên",
	water: "8 lít nước sạch",
	note: "Phù hợp bình dung tích lớn hoặc pha sẵn can dự trữ."
}];
var ThreeStepsSection = () => {
	const { ref, fadeClass } = useFadeInOnScroll();
	return /* @__PURE__ */ jsx("section", {
		id: "huong-dan",
		"aria-labelledby": "three-steps-heading",
		className: "scroll-mt-20 py-24 md:py-36 bg-[#0B1626] text-white",
		children: /* @__PURE__ */ jsxs("div", {
			ref,
			className: `container-standard ${fadeClass}`,
			children: [
				/* @__PURE__ */ jsxs("header", {
					className: "max-w-2xl mb-14 md:mb-20 flex flex-col gap-3",
					children: [
						/* @__PURE__ */ jsx("p", {
							className: "font-label text-label-sm text-[#56D4E3]",
							children: "Dùng chỉ 3 bước"
						}),
						/* @__PURE__ */ jsx("h2", {
							id: "three-steps-heading",
							className: "font-cinema text-headline-lg-mobile md:text-headline-lg text-white text-balance",
							children: "Cách pha viên sủi nước rửa kính ô tô trong 3 bước"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "font-body text-[16px] md:text-[18px] text-white/75",
							children: "Nhanh gọn trong cốp xe, không cần mang can nặng."
						})
					]
				}),
				/* @__PURE__ */ jsx("div", {
					"aria-label": "3 bước sử dụng viên sủi VINALSTAR",
					className: "grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8",
					children: HOW_TO_STEPS.map((step, index) => /* @__PURE__ */ jsxs("article", {
						className: "relative overflow-hidden rounded-xl bg-[#111D29] aspect-[3/2]",
						children: [
							/* @__PURE__ */ jsx(ResilientImage, {
								asset: STEP_ASSETS[index],
								sizes: "(max-width: 767px) 100vw, 400px",
								tone: "editorial",
								alt: step.alt,
								className: "w-full h-full object-cover block"
							}),
							/* @__PURE__ */ jsx("div", {
								"aria-hidden": "true",
								className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07132B]/90 via-[#07132B]/30 via-45% to-transparent"
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "absolute inset-x-0 bottom-0 p-6 flex flex-col items-start gap-1",
								children: [/* @__PURE__ */ jsx("span", {
									className: "font-cinema text-[20px] leading-none font-bold text-[#56D4E3] tabular-nums",
									children: step.number
								}), /* @__PURE__ */ jsx("h3", {
									className: "font-cinema text-[20px] leading-snug text-white",
									children: step.title
								})]
							})
						]
					}, step.number))
				}),
				/* @__PURE__ */ jsxs("div", {
					id: "ty-le-pha",
					className: "scroll-mt-24 mt-14 md:mt-16 pt-12 border-t border-white/10",
					children: [/* @__PURE__ */ jsx("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12",
						children: DILUTION_RATIOS.map((ratio) => /* @__PURE__ */ jsxs("div", {
							className: "flex flex-col gap-2",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-baseline gap-3",
								children: [
									/* @__PURE__ */ jsx("span", {
										className: "font-cinema text-[22px] font-bold text-[#56D4E3] tabular-nums",
										children: ratio.tablets
									}),
									/* @__PURE__ */ jsx("span", {
										className: "text-white/40",
										"aria-hidden": "true",
										children: "/"
									}),
									/* @__PURE__ */ jsx("span", {
										className: "font-cinema text-[22px] font-bold text-white tabular-nums",
										children: ratio.water
									})
								]
							}), /* @__PURE__ */ jsx("p", {
								className: "font-body text-[16px] text-white/75",
								children: ratio.note
							})]
						}, ratio.tablets))
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-10 font-body text-[16px] text-white/65",
						children: "Nên dùng nước sạch. Thử trên vùng nhỏ trước khi dùng cho bề mặt khác."
					})]
				})
			]
		})
	});
};
// src/components/VersatileUsesSection.tsx
/**
* Chỉ dùng ảnh bối cảnh (tỷ lệ cố định 3:2) — không trộn lẫn ảnh cận cảnh hoặc ảnh sản phẩm trong cùng khối.
*/
var USE_CASE_TILES = [
	{
		id: "kinh-lai",
		label: "Trên mọi cung đường",
		title: "Kính lái trong veo",
		asset: MEDIA_MANIFEST.contextWindshield,
		alt: "Kính lái ô tô trong veo nhìn ra cung đường ven biển sạch bóng sau mưa"
	},
	{
		id: "cua-so-guong",
		label: "Không gian sống",
		title: "Cửa sổ & gương tại nhà",
		asset: MEDIA_MANIFEST.contextWindowMirror,
		alt: "Cửa sổ kính lớn và gương soi tại nhà sáng trong, ngập nắng tự nhiên"
	},
	{
		id: "can-gat",
		label: "Vận hành êm ái",
		title: "Cần gạt êm hơn",
		asset: MEDIA_MANIFEST.contextWiper,
		alt: "Cần gạt mưa ô tô quét mượt mà trên bề mặt kính lái ướt, để lại vệt kính trong sạch"
	},
	{
		id: "duong-mua",
		label: "Làm sạch bụi bẩn & dầu mỡ",
		title: "Sạch côn trùng & dầu mỡ",
		asset: MEDIA_MANIFEST.contextRainPass,
		alt: "Xe ô tô di chuyển dưới trời mưa lớn trên đường đèo"
	}
];
var VersatileUsesSection = () => {
	const { ref, fadeClass } = useFadeInOnScroll();
	return /* @__PURE__ */ jsx("section", {
		id: "cong-dung",
		"aria-labelledby": "versatile-uses-heading",
		className: "scroll-mt-20 py-24 md:py-36 bg-white text-[#0F172A]",
		children: /* @__PURE__ */ jsxs("div", {
			ref,
			className: `container-standard ${fadeClass}`,
			children: [
				/* @__PURE__ */ jsxs("header", {
					className: "max-w-3xl mb-14 md:mb-20 flex flex-col gap-3",
					children: [
						/* @__PURE__ */ jsx("p", {
							className: "font-label text-label-sm text-[#0E7490]",
							children: "Một viên – Nhiều không gian trong sạch"
						}),
						/* @__PURE__ */ jsx("h2", {
							id: "versatile-uses-heading",
							className: "font-cinema text-headline-lg-mobile md:text-headline-lg text-[#0B1E47] text-balance",
							children: "Công dụng viên sủi rửa kính: kính lái, cửa sổ, gương"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "font-body text-[16px] md:text-[18px] text-[#475569]",
							children: "Từ kính lái đến ô cửa nhà bạn."
						})
					]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8",
					children: USE_CASE_TILES.map((tile) => /* @__PURE__ */ jsxs("article", {
						className: "relative overflow-hidden rounded-xl bg-[#0B1626] aspect-[3/2]",
						children: [
							/* @__PURE__ */ jsx(ResilientImage, {
								asset: tile.asset,
								sizes: "(max-width: 767px) 100vw, 580px",
								tone: "editorial",
								alt: tile.alt,
								className: "w-full h-full object-cover block"
							}),
							/* @__PURE__ */ jsx("div", {
								"aria-hidden": "true",
								className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07132B]/88 via-[#07132B]/28 via-45% to-transparent"
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "absolute inset-x-0 bottom-0 p-6 md:p-8 flex flex-col items-start gap-1",
								children: [
									/* @__PURE__ */ jsx("span", {
										className: "font-label text-label-sm text-[#56D4E3]",
										children: tile.label
									}),
									/* @__PURE__ */ jsx("h3", {
										className: "font-cinema text-[22px] leading-snug text-white",
										children: tile.title
									}),
									/* @__PURE__ */ jsx("p", {
										className: "font-body text-[15px] text-white/80",
										children: "Pha 1 viên / 4 lít nước sạch"
									})
								]
							})
						]
					}, tile.id))
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-10 font-body text-[16px] text-[#475569] max-w-2xl",
					children: "Pha theo hướng dẫn trên bao bì. Nên thử trên vùng nhỏ trước khi dùng cho bề mặt khác."
				})
			]
		})
	});
};
// src/components/WeatherGallerySection.tsx
var WEATHER_ITEMS = [
	{
		title: "Mưa đèo",
		asset: MEDIA_MANIFEST.contextRainPass,
		alt: "Lái xe qua mưa đèo với kính lái rõ tầm nhìn"
	},
	{
		title: "Bụi đường",
		asset: MEDIA_MANIFEST.contextDustyRoad,
		alt: "Lái xe trên đường bụi với dung dịch rửa kính VINALSTAR"
	},
	{
		title: "Nắng gắt",
		asset: MEDIA_MANIFEST.contextSunGlare,
		alt: "Lái xe dưới nắng gắt với bề mặt kính lái sạch trong"
	}
];
var WeatherGallerySection = () => {
	const { ref, fadeClass } = useFadeInOnScroll();
	return /* @__PURE__ */ jsx("section", {
		id: "scene-gallery",
		"aria-labelledby": "weather-gallery-heading",
		className: "scroll-mt-20 py-24 md:py-36 bg-[#F6F8FA] text-[#0F172A] border-t border-[#E2E8F0]",
		children: /* @__PURE__ */ jsxs("div", {
			ref,
			className: `container-standard flex flex-col gap-14 md:gap-16 ${fadeClass}`,
			children: [/* @__PURE__ */ jsxs("header", {
				className: "max-w-2xl flex flex-col gap-3",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "font-label text-label-sm text-[#0E7490]",
						children: "Mọi điều kiện thời tiết"
					}),
					/* @__PURE__ */ jsx("h2", {
						id: "weather-gallery-heading",
						className: "font-cinema text-headline-lg-mobile md:text-headline-lg text-[#0B1E47] text-balance",
						children: "Vững lái mọi cung đường."
					}),
					/* @__PURE__ */ jsx("p", {
						className: "font-body text-[16px] md:text-[18px] text-[#475569]",
						children: "Mưa đèo · Bụi đường · Nắng gắt."
					})
				]
			}), /* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8",
				children: WEATHER_ITEMS.map((item) => /* @__PURE__ */ jsxs("article", {
					className: "relative aspect-[3/2] rounded-xl overflow-hidden bg-[#0B1626]",
					children: [
						/* @__PURE__ */ jsx(ResilientImage, {
							asset: item.asset,
							sizes: "(max-width: 767px) 100vw, 400px",
							tone: "editorial",
							alt: item.alt,
							className: "w-full h-full object-cover block"
						}),
						/* @__PURE__ */ jsx("div", {
							"aria-hidden": "true",
							className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07132B]/85 via-[#07132B]/20 via-40% to-transparent"
						}),
						/* @__PURE__ */ jsx("div", {
							className: "absolute inset-x-0 bottom-0 p-6",
							children: /* @__PURE__ */ jsx("h3", {
								className: "font-cinema text-[20px] text-white",
								children: item.title
							})
						})
					]
				}, item.title))
			})]
		})
	});
};
// src/seo/seoConfig.ts
function normalizeRoutePath(rawPath) {
	const withoutQuery = rawPath.split("?")[0].split("#")[0];
	if (!withoutQuery || withoutQuery === "/") return "/";
	return withoutQuery.replace(/\/+$/, "") || "/";
}
function getCanonicalOrigin() {
	return ((typeof process !== "undefined" && process.env && process.env.SITE_URL ? process.env.SITE_URL : "") || BRAND_CONFIG.siteDomain).trim().replace(/\/+$/, "");
}
function toAbsoluteSiteUrl(relativePath) {
	return `${getCanonicalOrigin()}${relativePath.startsWith("/") ? relativePath : `/${relativePath}`}`;
}
function buildOrganizationSchema() {
	return {
		"@type": "Organization",
		"@id": toAbsoluteSiteUrl("/#organization"),
		name: BRAND_CONFIG.companyName,
		url: toAbsoluteSiteUrl("/"),
		logo: toAbsoluteSiteUrl("/images/vinalstar-logo.webp"),
		brand: {
			"@type": "Brand",
			name: BRAND_CONFIG.brandName
		},
		telephone: BRAND_CONFIG.phone,
		address: {
			"@type": "PostalAddress",
			streetAddress: BRAND_CONFIG.streetAddress,
			addressLocality: BRAND_CONFIG.city,
			addressCountry: BRAND_CONFIG.country
		}
	};
}
function buildHomeJsonLd() {
	const productUrl = toAbsoluteSiteUrl("/");
	const publishedFaqs = getPublishedFaqItems();
	return {
		"@context": "https://schema.org",
		"@graph": [
			buildOrganizationSchema(),
			{
				"@type": "Product",
				"@id": toAbsoluteSiteUrl("/#product"),
				name: "Viên sủi nước rửa kính ô tô VINALSTAR",
				description: "Viên sủi nước rửa kính ô tô VINALSTAR quy cách 15 viên x 4g, pha theo tỷ lệ 1 viên với 4 lít nước sạch, hỗ trợ làm sạch bụi bẩn, dầu mỡ, vết côn trùng trên kính lái và giúp cần gạt êm hơn.",
				brand: {
					"@type": "Brand",
					name: BRAND_CONFIG.brandName
				},
				manufacturer: { "@id": toAbsoluteSiteUrl("/#organization") },
				size: "15 viên x 4g",
				image: [toAbsoluteSiteUrl("/images/vinalstar-product.webp"), toAbsoluteSiteUrl("/images/og-vinalstar.jpg")],
				url: productUrl
			},
			{
				"@type": "FAQPage",
				"@id": toAbsoluteSiteUrl("/#faq"),
				mainEntity: publishedFaqs.map((item) => ({
					"@type": "Question",
					name: item.question,
					acceptedAnswer: {
						"@type": "Answer",
						text: item.answer
					}
				}))
			},
			{
				"@type": "HowTo",
				"@id": toAbsoluteSiteUrl("/#howto"),
				name: "Cách pha viên sủi nước rửa kính ô tô VINALSTAR trong 3 bước",
				description: "Hướng dẫn pha 1 viên sủi nước rửa kính ô tô VINALSTAR với 4 lít nước sạch chỉ trong 3 bước.",
				supply: [{
					"@type": "HowToSupply",
					name: "1 viên sủi nước rửa kính ô tô VINALSTAR (4g)"
				}, {
					"@type": "HowToSupply",
					name: "4 lít nước sạch"
				}],
				step: HOW_TO_STEPS.map((step, index) => ({
					"@type": "HowToStep",
					position: index + 1,
					name: step.title,
					text: step.detail,
					image: toAbsoluteSiteUrl(step.imagePath)
				}))
			},
			{
				"@type": "VideoObject",
				"@id": toAbsoluteSiteUrl("/#video"),
				name: "Video trải nghiệm viên sủi nước rửa kính ô tô VINALSTAR hòa tan trong nước",
				description: "Viên sủi đậm đặc VINALSTAR hòa tan nhanh trong nước sạch — 1 viên pha 4 lít, 1 lọ 15 viên pha 60 lít nước rửa kính.",
				thumbnailUrl: [toAbsoluteSiteUrl("/images/video-poster.webp")],
				contentUrl: toAbsoluteSiteUrl("/media/vinalstar-dissolve-scroll.mp4"),
				uploadDate: "2026-01-01",
				duration: "PT2S",
				publisher: { "@id": toAbsoluteSiteUrl("/#organization") }
			}
		]
	};
}
function getRouteSeoMetadata(rawPath) {
	const path = normalizeRoutePath(rawPath);
	const ogImage = toAbsoluteSiteUrl("/images/og-vinalstar.jpg");
	const ogImageAlt = "Viên sủi nước rửa kính ô tô VINALSTAR — Sạch bóng kính lái mọi cơn mưa";
	if (path === "/") {
		const homeUrl = toAbsoluteSiteUrl("/");
		return {
			path: "/",
			statusCode: 200,
			title: "VINALSTAR — Viên Sủi Nước Rửa Kính Ô Tô | 1 Viên Pha 4 Lít",
			description: "Viên sủi nước rửa kính ô tô VINALSTAR — 1 viên 4g pha 4 lít nước sạch, hỗ trợ làm sạch bụi bẩn, dầu mỡ, vết côn trùng trên kính lái và giúp cần gạt êm hơn.",
			canonicalUrl: homeUrl,
			ogType: "website",
			ogUrl: homeUrl,
			ogImage,
			ogImageAlt,
			jsonLd: buildHomeJsonLd()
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
			ogType: "article",
			ogUrl: canonicalUrl,
			ogImage,
			ogImageAlt,
			jsonLd: {
				"@context": "https://schema.org",
				"@graph": [
					buildOrganizationSchema(),
					{
						"@type": "WebPage",
						"@id": `${canonicalUrl}#webpage`,
						url: canonicalUrl,
						name: page.title,
						description: page.metaDescription,
						inLanguage: "vi",
						isPartOf: { "@id": toAbsoluteSiteUrl("/#organization") }
					},
					{
						"@type": "BreadcrumbList",
						itemListElement: [{
							"@type": "ListItem",
							position: 1,
							name: "Trang chủ",
							item: toAbsoluteSiteUrl("/")
						}, {
							"@type": "ListItem",
							position: 2,
							name: page.navLabel,
							item: canonicalUrl
						}]
					}
				]
			}
		};
	}
	const homeUrl = toAbsoluteSiteUrl("/");
	return {
		path,
		statusCode: 404,
		title: "Không tìm thấy trang (404) | VINALSTAR",
		description: "Đường dẫn bạn truy cập không tồn tại. Vui lòng quay lại trang chủ VINALSTAR để xem thông tin sản phẩm.",
		canonicalUrl: homeUrl,
		ogType: "website",
		ogUrl: homeUrl,
		ogImage,
		ogImageAlt,
		robots: "noindex, follow",
		jsonLd: {
			"@context": "https://schema.org",
			"@graph": [buildOrganizationSchema()]
		}
	};
}
function escapeHtmlAttr(value) {
	return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function renderSeoHeadTags(rawPath) {
	const seo = getRouteSeoMetadata(rawPath);
	const safeJsonLd = JSON.stringify(seo.jsonLd).replace(/</g, "\\u003c");
	return [
		`<title>${escapeHtmlAttr(seo.title)}</title>`,
		`<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
		seo.robots ? `<meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />` : "",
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
		`<script type="application/ld+json">${safeJsonLd}<\/script>`
	].filter(Boolean).join("\n    ");
}
function syncClientDocumentSeo(rawPath) {
	if (typeof document === "undefined") return;
	const seo = getRouteSeoMetadata(rawPath);
	document.title = seo.title;
	const setMeta = (selector, attrName, attrVal, content) => {
		let el = document.head.querySelector(selector);
		if (!el) {
			el = document.createElement("meta");
			el.setAttribute(attrName, attrVal);
			document.head.appendChild(el);
		}
		el.setAttribute("content", content);
	};
	setMeta("meta[name=\"description\"]", "name", "description", seo.description);
	setMeta("meta[property=\"og:type\"]", "property", "og:type", seo.ogType);
	setMeta("meta[property=\"og:url\"]", "property", "og:url", seo.ogUrl);
	setMeta("meta[property=\"og:title\"]", "property", "og:title", seo.title);
	setMeta("meta[property=\"og:description\"]", "property", "og:description", seo.description);
	setMeta("meta[property=\"og:image\"]", "property", "og:image", seo.ogImage);
	setMeta("meta[name=\"twitter:title\"]", "name", "twitter:title", seo.title);
	setMeta("meta[name=\"twitter:description\"]", "name", "twitter:description", seo.description);
	setMeta("meta[name=\"twitter:image\"]", "name", "twitter:image", seo.ogImage);
	let canonical = document.head.querySelector("link[rel=\"canonical\"]");
	if (!canonical) {
		canonical = document.createElement("link");
		canonical.setAttribute("rel", "canonical");
		document.head.appendChild(canonical);
	}
	canonical.setAttribute("href", seo.canonicalUrl);
	let ldScript = document.head.querySelector("script[type=\"application/ld+json\"]");
	if (!ldScript) {
		ldScript = document.createElement("script");
		ldScript.setAttribute("type", "application/ld+json");
		document.head.appendChild(ldScript);
	}
	ldScript.textContent = JSON.stringify(seo.jsonLd);
}
// src/App.tsx
function App({ initialPath = "/" }) {
	const [isContactOpen, setIsContactOpen] = useState(false);
	const [currentPath, setCurrentPath] = useState(() => normalizeRoutePath(initialPath));
	useEffect(() => {
		setCurrentPath(normalizeRoutePath(window.location.pathname));
		const handlePopState = () => {
			setCurrentPath(normalizeRoutePath(window.location.pathname));
		};
		window.addEventListener("popstate", handlePopState);
		return () => window.removeEventListener("popstate", handlePopState);
	}, []);
	useEffect(() => {
		syncClientDocumentSeo(currentPath);
	}, [currentPath]);
	const handleNavigate = useCallback((rawPath, targetSectionId) => {
		const nextPath = normalizeRoutePath(rawPath);
		const nextUrl = targetSectionId ? `${nextPath}#${targetSectionId}` : nextPath;
		if (window.location.pathname !== nextPath) {
			window.history.pushState({}, "", nextUrl);
			setCurrentPath(nextPath);
		}
		if (targetSectionId) window.setTimeout(() => {
			scrollToSection(targetSectionId);
		}, 60);
		else {
			window.scrollTo(0, 0);
			scrollToPosition(0);
		}
	}, []);
	const isHomePage = currentPath === "/";
	const activePolicyPage = isCorporatePageSlug(currentPath) ? CORPORATE_PAGES[currentPath] : null;
	return /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen flex flex-col bg-white text-[#0F172A] font-body antialiased overflow-x-clip",
		children: [
			/* @__PURE__ */ jsx(Navbar, {
				currentPath,
				onNavigate: handleNavigate,
				onOpenContact: () => setIsContactOpen(true)
			}),
			/* @__PURE__ */ jsx(ContactModal, {
				isOpen: isContactOpen,
				onClose: () => setIsContactOpen(false)
			}),
			/* @__PURE__ */ jsx("main", {
				className: "flex-1 flex flex-col",
				children: isHomePage ? /* @__PURE__ */ jsxs(Fragment, { children: [
					/* @__PURE__ */ jsx(HeroSection, {}),
					/* @__PURE__ */ jsx(StoryScrollytelling, {}),
					/* @__PURE__ */ jsx(MacroGallerySection, {}),
					/* @__PURE__ */ jsx(MetricsSection, {}),
					/* @__PURE__ */ jsx(ThreeStepsSection, {}),
					/* @__PURE__ */ jsx(VersatileUsesSection, {}),
					/* @__PURE__ */ jsx(BeforeAfterSection, {}),
					/* @__PURE__ */ jsx(WeatherGallerySection, {}),
					/* @__PURE__ */ jsx(ProductSpecsSection, {}),
					/* @__PURE__ */ jsx(CustomerReviewsSection, {}),
					/* @__PURE__ */ jsx(FaqSection, {})
				] }) : activePolicyPage ? /* @__PURE__ */ jsx(CorporatePolicyPage, {
					page: activePolicyPage,
					onNavigate: handleNavigate
				}) : /* @__PURE__ */ jsx(NotFoundPage, { onNavigateHome: () => handleNavigate("/") })
			}),
			/* @__PURE__ */ jsx(Footer, { onNavigate: handleNavigate })
		]
	});
}
// src/entry-server.tsx
function render(url) {
	const html = renderToString(/* @__PURE__ */ jsx(App, { initialPath: url }));
	const headTags = renderSeoHeadTags(url);
	const { statusCode } = getRouteSeoMetadata(url);
	return {
		html,
		headTags,
		statusCode
	};
}
export { render };
