import Link from "next/link";
import { notFound } from "next/navigation";

import { getPublicArticleContent, loadDraftByUrl } from "@/lib/content";
import { fetchArticleContent } from "@/lib/article-extract";
import { fetchLiveNewsByKeyword } from "@/lib/live-news";
import { findEntryByPath, getUrlMap } from "@/lib/urlmap";

export const revalidate = 86400;

const SILO_LABELS = {
  "dinh-duong": "Dinh dưỡng",
  "huan-luyen": "Huấn luyện",
  "phu-kien": "Phụ kiện",
  "suc-khoe": "Sức khỏe"
};

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBR1_c8lvDt8npWGyEelnerUIn75gRRWvpaPiuyLBUcsCwiwAM2hSznhjwmCod-QIixlzhIPxunuixCZPaLpki4ctxrS0BVMUISShdYShNYMX3f54ugQL4b8X-LEZ5vHLRO7rnOEdhFW_CvP9PTy4pFF3N-tYi9Powvh67YIBcld94xarvJjuBHsdKMssFJ0ultkmBDBoN2BorKD1nfSo0T_z4Y7oYKYCrDcMDimXrhmP1Dr2n9USuoEqi-4muU4MlgUs_bXM-djmI";

const RELATED_IMAGES = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCBEj3MUW-KWW2puZHMfG8REW_WeFXNhBaof0nula7NrAzfIAol1cL7cHvnc9uCKwjPZLQ1OteDUaTQRidaXdA1sEAqii9ZOdPyKt5Rws1bxhjZ98qM5DibUxoDamMlpFUG3pYqvfEM_Alk8go1VhEjTT4QPDbq_v_5zNHszHa40tzl8MwfXwoZCXcejsgl8lL7FT4GSHfLZ-QIR2GllhZRADHZky9eXoFaWLtLUZ7aY7KElxhpDGHVZAYERWDpMJhXd3mG-5bE9o0",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCNLY92xUCC0nPZbLYScgKj0iyj9BqxPvao8FCdCXKhWd_AWTmXONFvrkNcripxEpZEj92N5TVcF7JXrqQCV0kUpwNaOvw-cOtMgm1AbZ4RthHtGyc3pXRsyADs_XuTl2hkWkOsUkCFM-oWF2DLFXBYN1YD_3OycNgvWeON1gi5UDaZ-ugLZIYM9A3QQiAaylg3aBVJc9DrvnP3bi7Yc4y8bF0uOEPlw0jzLI-0yX3tKaoLPqUng1xynr9BPZdETX2N4m9Ww4UVbCc"
];

const PRODUCT_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCZMXrCD1SvWT4oP4kB7J3vuiPphCb5yelj2inKGK3qouaqZda1-rukPaXDT-j992CtQbqrWZjYbpDOTka4UsDQodt09cuR0bryQP2DFUKo831ff6cxFxl3czNdHYH9T1nPREdXnEniuVEAsNnmgYxcnbHgFHqmd1G-k_mzAP4rUut69y7zM-QZZnN6-zHay0lorp2CFOLFuFJaOl_iuL5rgf8RYDlnYTuLquYl1MCu02zNcPx5p7xH2QyoPQup8FruRQ86t37lHl0";

