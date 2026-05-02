export const SHOP_CATEGORIES = ["Royal Canin", "Pro Plan", "PetVibe Labs"];

export const SHOP_PRICE_BANDS = ["Dưới 500k", "500k - 1tr", "Trên 1tr"];

const RAW_SHOP_PRODUCTS = [
  {
    id: "advanced-mobility",
    slug: "cong-thuc-ho-tro-xuong-khop-sinh-hoc",
    title: "Viên nhai bổ khớp Advanced Mobility",
    summary: "Công thức đặc biệt chứa Glucosamine & Chondroitin.",
    brand: "Royal Canin",
    rating: "4.9 (128)",
    price: "850.000 ₫",
    priceValue: 850000,
    badge: "Bán chạy",
    category: "Royal Canin",
    petType: "Chó",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB1n5Cfz1rVd33BpjZT-7Ji6iKGe14ZZ0hgLlo__Ikr-pTZKz19KOhm1K9L28jnDbhbs6aXBZmHZawJY1oGnbciyPrG7sjBFCbjmLqos6LTaIFa83ngFOtxtpSAlTX1X8M_5aEB4YE0N9ax-JVeK1LWRabyfD9gslab7Zbt275p71yGM0wOmNaNVTZyzDMpSZcYmlpzKGl26Cv5hDYSs5_4Ksrp4A7KDjqVchZWlY45KjzFee4sO-hkhVNZO_7yuXiwYcRd_9yHzaQ"
  },
  {
    id: "metabolic",
    slug: "hat-kiem-soat-can-nang-metabolic",
    title: "Hạt kiểm soát cân nặng Metabolic",
    summary: "Tối ưu lượng calo cho chó lớn tuổi, ít vận động.",
    brand: "Pro Plan",
    rating: "4.8 (96)",
    price: "1.250.000 ₫",
    priceValue: 1250000,
    category: "Pro Plan",
    petType: "Chó",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBGauwY6kdbEsOiKmaRlEK0klPhYpZAnNGmjOnRjH24xejO7zlSKKFoarMpwz52HRM2VxmrRf5awUnHTmBIKML3VrdZtUb5qxm6jeq7k8svKDFjQbS4-LsJozc_u7EsoIGsQoc5LM1Fh0DuaShyj4BedemtcxM9j3RmeQXcYhK-C775l_-aEAaT-M4rKbcQ4xqloKgbDWNcG9HG4VZLEkAea-Exv2oLIxOF175q9H8Y7h-2iUUz15_6Lx43RYLwk_jxcKRRGcg2bEU"
  },
  {
    id: "smart-pet-water",
    slug: "may-loc-nuoc-tu-dong-smart-pet",
    title: "Máy lọc nước tự động Smart Pet",
    summary: "Theo dõi lượng nước uống qua ứng dụng PetVibe.",
    brand: "PetVibe Labs",
    rating: "4.9 (133)",
    price: "990.000 ₫",
    priceValue: 990000,
    category: "PetVibe Labs",
    petType: "Chó",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDm7OdeDboK6hBKqN4jpgVZ_p_cK6DQrdy7gFLnTgJwulJyokQEVn-V_TFbkaCcaKtOtDafjtkpukQBpCMk19XqD2m25YalmMzr8msLHZDLZApO0S3JxXpT97ecQnpHSXnm_kBMyvfM9Da6X05-LemlyXIoTP_FMZ2_q3DAMRQc68NrYO89UhbNk8BZNEXCrMQs_G7vnwrgalLRk7FKuDKqTx3Xl40rME3q3rUBK8efZOD7SsSKwVTxjejQl-0yfhfeIjbXHqrD2Jw"
  }
];

