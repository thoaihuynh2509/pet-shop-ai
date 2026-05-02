import Link from "next/link";
import {
  MdAddShoppingCart,
  MdAutorenew,
  MdCardMembership,
  MdEdit,
  MdFavorite,
  MdHealthAndSafety,
  MdKitchen,
  MdLocalShipping,
  MdLoyalty,
  MdMedication,
  MdPets,
  MdPsychologyAlt,
  MdShoppingBag,
  MdSmartToy,
  MdStar,
  MdStorefront,
  MdToys
} from "react-icons/md";

export const metadata = {
  title: "Hồ sơ Mua sắm Cá nhân hóa | PetVibe VN",
  description: "Khám phá sở thích mua sắm và các đề xuất cá nhân hóa cho từng thú cưng tại PetVibe VN."
};

const SIDEBAR_ITEMS = [
  { label: "Hồ Sơ Thú Cưng", icon: MdPets, href: "/pet-profiles/", active: true },
  { label: "Đơn Hàng Của Tôi", icon: MdShoppingBag, href: "/checkout/" },
  { label: "Đăng Ký Định Kỳ", icon: MdAutorenew, href: "/shop/" },
  { label: "Danh Sách Yêu Thích", icon: MdFavorite, href: "/shop/" },
  { label: "Thành Viên VIP", icon: MdCardMembership, href: "/services/", separated: true }
];

const PETS = [
  {
    name: "Max",
    meta: "Golden Retriever • 4 tuổi",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDx92VQ2XuAUR2UHpRxiv5mir6QWZpKzA9sFWmfh7N-kBm3K-16Z2QL3Cm05b58kQk6hv9WSPX0vxj-wkG4sbn9LjCvEMSVdLGCeP6YpMmCfdIFCMAcrLddZzGSUfecNMpOcfUo3ptgBYfagPTCddXb1viqASrxQUiaGOufkgGGNu82zkoo_G0yZTPKEiZJPwsMT_npHVBpIxd7GJZNe3g4fA96th4lL935zGAh2pU9sS_mFplGYEg8iYCLukw8VE2n-_-L6HSzKr8",
    orbClass: "is-teal",
    actions: [
      { label: "Mua thức ăn", href: "/shop/", tone: "primary", icon: MdAddShoppingCart },
      { label: "Đặt dịch vụ", href: "/services/", tone: "secondary", icon: MdHealthAndSafety }
    ],
    chips: [
      { icon: MdLocalShipping, label: "Sắp hết hạt Royal Canin", tone: "danger" },
      { icon: MdToys, label: "Đam mê đồ chơi nhai", tone: "cool" }
    ]
  },
  {
    name: "Luna",
    meta: "British Shorthair • 2 tuổi",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDVmtpg-UCw3b0TK6BNcCiHxx7paWemg365kz2OecMzoOkxaF5LlO4OvmtAf43hlBvc9UaKN-RljZP_1ubNbKQERh3MHtSgg4f_oYMVkn6AI3CMk1kG6f3hRDlN52MugBRzLBuSjevFiAxbi5LpgpyNmWMYSWk16YVf3WEDJNE-PR8m9ZQnIX168gN6PT-TsH5w7jdb-N5OwDrhMX1T9ghf6x5SnbS2Vh46pJ3_A5JZR5WNPRtFrYNuFq1qsVa3_Wz3_GtNriHyg7o",
    orbClass: "is-orange",
    actions: [
      { label: "Mua pate", href: "/shop/", tone: "primary", icon: MdAddShoppingCart },
      { label: "Xem tư vấn", href: "/advice/", tone: "secondary", icon: MdPsychologyAlt }
    ],
    chips: [
      { icon: MdStar, label: "Fan cứng pate Whiskas", tone: "warm" },
      { icon: MdShoppingBag, label: "Cát vệ sinh: Còn 2 tuần", tone: "neutral" }
    ]
  }
];

const QUICK_BUYS = [
  {
    icon: MdKitchen,
    title: "Thức ăn hạt Royal Canin Maxi Adult 15kg",
    subtitle: "Dự kiến hết trong 3 ngày",
    subtitleClass: "is-danger",
    href: "/shop/",
    cta: "Thêm",
    ctaIcon: MdAddShoppingCart,
    ctaClass: "is-primary"
  },
  {
    icon: MdMedication,
    title: "Thuốc trị ve rận NexGard (25-50kg)",
    subtitle: "Lịch định kỳ: 15/11",
    href: "/services/",
    cta: "Đăng ký",
    ctaIcon: MdAutorenew,
    ctaClass: "is-secondary"
  }
];