const PHU_KIEN_IMAGES = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDovbnBou9jsMKidL8c4U7vTqO5x5HCCoT-xddcaMFo4BP_icbJ5Bbq01tj6BBaSEvyzD89d-80ndcplQDsRPzLZikHSn_6rABWNDcAB9udw7Wqp4UqJWdykuYfkbZAGTvGvJTlSDBiZXPAkx5-LAi2og6p1vayH6y6FKijRF5gA9w_4w1ySUy4uI4C59d22Tmm5OpEVoL9N1fTfR1h3-oYkxQadDUdYSygVSFa5FId5kVh0OdQ8d2wL6-UX94ilgUgOSZTe6No-Cg",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA8YvwB9zo0aBKT3OPmOMaGkFIoN0ib4iKHGtcKmN36Jum0p3FlbUkOvJ_EilNu1L2VCQKAu7yzuFr85LYELnreSKoM0K_1jou03i3kuxfQmnXesCA40SSXdcjFsaaioLwJRrD6K9mMjom6GS9hHVIG72ELGTd_MEDP8sG0yJHJt7A3cLxedmIZcH6o3kb6YiCmvp8L0VWjrg0qVqX3SaPV4VZU1CP3kENzdDbUuwtoHdeuM2mQRCGQQVf2vzsCXRj0joZ_LWKbL14",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuALweOdmF7obybbNkPDDjxmNl5HguThK0DWA50jwh1tjdYz9f2V_c_QHJR9iDiIf2dqN5Xbexukhck4ucdS-veOthnSXZml2S-eMW4IQia_OlyTYGBOjCZycL3e9mi8-nwJsrN2mG8bBGMoUTE6RCkEGw2oswaWErcouiQhxFwYmJSZuY-AFRfhAdjbWQagkwPNBo_xzKkR8QCMBfpRsAxHm3pxRHP3x527Os0SmqnhHxB0rwOx8a0hOHkhOqRyz4Gkqp6xfRw_gFQ",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAYjDaiTF5UME9xayhEpLGx7iugZxH-oTdm8nqDRtMMq1GPyuhHmTiRLvlHFhVXdNQFm1dyPgY6TWuBuOFGwe7-0MjDcmHqLHw3MwnE4mzWp1xJqDODW09Un6IS1NjPzBCRir9yv8EvHg35f1Niubx_HBZEAYEoIxuIBJpw6JWKSVaOY2LNWcddgxX_EnwUwErCeEbO1hu2DsHge2OIX9HnQMJ0-LGmdFOiga8SQTf6ZRB8hFkS81FT8J8PEL8rKjcaTFXWP_T1cOc"
];

const PHU_KIEN_BLOCKS = [
  {
    title: "Bối cảnh hôm nay",
    lines: [
      "Nhu cầu phụ kiện thú cưng hôm nay nghiêng mạnh về nhóm giảm mùi, tiết kiệm thời gian dọn dẹp và dùng được trong căn hộ nhỏ.",
      "Nếu nuôi chó mèo trong không gian kín, ưu tiên sản phẩm ít bụi, vật liệu dễ rửa và không để lại mùi lưu quá lâu."
    ]
  },
  {
    title: "Gợi ý chọn nhanh theo mục tiêu",
    lines: [
      "Muốn giảm mùi: chọn dòng có than hoạt tính hoặc hạt khoáng hút ẩm tốt, tránh loại có hương quá gắt.",
      "Muốn tiết kiệm chi phí: chọn size vừa, theo dõi mức tiêu hao 7 ngày rồi mới nâng size hoặc đổi loại."
    ]
  },
  {
    title: "Checklist trước khi mua",
    lines: [
      "Đo diện tích khu đặt phụ kiện trước khi đặt hàng để tránh mua sai kích cỡ.",
      "Kiểm tra chính sách đổi trả và review hình ảnh thực tế thay vì chỉ dựa vào mô tả ngắn."
    ]
  },
  {
    title: "Sai lầm phổ biến",
    lines: [
      "Đổi quá nhiều loại trong 1 tuần khiến chó mèo khó thích nghi và bạn không đo được hiệu quả thật.",
      "Chọn theo giá rẻ nhất nhưng bỏ qua độ bền thường làm tổng chi phí tháng cao hơn."
    ]
  }
];

const PHU_KIEN_PRODUCTS = [
  "Khay vệ sinh chống bám mùi",
  "Thảm lót chống tràn",
  "Cát ít bụi hương nhẹ",
  "Túi xử lý chất thải phân hủy sinh học",
  "Balo vận chuyển thoáng khí",
  "Bát ăn chống đổ chống trượt",
  "Lược chải lông gỡ rối",
  "Bình nước tự động cho thú cưng"
];