const SHOP_PRODUCT_OVERRIDES = {
  "cong-thuc-ho-tro-xuong-khop-sinh-hoc": {
    title: "Công thức Hỗ trợ Xương khớp Sinh học",
    summary:
      "Ma trận di động tiên tiến sử dụng AI dự đoán để cân bằng glucosamine, chondroitin và các thảo dược nhắm mục tiêu để tối ưu hóa tuổi thọ xương khớp của chó.",
    sold: "Đã bán 4.9k",
    primaryHref: "https://shopee.vn/",
    displayPrice: "1.200.000đ",
    displayCompareAt: "1.500.000đ",
    gallery: [
      {
        type: "image",
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuqZD5K1yJz-YfZvy_xNSv9eA3eeyruLEIn2R9QTuttCBfAN3xQAAZKfseDdauTwYxbYQstOYIMTcjq1Yc1mnSmlUZHxnO57MIkexHVf3wEWFDEEPmjqFKBEM7xJbJfn7MfGSU8ko2DQ3h9VDTWZZsJmZ_kcKOEk9qGob-fKW7vaWTUbYYmHaE9WCgoaAEK11iTonIgfPrQlKuoGD0elXTnKvrUaZ3412IxHOh4962L8eDyWS0Sw5-JQGmoOx_aFpca3Az04iUTas",
        alt: "Lọ bổ trợ xương khớp sinh học PetVibe"
      },
      {
        type: "image",
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgyPsohbwC-WQjWzIlh6jTjjbiICrWGtQ7x14G_UilPu3TAXisPTVuQO2_t__mD4JrZX-L6VSwdCUwr9U0idSqVbRwsXCQoWyiWjurAWM5R2xHKj4wAu4o72Mpa_8WQp6zr5kRAjnGwjnz7NW06CIjlXk0M0Lj6ztafNN6OcmPuEn32njMdEnfIzb1Mvzr6EgrDT5JDgC3BqaiqQVKB7iShJVkPXLazTwVvZIOhy5fe3gqg9kuk18_H1oXEI5DZ7S_GWRPDT6n-Bo",
        alt: "Chi tiết mặt trước sản phẩm"
      },
      {
        type: "image",
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCIw1jMCqfr50I3A1Ic8PMS4d7r2eDNBKQF2y_wQMv77bpzsWyXdhc_KFrNt08YTJF_TagDdekcrID513y6WGGhN63U0k0cX2UD_pbctkkn0J5_NCYkPaUFQG0JRD-qFQhW2JlBsCaUQKsBD4belw-pnGR9bzy2Ir9Gug21_r2ZS5FUiFvRKH67UtgfMIkY5S4pLdU4KL0fNJ1TpGTNO59uAT2ovJK3icEnwpDnd8QRbesIiEL5NwfcsojVSeU-kMfC2OcrY6gZrsQ",
        alt: "Góc chụp thay thế"
      },
      {
        type: "image",
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCGMoBRdr7nZU9lWcFmwNQxOcTwoHE2RSwGlnbceunSJoNQUWxxqugAvkC1ml1j-k4Piif17gFnnGziDYs9hpF_PkIo2DYnjabdtTkHtVpzz4G-TV6349mxUPNkNFDpX5UR5qMcSolFPEJCggE7J6WS2X9tEy2ysnQQYMNHNBR7ALcXd5A68J5TZXlDxEvlrHIBjuTd2iIdnYY9R3h8P_1wVwqp-UA5cv-tm58-CO8qUiUDfGtkwhn-o1nbwu4riQY4Kspl1rJ42NM",
        alt: "Hình bổ sung sản phẩm"
      }
    ],
    features: [
      "Hệ thống sinh học sử dụng enzyme vi nang để cân bằng viêm khớp.",
      "Ma trận AI dự đoán liều phù hợp theo độ tuổi, giống và mức vận động.",
      "Theo dõi đồng bộ với vòng cổ thông minh để cảnh báo suy giảm linh hoạt."
    ],
    specs: [
      ["Hiệu quả Hấp thụ", "94%"],
      ["Điều chỉnh liều lượng dự đoán", "Có"],
      ["Phức hợp Chondroitin Hoạt tính", "800mg / liều"],
      ["Đồng bộ thiết bị đeo AI", "Có"]
    ],
    purchaseOptions: [
      {
        title: "Nạp lại tự động dự đoán",
        note: "AI theo dõi liều lượng thú cưng của bạn và tự động giao hàng khi sắp hết. Giao hàng mỗi ~30 ngày.",
        badge: "Tiết kiệm 20%",
        active: true
      },
      {
        title: "Mua một lần",
        note: "Giao hàng tiêu chuẩn không có quyền lợi đăng ký."
      }
    ],
    aiVerdict: {
      profile: "Đang phân tích hồ sơ: Max",
      avatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCLiYHfiRNU1nisOY4EGyQnYc-DYmIPKoBan7atTj1rgK1w_4x3X_v7f7zqZTO4VpNLMsrVmtO9p3jcG7_1cwCzNVWfx0gnql2q1Y30byjObhmCu4AmyQp3ftcPcDGO6esS9WNY7GMDL8rgI_V1cm03Idxa6zjqB_-wiiFAbA8kmwqMb5r40Oe57rI65LI3u_is8KAj5Mi-kKONcVaLhBZDisD7KYess24HN80CKSARq1iECZOVoKhDIzGwtdieznmRjmj1oI3rm0s",
      summary:
        "Dựa trên giống (Golden Retriever), tuổi (7 tuổi) và nhật ký hoạt động gần đây từ vòng cổ thông minh của Max, công thức này được khuyến nghị cao.",
      chips: [
        {
          label: "Phù hợp với Mức độ hoạt động",
          icon: "monitor_heart"
        },
        {
          label: "Nguy cơ giống: Chứng loạn sản",
          icon: "bone"
        },
        {
          label: "Hỗ trợ Quản lý cân nặng",
          icon: "balance"
        }
      ],
      chart: {
        title: "Dự đoán quỹ đạo di động",
        horizon: "12 tháng tới",
        series: [
          {
            label: "Có Công thức",
            color: "#00dbe9",
            points: [
              [0, 80],
              [28, 48],
              [56, 34],
              [100, 20]
            ]
          },
          {
            label: "Không có",
            color: "#ddc1b3",
            dashed: true,
            points: [
              [0, 80],
              [38, 72],
              [70, 63],
              [100, 50]
            ]
          }
        ]
      },
      comparison: {
        title: "Ma trận Công thức",
        intro:
          "Xem cách công thức cân bằng AI của chúng tôi so sánh với các lựa chọn thay thế trên thị trường dựa trên tỷ lệ hấp thụ biomarker.",
        columns: ["Chỉ số sinh học chính", "Sinh học PetVibe", "Bổ sung Tiêu chuẩn"],
        rows: [
          ["Hiệu quả Hấp thụ", { type: "highlight", value: "94%" }, "45-60%"],
          ["Điều chỉnh liều lượng dự đoán", { type: "check" }, { type: "cancel" }],
          ["Phức hợp Chondroitin Hoạt tính", "800mg / liều", "400mg / liều"],
          ["Đồng bộ thiết bị đeo AI", { type: "check" }, { type: "cancel" }]
        ]
      }
    }
  }
};

