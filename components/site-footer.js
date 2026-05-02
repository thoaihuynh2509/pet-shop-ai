"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import MaterialSymbol from "@/components/material-symbol";

const FOOTER_GROUPS = [
  {
    title: "Khám phá",
    links: [
      { href: "/shop/", label: "Cửa hàng", icon: "shopping_bag" },
      // { href: "/services/", label: "Dịch vụ", icon: "medical_services" },
      { href: "/guides/", label: "Cẩm nang", icon: "menu_book" },
      { href: "/advice/", label: "Tư vấn", icon: "lightbulb" }
    ]
  },
  {
    title: "Hỗ trợ",
    links: [
      { href: "/review/", label: "Bảo mật", icon: "shield" },
      { href: "/publish/", label: "Hỗ trợ", icon: "support_agent" },
      { href: "/pet-profiles/", label: "Hồ sơ thú cưng", icon: "pets" },
      { href: "/checkout/", label: "Thanh toán", icon: "shopping_cart" }
    ]
  }
];

export default function SiteFooter() {
  const pathname = usePathname();
  const isShopDetail = pathname?.startsWith("/shop/accessories/") && pathname !== "/shop/accessories/";

  if (isShopDetail) {
    return (
      <footer className="site-footer site-footer--detail">
        <div className="wrap site-footer-detail-grid">
          <div className="site-footer-detail-brand">PetVibe VN</div>
          <nav className="site-footer-detail-links" aria-label="Footer">
            <Link href="/review/">Bảo mật</Link>
            <Link href="/publish/">Điều khoản</Link>
            <Link href="/publish/">Hỗ trợ</Link>
            <Link href="/advice/">Cộng đồng</Link>
          </nav>
          <p className="site-footer-detail-copy">
            © 2024 PetVibe VN. Nền tảng Mua sắm Chăm sóc Thú cưng Duyên hải.
          </p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="site-footer">
      <div className="wrap site-footer-grid">
        <div className="site-footer-brand">
          <div className="site-footer-brand-mark">
            <MaterialSymbol name="pets" className="site-footer-brand-icon" />
            <strong>PetVibe VN</strong>
          </div>
          <p>Nền tảng chăm sóc thú cưng thống nhất giữa mua sắm, dịch vụ, hồ sơ và tư vấn.</p>
          <div className="site-footer-meta">
            <span>
              <MaterialSymbol name="verified" />
              <span>Chăm sóc có kiểm chứng</span>
            </span>
            <span>
              <MaterialSymbol name="community" />
              <span>Thiết kế cho gia đình nuôi pet tại Việt Nam</span>
            </span>
          </div>
        </div>

        {FOOTER_GROUPS.map((group) => (
          <div key={group.title} className="site-footer-column">
            <h2>{group.title}</h2>
            <nav>
              {group.links.map((item) => (
                <Link key={item.href + item.label} href={item.href}>
                  <MaterialSymbol name={item.icon} />
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>
          </div>
        ))}
      </div>
    </footer>
  );
}