const SHOP_PRODUCTS = [
  {
    title: "Máy Lọc Nước Tự Động Thông Minh Petkit",
    price: "850.000 ₫",
    badge: "Bán chạy",
    href: "/shop/accessories/may-loc-nuoc-tu-dong/",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDovbnBou9jsMKidL8c4U7vTqO5x5HCCoT-xddcaMFo4BP_icbJ5Bbq01tj6BBaSEvyzD89d-80ndcplQDsRPzLZikHSn_6rABWNDcAB9udw7Wqp4UqJWdykuYfkbZAGTvGvJTlSDBiZXPAkx5-LAi2og6p1vayH6y6FKijRF5gA9w_4w1ySUy4uI4C59d22Tmm5OpEVoL9N1fTfR1h3-oYkxQadDUdYSygVSFa5FId5kVh0OdQ8d2wL6-UX94ilgUgOSZTe6No-Cg"
  },
  {
    title: "Bát Ăn Đôi Chống Gù Lưng Kèm Đế Gỗ",
    price: "180.000 ₫",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBbaFeE07P5G2VK-0_S1Ogze0_tVT_BmIbgFHka11VWVOp9cw0eC4PUfDixnyN302Ux4nGu2_QRPJKWkAc02schRsjnPzA10U7L1lRxSH7vKCDC4izZaxhZ7A7_KfMJ7ILsrDFUka60xIn8JTANtIQyjB3tGpz01kSAyybYJxUw3P9lGkOYF-EnnqbgHC-1y5QnlCp7nuyFcmnMoFIrZ8Yz5S9dYkRDa-Eat5_dngh43odeVWqTw2IJFO58wq1IA_UtxVv1zD3EmaY"
  },
  {
    title: "Lược Chải Lông Gỡ Rối Chuyên Dụng",
    price: "120.000 ₫",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAYjDaiTF5UME9xayhEpLGx7iugZxH-oTdm8nqDRtMMq1GPyuhHmTiRLvlHFhVXdNQFm1dyPgY6TWuBuOFGwe7-0MjDcmHqLHw3MwnE4mzWp1xJqDODW09Un6IS1NjPzBCRir9yv8EvHg35f1Niubx_HBZEAYEoIxuIBJpw6JWKSVaOY2LNWcddgxX_EnwUwErCeEbO1hu2DsHge2OIX9HnQMJ0-LGmdFOiga8SQTf6ZRB8hFkS81FT8J8PEL8rKjcaTFXWP_T1cOc"
  },
  {
    title: "Balo Phi Hành Gia Trong Suốt Du Lịch",
    price: "350.000 ₫",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBYVSJR5ZXk81z72x7JVcsIXYV3VqmNQtHD2zMDDBocgg3DiC6x0k3HkXAvI44gHA9jL-_dvcybGg3he3eKT3UIT9SxlWdcyLnU0n2IhA1GfmGd9RZXoJ-0TV6rrx0wSFQ6hCvMg2gOaBH2poyZbEqsMIj19ewRdvp16J8iDfQkcLL9V3zPJiERBUaCjlgbonc1ZqyhC04SmxvZLv2WpYAhAGfkClV9mEg1Rs6nqVLnrxH4hT3AsD5EDKAtIJbzN0a1d9aDjB2TEWI"
  },
  {
    title: "Cần Câu Mèo Gắn Lông Vũ Hấp Dẫn",
    price: "45.000 ₫",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDN9iafyQd9_AUzKU3GGc4sRct1JWQPOwz-gaqw5yU2oiTnIyfzcboR3TQ_7KTHGT77YTtwkEm3oMdtxp2J7hdxpqO2eZlrVX8seAapRKtROTdtwFTblUJOtGMK0wqFbJv6X5Vur6PkWYzgVHsY9cWs4_Et8GvY1R-PqKCdJap0-E9qjxjwU5TH6iU-gkkMQYh0l7JCz3vF80pjtCXKZ5s58OOW6gUT3XO8MIxcVLshOkNWgLcKJ2PlmcXHkEUwnP2mtdlJVrRBukQ"
  },
  {
    title: "Dây Dắt Chó Tự Động Rút Gọn Siêu Bền",
    price: "220.000 ₫",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuALweOdmF7obybbNkPDDjxmNl5HguThK0DWA50jwh1tjdYz9f2V_c_QHJR9iDiIf2dqN5Xbexukhck4ucdS-veOthnSXZml2S-eMW4IQia_OlyTYGBOjCZycL3e9mi8-nwJsrN2mG8bBGMoUTE6RCkEGw2oswaWErcouiQhxFwYmJSZuY-AFRfhAdjbWQagkwPNBo_xzKkR8QCMBfpRsAxHm3pxRHP3x527Os0SmqnhHxB0rwOx8a0hOHkhOqRyz4Gkqp6xfRw_gFQ"
  },
  {
    title: "Nệm Ngủ Tròn Ấm Áp Cho Thú Cưng",
    price: "280.000 ₫",
    compareAt: "330.000 ₫",
    badge: "-15%",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCWZzJaH1XztIwUrI4SqwSIu9f6lBbw8TvplZQisZMWzVAA7g-NVKLK_gbOhNLdK15Knh3CknEdN_LENUZst4ShZwDo5msIpbXiDu8vaqF1GdRT9vpjNRBqZuGAx5b2vSUsaE8gKQrK-M3lsVyXnNdDiAHsVfFfYUG86irWNHNFHrxCUqag8xYMCyp1UJ8QMYXSEbNnFrLwFAA-C3g4pSzcKqngw9BgAq1jSh6j7lSNVICnMvh9-y_p0Cs17WcEVYcO3VSusPujXD4"
  },
  {
    title: "Nhà Vệ Sinh Kín Khử Mùi Cho Mèo",
    price: "450.000 ₫",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA8YvwB9zo0aBKT3OPmOMaGkFIoN0ib4iKHGtcKmN36Jum0p3FlbUkOvJ_EilNu1L2VCQKAu7yzuFr85LYELnreSKoM0K_1jou03i3kuxfQmnXesCA40SSXdcjFsaaioLwJRrD6K9mMjom6GS9hHVIG72ELGTd_MEDP8sG0yJHJt7A3cLxedmIZcH6o3kb6YiCmvp8L0VWjrg0qVqX3SaPV4VZU1CP3kENzdDbUuwtoHdeuM2mQRCGQQVf2vzsCXRj0joZ_LWKbL14"
  }
];