function buildHref(slug) {
  return `/shop/accessories/${slug}/`;
}

function ratingValueOf(rating) {
  return rating.split(" ")[0] || rating;
}

function soldLabelOf(rating) {
  const matches = rating.match(/\(([^)]+)\)/);
  return matches ? `Đã bán ${matches[1]}` : "Đang được quan tâm";
}

function ratingCountOf(rating) {
  const matches = rating.match(/\(([^)]+)\)/);
  return matches ? matches[1] : null;
}

function buildFallbackGallery(product) {
  return [{ type: "image", src: product.image, alt: product.title }];
}

function buildFallbackFeatures(product) {
  return [
    `Dành cho ${product.petType.toLowerCase()} cần hỗ trợ trong nhóm ${product.category}.`,
    `Thiết kế nội dung bám theo ngữ cảnh mua sắm do AI chọn lọc.`,
    `Ưu tiên cho người nuôi muốn ra quyết định nhanh hơn trên storefront.`
  ];
}

function buildFallbackSpecs(product) {
  return [
    ["Thương hiệu", product.brand],
    ["Danh mục", product.category],
    ["Dành cho", product.petType],
    ["Mức giá", product.price]
  ];
}

function buildFallbackComparison(specs) {
  return {
    title: "Ma trận Công thức",
    intro:
      "Xem cách công thức được cá nhân hóa cho thú cưng của bạn so sánh với lựa chọn bổ sung tiêu chuẩn.",
    columns: ["Chỉ số sinh học chính", "Sinh học PetVibe", "Bổ sung Tiêu chuẩn"],
    rows: specs.map(([label, value]) => [label, value, "Tiêu chuẩn"])
  };
}

