"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import MaterialSymbol from "@/components/material-symbol";

function normalizePath(pathname) {
  if (!pathname || pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

function isActive(pathname, href) {
  const current = normalizePath(pathname);
  const target = normalizePath(href);
  if (!current) return false;
  if (target === "/") return current === "/";
  return current === target || current.startsWith(`${target}/`);
}

export default function SiteHeader() {
  const pathname = usePathname();
  const adviceActive =
    isActive(pathname, "/advice/") ||
    isActive(pathname, "/guides/") ||
    isActive(pathname, "/blog/") ||
    isActive(pathname, "/review/") ||
    isActive(pathname, "/dinh-duong/") ||
    isActive(pathname, "/suc-khoe/") ||
    isActive(pathname, "/huan-luyen/") ||
    isActive(pathname, "/phu-kien/");
  const checkoutActive = isActive(pathname, "/checkout/");

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand">
          <>
            <MaterialSymbol name="pets" className="brand-material-icon" filled />
            <span>PetVibe VN</span>
          </>
        </Link>
        <nav className="top-nav">
          <Link className={`top-nav-link ${isActive(pathname, "/") ? "active" : ""}`} href="/">
            Trang chủ
          </Link>
          <Link
            className={`top-nav-link ${isActive(pathname, "/shop/") || isActive(pathname, "/san-pham/") ? "active" : ""}`}
            href="/shop/"
          >
            Cửa hàng
          </Link>
          <Link
            className={`top-nav-link ${isActive(pathname, "/services/") ? "active" : ""}`}
            href="/services/"
          >
            Dịch vụ
          </Link>
          <Link
            className={`top-nav-link ${isActive(pathname, "/pet-profiles/") ? "active" : ""}`}
            href="/pet-profiles/"
          >
            Hồ sơ
          </Link>
          <Link
            className={`top-nav-link ${adviceActive ? "active" : ""}`}
            href="/advice/"
          >
            Tư vấn
          </Link>
        </nav>
        <div className="header-actions" aria-label="Quick actions">
          <Link href="/shop/" className="header-icon-button icon-search-only" aria-label="Search">
            <MaterialSymbol name="search" />
          </Link>
          <Link href="/shop/" className="header-icon-button" aria-label="Favorites">
            <MaterialSymbol name="favorite" filled />
          </Link>
          <Link href="/pet-profiles/" className="header-icon-button" aria-label="Profile">
            <MaterialSymbol name="account_circle" />
          </Link>
          <Link href="/checkout/" className={`header-cart-button ${checkoutActive ? "is-active" : ""}`} aria-label="Cart">
            <MaterialSymbol name="shopping_cart" />
            <span>Giỏ hàng</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