export default function PetProfilesPage() {
  return (
    <main className="pvstitch-page">
      <div className="pvstitch-shell">
        <aside className="pvstitch-sidebar" aria-label="Điều hướng tài khoản">
          <div className="pvstitch-sidebar-card">
            <div className="pvstitch-sidebar-label">Tài Khoản Mua Sắm</div>
            {SIDEBAR_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`pvstitch-sidebar-link ${item.active ? "is-active" : ""} ${item.separated ? "is-separated" : ""}`}
              >
                <item.icon aria-hidden="true" className="pvstitch-icon" />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </aside>

        <section className="pvstitch-main">
          <header className="pvstitch-hero">
            <h1>Chào mừng trở lại, Nguyen An</h1>
            <p>Khám phá sở thích mua sắm và các đề xuất cá nhân hóa cho các bé thú cưng của bạn.</p>
            <div className="pvstitch-hero-actions">
              <Link href="/shop/" className="pvstitch-hero-action is-primary">
                <MdAddShoppingCart aria-hidden="true" className="pvstitch-cta-icon" />
                <span>Mua lại nhanh</span>
              </Link>
              <Link href="/checkout/" className="pvstitch-hero-action is-secondary">
                <MdShoppingBag aria-hidden="true" className="pvstitch-cta-icon" />
                <span>Xem đơn & giỏ hàng</span>
              </Link>
            </div>
          </header>

          <section className="pvstitch-pets" aria-label="Hồ sơ thú cưng">
            {PETS.map((pet) => (
              <article key={pet.name} className="pvstitch-pet-card">
                <div className={`pvstitch-pet-orb ${pet.orbClass}`} aria-hidden="true" />
                <div className="pvstitch-pet-head">
                  <img src={pet.image} alt={pet.name} className="pvstitch-pet-avatar" />
                  <div className="pvstitch-pet-copy">
                    <div className="pvstitch-pet-headline">
                      <div>
                        <h2>{pet.name}</h2>
                        <p>{pet.meta}</p>
                      </div>
                      <button type="button" className="pvstitch-edit-button" aria-label={`Chỉnh sửa hồ sơ ${pet.name}`}>
                        <MdEdit aria-hidden="true" className="pvstitch-icon" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="pvstitch-chip-row">
                  {pet.chips.map((chip) => (
                    <div key={chip.label} className={`pvstitch-chip ${chip.tone}`}>
                      <chip.icon aria-hidden="true" className="pvstitch-chip-icon" />
                      <span>{chip.label}</span>
                    </div>
                  ))}
                </div>
                <div className="pvstitch-pet-actions">
                  {pet.actions.map((action) => (
                    <Link key={action.label} href={action.href} className={`pvstitch-pet-action ${action.tone}`}>
                      <action.icon aria-hidden="true" className="pvstitch-cta-icon" />
                      <span>{action.label}</span>
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </section>

          <section className="pvstitch-insights">
            <div className="pvstitch-insights-title">
              <MdStorefront aria-hidden="true" className="pvstitch-title-icon" />
              <h3>Gợi Ý Mua Sắm - Max</h3>
            </div>

            <div className="pvstitch-insights-grid">
              <article className="pvstitch-quickbuy-card">
                <div className="pvstitch-quickbuy-head">
                  <h4>Mua Lại Nhanh</h4>
                  <Link href="/shop/" className="pvstitch-manage-link">
                    Quản lý định kỳ
                  </Link>
                </div>

                <div className="pvstitch-quickbuy-list">
                  {QUICK_BUYS.map((item) => (
                    <div key={item.title} className="pvstitch-quickbuy-item">
                      <div className="pvstitch-quickbuy-info">
                        <div className="pvstitch-quickbuy-icon">
                          <item.icon aria-hidden="true" className="pvstitch-icon" />
                        </div>
                        <div>
                          <p className="pvstitch-quickbuy-item-title">{item.title}</p>
                          <p className={`pvstitch-quickbuy-item-subtitle ${item.subtitleClass || ""}`}>{item.subtitle}</p>
                        </div>
                      </div>

                      <Link href={item.href} className={`pvstitch-quickbuy-cta ${item.ctaClass}`}>
                        <item.ctaIcon aria-hidden="true" className="pvstitch-cta-icon" />
                        <span>{item.cta}</span>
                      </Link>
                    </div>
                  ))}
                </div>
              </article>

              <article className="pvstitch-recommend-card">
                <div className="pvstitch-recommend-watermark" aria-hidden="true">
                  <MdLoyalty className="pvstitch-watermark-icon" />
                </div>
                <div className="pvstitch-recommend-head">
                  <div className="pvstitch-recommend-badge">
                    <MdSmartToy aria-hidden="true" className="pvstitch-recommend-badge-icon" />
                  </div>
                  <h4>Pawsense Khuyên Dùng</h4>
                </div>
                <p>
                  Max sắp bước sang tuổi thứ 5! Đây là thời điểm tuyệt vời để chuyển dần sang dòng thức ăn Senior.
                  Chúng tôi có ưu đãi 20% cho các dòng Senior formula tuần này.
                </p>
                <Link href="/shop/" className="pvstitch-recommend-link">
                  Xem top 3 sản phẩm
                </Link>
                <Link href="/advice/" className="pvstitch-recommend-link is-secondary">
                  Xem phân tích phù hợp
                </Link>
              </article>
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}