export const SHOP_PRODUCTS = RAW_SHOP_PRODUCTS.map((product) => ({
  ...product,
  href: buildHref(product.slug)
}));

export function getShopProductBySlug(slug) {
  return SHOP_PRODUCTS.find((product) => product.slug === slug) || null;
}

export function getRelatedShopProducts(product, limit = 3) {
  return SHOP_PRODUCTS.filter((item) => item.id !== product.id).slice(0, limit);
}

export function getShopProductDetail(slug) {
  const product = getShopProductBySlug(slug);
  if (!product) return null;

  const override = SHOP_PRODUCT_OVERRIDES[slug] || {};
  const relatedProducts = getRelatedShopProducts(product).map((item) => ({
    title: item.title,
    price: item.price.replace(" ₫", "đ"),
    badge: item.badge,
    href: item.href,
    image: item.image
  }));

  return {
    metadata: {
      title: `${product.title} | PetVibe VN`,
      description: `Chi tiết sản phẩm ${product.title} từ ${product.brand} trên PetVibe VN.`
    },
    slug: product.slug,
    category: product.category,
    breadcrumb: override.title || product.title,
    badge: product.badge || `Top ${product.category}`,
    title: override.title || product.title,
    summary: override.summary || product.summary,
    rating: ratingValueOf(product.rating),
    ratingCount: ratingCountOf(product.rating),
    sold: override.sold || soldLabelOf(product.rating),
    price: override.displayPrice || product.price.replace(" ₫", "đ"),
    compareAt: override.displayCompareAt || null,
    primaryHref: override.primaryHref || "/shop/accessories/",
    secondaryHref: "/checkout/",
    gallery: override.gallery || buildFallbackGallery(product),
    features: override.features || buildFallbackFeatures(product),
    specs: override.specs || buildFallbackSpecs(product),
    purchaseOptions:
      override.purchaseOptions || [
        {
          title: "Nạp lại tự động dự đoán",
          note: "AI theo dõi tốc độ sử dụng và gợi ý chu kỳ giao lại phù hợp hơn.",
          badge: "Tiết kiệm 20%",
          active: true
        },
        {
          title: "Mua một lần",
          note: "Phù hợp nếu bạn muốn thử sản phẩm trước khi đăng ký định kỳ."
        }
      ],
    aiVerdict:
      override.aiVerdict || {
        profile: "Đang phân tích hồ sơ thú cưng hiện tại",
        avatar: null,
        summary: `Dựa trên nhóm nhu cầu ${product.category.toLowerCase()}, sản phẩm này được xếp ưu tiên cao cho ${product.petType.toLowerCase()}.`,
        chips: [
          {
            label: "Phù hợp với Mức độ hoạt động",
            icon: "monitor_heart"
          },
          {
            label: `Ưu tiên theo danh mục ${product.category}`,
            icon: "inventory_2"
          },
          {
            label: `Tương thích cho ${product.petType.toLowerCase()}`,
            icon: "pets"
          }
        ],
        chart: {
          title: "Dự đoán quỹ đạo di động",
          horizon: "12 tháng tới",
          series: [
            {
              label: "Có Công thức",
              color: "#00dbe9",
              points: [
                [0, 80],
                [30, 56],
                [65, 36],
                [100, 24]
              ]
            },
            {
              label: "Không có",
              color: "#ddc1b3",
              dashed: true,
              points: [
                [0, 80],
                [35, 72],
                [68, 61],
                [100, 52]
              ]
            }
          ]
        },
        comparison: buildFallbackComparison(override.specs || buildFallbackSpecs(product))
      },
    comparison: override.aiVerdict?.comparison || buildFallbackComparison(override.specs || buildFallbackSpecs(product)),
    relatedProducts
  };
}
