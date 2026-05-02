import Link from "next/link";
import DoctorPawsAssistant from "@/components/doctor-paws-assistant";
import {
  ArrowRight,
  Bot,
  Brain,
  BookOpenText,
  ChevronRight,
  HeartPulse,
  Home,
  PawPrint,
  Search,
  Send,
  ShoppingBag,
  Sparkles,
  Syringe
} from "lucide-react";

export const metadata = {
  title: "PetVibe VN | Chăm sóc thú cưng cùng AI",
  description: "Trang chủ PetVibe VN với tư vấn AI, dịch vụ thông minh và sản phẩm khuyên dùng cho thú cưng tại Việt Nam."
};

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDBHyDNz2YYUCn8AkAU62_fhx-Bbyr9GN9jpc0v9ZM84eqAdtQGWwPu7GkLQ3V1S-Z0HNee96BduXbes2O5uMFE5O4VbAkNHbHnlIw3XvKxpaQbF1P2x3P6hEbspq1Ugd2gXGX3orHC9UI01NBp-9aWGFwvlV1MhRhMkhPkzrq77wDnRpEXDRbPV9rkL6GJ_2SEoHLXVupX-voBc-_9WNPrrymj7Lh11pdEiKsBJuIaUZjGYCWvgSoGId7geY0JbFiqIOHgdp2ePws";

const CONSULT_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDnihOUy4vkU9rwuXIvYVGRjUdjNyWZ7ASD1R-ah2Bnaux5RNVKQTDFfJFKEd1OHf-YjZvoEef9ayWWCsm7nBfk19DDCoH4w3MzOttYQHIP_Kdzjx7PwU3Cfy4x1iYDiEIRikyZ2fWlXHvYdkgFePdNhOAd_qtTPOG-RwQWH1pmNwWYS6DWEnZTTzkkE8Jdi1y8kxNfMBDsFGTbJ4FhftqsxBttSH9QRDcUXhbOJo1e-99iI4rKXiFU0WWF2LRUXaBAf1M_06A-Wdk";

const OWNER_AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBCZ9O4d5ZBu5g9mdlNlKw8YIXgUbG-1WO3TECO5yjq4AfLpeVvSranY_GZZMxw_BPuQvarntx1z8YG247R9gf5lW3CK2EqqgiqiniOkAP9rUxyyIpnZ0mkTWBOAcRIcK7EHV_I1_4CMAaXnBttN8eoGIZMkTvpmp6uKzeOi-fgYy8xBdDkMn-DcshYapy88hoz96qq7wXIHkPocwMldcNt8gNo3fSNVtpXDtAqnLz1s4RwzDeDB1-UfVD9rGKvVhVHqDX8oDrJEJ8";

const DIAGNOSTICS = [
  {
    title: "Chẩn đoán Sức khỏe",
    description: "Kiểm tra triệu chứng nhanh chóng, cảnh báo sớm các rủi ro bệnh lý thường gặp ở khí hậu nhiệt đới.",
    cta: "Bắt đầu kiểm tra",
    href: "/services/",
    icon: HeartPulse
  },
  {
    title: "Thực đơn Thiết kế",
    description: "Tạo lịch ăn uống chuẩn khoa học dựa trên cân nặng, độ tuổi và mức độ hoạt động của từng bé.",
    cta: "Lên thực đơn",
    href: "/advice/",
    icon: Sparkles
  },
  {
    title: "Nhận diện Giống AI",
    description: "Phân tích hình ảnh để xác định đặc điểm lai tạo, từ đó gợi ý cách chăm sóc lông và da phù hợp.",
    cta: "Tải ảnh lên",
    href: "/pet-profiles/",
    icon: Brain
  }
];