function dateKeyInVN() {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Ho_Chi_Minh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());
}

function hashString(text) {
  let h = 0;
  for (let i = 0; i < text.length; i += 1) {
    h = (h * 31 + text.charCodeAt(i)) >>> 0;
  }
  return h;
}

function rotateArray(values, offset) {
  const out = [];
  for (let i = 0; i < values.length; i += 1) {
    out.push(values[(i + offset) % values.length]);
  }
  return out;
}

function capitalize(text) {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function buildLead(row, lead) {
  if (lead.length) return lead[0];
  const label = SILO_LABELS[row.silo] || capitalize(row.silo);
  return `Nếu bạn đang tìm ${row.keyword} và muốn chọn nhanh, an toàn, dễ áp dụng tại nhà, đây là phần hướng dẫn ngắn gọn theo góc nhìn ${label.toLowerCase()} dành cho người nuôi thú cưng tại Việt Nam.`;
}

function buildFaq(sections) {
  const faqSection = sections.find((section) =>
    section.title.toLowerCase().includes("faq")
  );
  if (!faqSection) return [];

  return faqSection.blocks
    .filter((block) => block.type === "h3" || block.type === "p")
    .reduce((items, block) => {
      if (block.type === "h3") {
        items.push({ question: block.text, answer: "" });
        return items;
      }
      if (!items.length) return items;
      items[items.length - 1].answer = block.text;
      return items;
    }, []);
}

function buildRelated(row, urlPath) {
  return getUrlMap()
    .filter((item) => item.silo === row.silo && item.url !== urlPath)
    .slice(0, 2)
    .map((item, index) => ({
      href: item.url,
      title: item.keyword,
      label: SILO_LABELS[item.silo] || capitalize(item.silo),
      image: RELATED_IMAGES[index % RELATED_IMAGES.length]
    }));
}

function formatDate(dateString) {
  if (!dateString) return "";
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("vi-VN");
}

function getDomain(urlString) {
  try {
    return new URL(urlString).hostname;
  } catch {
    return "";
  }
}

function getFavicon(urlString) {
  const domain = getDomain(urlString);
  if (!domain) return "";
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
}

function getProductDetailHref(keyword) {
  if (keyword?.toLowerCase().includes("binh nuoc tu dong")) {
    return "/shop/accessories/may-loc-nuoc-tu-dong/";
  }
  return "/shop/accessories/";
}

export function generateStaticParams() {
  return getUrlMap()
    .map((row) => row.url.split("/").filter(Boolean))
    .filter((parts) => parts.length >= 2)
    .map((parts) => ({ silo: parts[0], slug: parts[1] }));
}

export async function generateMetadata({ params }) {
  const { silo, slug } = await params;
  const urlPath = `/${silo}/${slug}/`;
  const row = findEntryByPath(urlPath);
  if (!row) return {};

  return {
    title: `${capitalize(row.keyword)} | PetVibe VN`,
    description: `Hướng dẫn chọn và áp dụng ${row.keyword} theo phong cách PetVibe VN dành cho người nuôi thú cưng tại Việt Nam.`
  };
}

export default async function KeywordPage({ params }) {
  const { silo, slug } = await params;
  const urlPath = `/${silo}/${slug}/`;
  const row = findEntryByPath(urlPath);
  if (!row) notFound();

  if (row.silo === "phu-kien") {
    const dayKey = dateKeyInVN();

    return (
      <main className="petvibe-page petvibe-category-page">
        <div className="petvibe-wrap">
          <section className="petvibe-catalog-shell">
            <aside className="petvibe-filters">
              <h2>Bộ lọc</h2>
              <div className="petvibe-filter-group">
                <h3>Loại thú</h3>
                <label><input type="checkbox" /> Chó</label>
                <label><input type="checkbox" /> Mèo</label>
              </div>
              <div className="petvibe-filter-group">
                <h3>Giá</h3>
                <label><input type="radio" name="price" /> Dưới 100k</label>
                <label><input type="radio" name="price" /> 100k - 300k</label>
                <label><input type="radio" name="price" /> Trên 300k</label>
              </div>
              <div className="petvibe-filter-group">
                <h3>Thương hiệu</h3>
                <label><input type="checkbox" /> Petkit</label>
                <label><input type="checkbox" /> Xiaomi</label>
                <label><input type="checkbox" /> Furminator</label>
              </div>
            </aside>

            <section className="petvibe-catalog">
              <div className="petvibe-catalog-head">
                <div>
                  <span className="petvibe-overline">Shop</span>
                  <h1>Phụ kiện thú cưng</h1>
                </div>
                <span>Cập nhật {formatDate(dayKey)} • Hiển thị {SHOP_PRODUCTS.length} sản phẩm</span>
              </div>

              <div className="petvibe-product-grid">
                {SHOP_PRODUCTS.map((product) => (
                  <article key={product.title} className="petvibe-shop-card">
                    <div className="petvibe-shop-image">
                      <img alt={product.title} src={product.image} />
                      {product.badge ? (
                        <span
                          className={`petvibe-shop-badge${product.compareAt ? " is-sale" : ""}`}
                        >
                          {product.badge}
                        </span>
                      ) : null}
                    </div>
                    <div className="petvibe-shop-copy">
                      <h3>{product.title}</h3>
                      <p>
                        {product.price}
                        {product.compareAt ? (
                          <span className="petvibe-compare-price">{product.compareAt}</span>
                        ) : null}
                      </p>
                      <Link
                        href={product.href || "/shop/accessories/"}
                        className="petvibe-shop-button"
                      >
                        Xem chi tiết
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              <div className="petvibe-pagination">
                <button type="button">‹</button>
                <button type="button" className="active">1</button>
                <button type="button">2</button>
                <button type="button">3</button>
                <button type="button">›</button>
              </div>
            </section>
          </section>
        </div>
      </main>
    );
  }

  const draft = loadDraftByUrl(urlPath);
  const publicContent = draft
    ? getPublicArticleContent(draft.body)
    : { lead: [], sections: [], internalSections: {} };
  const siloLabel = SILO_LABELS[row.silo] || capitalize(row.silo);
  const lead = buildLead(row, publicContent.lead);
  const related = buildRelated(row, urlPath);
  const liveNews = await fetchLiveNewsByKeyword(row.keyword, 4);
  const primaryNews = liveNews[0] || null;
  const ingestedArticle = await fetchArticleContent(primaryNews?.link);
  const faqItems = buildFaq(publicContent.sections);
  const articleSections = publicContent.sections.filter(
    (section) => !section.title.toLowerCase().includes("faq")
  );

  const heroImage = ingestedArticle?.image || primaryNews?.image || HERO_IMAGE;
  const leadText = primaryNews?.snippet || lead;
  const liveParagraphs = ingestedArticle?.paragraphs || [];
  const sourceName = primaryNews?.source || "Nguồn tổng hợp";
  const sourceDate = formatDate(primaryNews?.pubDate);
  const sourceLink = primaryNews?.link || "";
  const sourceAvatar = getFavicon(sourceLink);
  const productDetailHref = getProductDetailHref(row.keyword);

  return (
    <main className="petvibe-page">
      <div className="petvibe-wrap">
        <nav aria-label="Breadcrumb" className="petvibe-breadcrumb">
          <ol>
            <li>
              <Link href="/">Trang chủ</Link>
            </li>
            <li>
              <span>›</span>
              <Link href={`/${row.silo}/`}>Kiến thức</Link>
            </li>
            <li aria-current="page">
              <span>›</span>
              <span className="current">{siloLabel}</span>
            </li>
          </ol>
        </nav>

        <div className="petvibe-shell">
          <article className="petvibe-article">
            <header className="petvibe-header">
              <div className="petvibe-meta-row">
                <span className="petvibe-pill">{siloLabel}</span>
                <span className="petvibe-date">
                  {sourceDate ? `Ngày đăng: ${sourceDate}` : "Đang cập nhật theo nguồn tin"}
                </span>
              </div>

              <h1>{capitalize(row.keyword)}</h1>

              <div className="petvibe-author">
                {sourceAvatar ? <img alt={sourceName} src={sourceAvatar} /> : null}
                <div>
                  <p>{sourceName}</p>
                  <span>{getDomain(sourceLink) || "Nguồn báo chí công khai"}</span>
                </div>
              </div>

              <div className="petvibe-hero-image">
                <img alt={row.keyword} src={heroImage} />
              </div>
            </header>

            <div className="petvibe-prose">
              <p className="petvibe-lead">{leadText}</p>

              {articleSections.length ? (
                articleSections.map((section) => (
                  <section key={section.title} className="petvibe-copy-section">
                    <h2>{section.title}</h2>
                    {section.blocks.map((block, index) => {
                      if (block.type === "h3") {
                        return <h3 key={`${section.title}-${index}`}>{block.text}</h3>;
                      }
                      if (block.type === "ul") {
                        return (
                          <ul key={`${section.title}-${index}`}>
                            {block.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        );
                      }
                      return <p key={`${section.title}-${index}`}>{block.text}</p>;
                    })}
                  </section>
                ))
              ) : (
                <>
                  <section className="petvibe-copy-section">
                    <h2>Cách chọn phù hợp</h2>
                    <p>
                      Ưu tiên sản phẩm giải quyết đúng vấn đề chính trước: mùi,
                      bụi, độ an toàn, khả năng vệ sinh nhanh, và mức chi tiêu
                      hàng tháng. Người mới nuôi thường chọn theo quảng cáo,
                      nhưng nên bắt đầu từ thói quen thực tế của thú cưng.
                    </p>
                    <ul>
                      <li>Chọn loại dễ duy trì hằng ngày.</li>
                      <li>Tránh mùi quá gắt nếu nhà có không gian kín.</li>
                      <li>Ưu tiên sản phẩm dễ mua lại trên Shopee hoặc TikTok Shop.</li>
                    </ul>
                  </section>
                  <section className="petvibe-copy-section">
                    <h2>Mẹo dùng hiệu quả hơn</h2>
                    <p>
                      Hãy thử 1 thay đổi mỗi lần để quan sát phản ứng của chó mèo,
                      từ đó biết được đâu là lựa chọn thật sự phù hợp thay vì đổi
                      liên tục theo cảm tính.
                    </p>
                  </section>
                </>
              )}

              {liveParagraphs.length ? (
                <section className="petvibe-copy-section">
                  <h2>Nội dung thực tế từ nguồn tin</h2>
                  {liveParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {primaryNews?.link ? (
                    <p>
                      Nguồn gốc bài:{" "}
                      <a href={primaryNews.link} target="_blank" rel="noreferrer">
                        {ingestedArticle?.title || primaryNews.title || "Xem bài gốc"}
                      </a>
                    </p>
                  ) : null}
                </section>
              ) : null}
            </div>

            <div className="petvibe-share">
              <span>Chia sẻ bài viết này</span>
              <div>
                <button type="button" aria-label="Share">
                  <span className="material-symbols-outlined">share</span>
                </button>
                <button type="button" aria-label="Copy link">
                  <span className="material-symbols-outlined">link</span>
                </button>
              </div>
            </div>

          </article>

          <aside className="petvibe-sidebar">
            <section className="petvibe-side-card">
              <h3>Bài viết liên quan</h3>
              <div className="petvibe-related-list">
                {(liveNews.length ? liveNews : related).map((item, idx) => {
                  const href = item.href || item.link;
                  const image = item.image || RELATED_IMAGES[idx % RELATED_IMAGES.length];
                  const title = capitalize(item.title || "");
                  const meta = item.source || item.label || "";
                  const isExternal = href?.startsWith("http");
                  if (!href) return null;
                  if (isExternal) {
                    return (
                      <a
                        key={href}
                        className="petvibe-related-item"
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <div className="petvibe-related-image">
                          <img alt={title} src={image} />
                        </div>
                        <div>
                          <h4>{title}</h4>
                          <span>
                            {meta}
                            {item.pubDate ? ` • ${formatDate(item.pubDate)}` : ""}
                          </span>
                        </div>
                      </a>
                    );
                  }
                  return (
                    <Link key={href} className="petvibe-related-item" href={href}>
                      <div className="petvibe-related-image">
                        <img alt={title} src={image} />
                      </div>
                      <div>
                        <h4>{title}</h4>
                        <span>{meta}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>

            <section className="petvibe-side-card petvibe-product-card">
              <h3>Sản phẩm nổi bật</h3>
              <div className="petvibe-product-box">
                <span className="petvibe-badge">Bán chạy</span>
                <div className="petvibe-product-image">
                  <img alt="Sản phẩm nổi bật" src={PRODUCT_IMAGE} />
                </div>
                <h4>{capitalize(row.keyword)}</h4>
                <p className="petvibe-price">Từ 149.000đ</p>
                <Link className="petvibe-cta" href={productDetailHref}>
                  Xem sản phẩm
                </Link>
              </div>
            </section>

            {faqItems.length > 0 ? (
              <section className="petvibe-side-card">
                <h3>Câu hỏi thường gặp</h3>
                <div className="petvibe-faq-list">
                  {faqItems.map((item) => (
                    <div key={item.question} className="petvibe-faq-item">
                      <strong>{item.question}</strong>
                      <p>{item.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}
          </aside>
        </div>
      </div>

    </main>
  );
}