const PRODUCTS = [
  {
    title: "Hạt Dinh Dưỡng Cao Cấp",
    price: "350.000₫",
    badge: "AI Đề xuất",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDeNEl9sJvmwqfSVExwQ_ClrcP7qdWSs_ZlUr7Kop5Wt5mMkImotUb1GLoPaPe75XpdQunndcpivV3b_ZdPm7mfFKmT0XL-77Fsny1jTyhkuHOZzMqrs3y4zkGk6TmcUI5PN88QlrNpeeXwW_8JBmQUM7V6A2nNdYnbRLZKrqT5oClERUIzLOEIx6hfM1aanwNWw5PFSDEX9rKdcykgs7NAvIregMnSUw4ACapivuUdeegNWdIPGkSVmdGpQxGPPoZqWaVH0TNr4Ts",
    subtitle: "Hỗ trợ tiêu hóa, mượt lông"
  },
  {
    title: "Sữa Tắm Thảo Dược",
    price: "185.000₫",
    badge: "AI Đề xuất",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDx2KatHVq-yYeiEfE0ujiPdXHJzRb1A136J2Nj8atCbifsUdhWNFMuLdYu6-UqQ4AclrKMW6gmymad_b1q_9PZbx2VDHPszCK0QocDrvomUJ4OKDrQaMRdHkeK5RCpgxSV5AUbcO3-Hie7kVo_rdiReZLbaDeeccdnqlfcouUBJ1hOvDaqtHEaModpxjY2RuAbNSpYkw-aH3Qz49Q3_8IvOHik75ErDQhRRJmZYOXlayfSAWjM72FMZfhTn42c4W9-t5_YKksPE-A",
    subtitle: "Ngừa rận, thơm lâu 7 ngày"
  },
  {
    title: "Pate Cá Ngừ Thạch",
    price: "25.000₫",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD9yiiKBsiVm8TVKVne2u5m7AdW91ZlaU4xrOcsBUMCigOLe_E75D330rjkfs-IFqcYS7aYYzQjJ2fREo41sPoBX5h8fEtrrVG36T0TlEwHFkgD3xdt1KA3NqgyOOVk8HR3oNGbzoUGVBo0bLYH0N8xQBrOOUcL8ppz9NK3dOzc2uKiuMTmKS0zW_2gI-X5-CeQMAPIuOX_3lqxk5U-aU2-3GnkAHlZCG64nQ3PCebm-blGOzo-LBeGCP5gWbhwJAUaKI3FrQJnOso",
    subtitle: "Bổ sung Taurine cho mắt"
  },
  {
    title: "Cần Câu Mèo Gắn Chuông",
    price: "79.000₫",
    badge: "Bán Chạy",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDNXf7HUqFsxV_0OkfK0lmopFOYSCEkgV1DNDZAmJw7eandKjJv1fxJplXTSM4_JHF-A3eoUZMzG2eGAW24Rz4YSilJSCvvv4dd-o2wLmxGqNYyvznIiDPX8ioopM7dP_f6b44HNTf4iJLgnO5piLfJ3xEF9bmg2cJzUM71qqR7QCgLAiTN6taDSCGrJJmG607QWKXpRhgdbOOyBFmw3NWugOOj1LtL9s14ttFJ9E-RTksraoDWpUhUmijZdCap0DgYizyhju6623w",
    subtitle: "Giúp bé xả stress hiệu quả",
    badgeTone: "hot"
  }
];

const MOBILE_NAV = [
  { label: "Trang chủ", href: "/", icon: Home, active: true },
  { label: "Shop", href: "/shop/", icon: ShoppingBag },
  // { label: "Dịch vụ", href: "/services/", icon: Syringe },
  { label: "Hồ sơ", href: "/pet-profiles/", icon: PawPrint },
  { label: "Tư vấn", href: "/advice/", icon: BookOpenText }
];

export default function HomePage() {
  return (
    <>
      <main className="wrap pvaihome-page">
        <section className="pvaihome-hero">
          <div className="pvaihome-hero-media">
            <img src={HERO_IMAGE} alt="Cô gái Việt Nam ôm chú chó cưng" />
            <div className="pvaihome-hero-scrim" />
          </div>
          <div className="pvaihome-hero-copy">
            <div className="pvaihome-pill">
              <Sparkles size={16} />
              <span>Đồng hành cùng thú cưng Việt</span>
            </div>
            <h1>
              Yêu thương thú cưng bằng <span>Khoa học AI</span>.
            </h1>
            <p>
              Hỏi đáp trực tiếp cùng Trợ lý Bác sĩ Paws, chuyên gia AI am hiểu sâu sắc về thói quen và dinh dưỡng cho thú cưng tại Việt Nam.
            </p>

            <DoctorPawsAssistant />

            <div className="pvaihome-trustline">
              <div className="pvaihome-trust-avatars">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVupSzNgGycXZwWajKsllsEZXypEBS_bStC4Kuzvos4JWbrqmygLw2eHTvU8KEA6oUc7x0Ta9StwHmPETTLWkriM19yCpzqk2T3amuC6RlbhH5j8ywXXRsjsuW4VTcNMAaMy4LBtoZT3HCiTWTSCc1vhIGU6h8nEkyTVqSQ5ArAgu7P_8IIleugoQhy2eVHAoW3aAR9ll2gA0Bx-OrxUb216IsV3UWbFvAIJ-Qo4UXW07JYZq6lRfFLpX9m0tIOPGmslYvHLEGwPE" alt="Khách hàng PetVibe 1" />
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiplDKbO-9G0Gn1AG58XOeRzNlkpbNNth_7KEzDGBU09e_4PxGAQ2lvbzamyAeqnh4CEcN9bdjCq3cuAaAYJKkiruHGG1tJtaVshMMJQEm6nTXjiahfd0TkyKaRgiChOz5yYkPaYd5HtfpBVtvPeb9c1V66gGB5oukUeb1fbtXjne3GxNgna-qnTLcH_9KBfAPuM_ZC3R2Z-rhWgbqqq3KjumuaPk31tXDUm6eg7h0_2Zwpn8cGRMMYh-YIY6GYrU5USPUl_F25yQ" alt="Khách hàng PetVibe 2" />
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAjnyvoaJ7YcEjweWkdS4Scc10bRhbEBuiJV8z79obVdp1TDp2fNAyMrDvUCwsUE73xbcRZ7YsIeiHK7YbVs_dwwsv51dxMalNCPSdrVzEaqfB5cFxygDtefHHbpRsFBlW91m1k49Hl-xwm8qj1qpOFB2BVuYn3QhMnEJ14cjJCYYfCYzx_HYiKRsca7sonP5jmusQebhVeYN3yWCwRdjt2M9nilFbcgzhN2Wk0ewbTDST0FYgQpQUOwiKxFq6gR7urBQqMKjjrlM" alt="Khách hàng PetVibe 3" />
              </div>
              <span>Hơn 10,000+ Sen tin dùng</span>
            </div>
          </div>
        </section>

        <section className="pvaihome-section">
          <div className="pvaihome-section-head">
            <h2>Dịch vụ Thông minh</h2>
          </div>
          <div className="pvaihome-diagnostic-grid">
            {DIAGNOSTICS.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.title} href={item.href} className="pvaihome-diagnostic-card">
                  <div className="pvaihome-diagnostic-icon">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <div className="pvaihome-inline-cta">
                    <span>{item.cta}</span>
                    <ArrowRight size={15} />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="pvaihome-consult">
          <div className="pvaihome-consult-visual">
            <img src={CONSULT_IMAGE} alt="Bác sĩ thú y mỉm cười" />
            <div className="pvaihome-consult-overlay" />
            <div className="pvaihome-agent-card">
              <div className="pvaihome-agent-icon">
                <Bot size={18} />
              </div>
              <div>
                <strong>Bác sĩ Paws (AI)</strong>
                <span>Luôn sẵn sàng hỗ trợ</span>
              </div>
            </div>
          </div>

          <div className="pvaihome-consult-copy">
            <div className="pvaihome-consult-pill">
              <Bot size={15} />
              <span>Trợ lý 24/7</span>
            </div>
            <h2>Bác sĩ thú y bỏ túi của bạn</h2>
            <p>
              Không chỉ là máy móc, Bác sĩ Paws được huấn luyện để thấu hiểu tâm lý thú cưng và đưa ra lời khuyên ấm áp, thiết thực nhất cho các gia đình Việt.
            </p>

            <div className="pvaihome-chat">
              <div className="pvaihome-chat-bubble">
                <p>Chào Mai, hôm qua trời mưa lạnh, bé cún Lu nhà mình có biểu hiện lười vận động phải không? Chắc do bé ngại lạnh đó.</p>
                <p>Mình khuyên bạn nên lót thêm một lớp mền mỏng vào chỗ ngủ của bé và pha chút nước ấm cho bé uống nhé.</p>
              </div>
              <div className="pvaihome-chat-bubble is-user">
                Cảm ơn bác sĩ, Lu có vẻ thích nằm trên mền mới lắm. Có cần bổ sung thêm vitamin gì không ạ?
              </div>
            </div>

            <Link href="#doctor-paws" className="cta primary">
              Trò chuyện ngay
            </Link>
          </div>
        </section>

        <section className="pvaihome-section">
          <div className="pvaihome-section-head">
            <h2>Góc Sản Phẩm Khuyên Dùng</h2>
            <Link href="/shop/" className="pvaihome-inline-cta">
              <span>Xem tất cả</span>
              <ChevronRight size={16} />
            </Link>
          </div>
          <div className="pvaihome-product-grid">
            {PRODUCTS.map((item) => (
              <Link key={item.title} href="/shop/accessories/" className="pvaihome-product-card">
                <div className="pvaihome-product-media">
                  {item.badge ? <div className={`pvaihome-product-badge ${item.badgeTone === "hot" ? "is-hot" : ""}`}>{item.badge}</div> : null}
                  <img src={item.image} alt={item.title} />
                </div>
                <h3>{item.title}</h3>
                {item.subtitle ? <small>{item.subtitle}</small> : null}
                <p>{item.price}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="pvaihome-footer-band">
          <div className="pvaihome-footer-copy">
            <small>PetVibe VN</small>
            <strong>Chăm sóc bằng AI, nhưng luôn bám sát thói quen thật của các gia đình nuôi thú cưng tại Việt Nam.</strong>
          </div>
          <div className="pvaihome-footer-owner">
            <img src={OWNER_AVATAR} alt="Chủ nhân PetVibe" />
            <span>Xây quanh trải nghiệm shop, dịch vụ, hồ sơ thú cưng và góc tư vấn trong cùng một hệ.</span>
          </div>
        </section>
      </main>

      <nav className="pvaihome-mobile-nav" aria-label="Quick navigation">
        {MOBILE_NAV.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.label} href={item.href} className={`pvaihome-mobile-link ${item.active ? "is-active" : ""}`}>
              <Icon size={18} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
