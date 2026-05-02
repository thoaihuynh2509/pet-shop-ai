"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import MaterialSymbol from "@/components/material-symbol";
import { addCartItem } from "@/lib/shop-cart";

const PAGE_SIZE = 3;
const FAVORITES_KEY = "petvibe-shop-favorites";

function HeartIcon({ filled = false }) {
  return <MaterialSymbol name={filled ? "favorite" : "favorite"} filled={filled} />;
}

function CartIcon() {
  return <MaterialSymbol name="add_shopping_cart" />;
}

function readFavorites() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function parseCategories(value) {
  return value ? value.split(",").filter(Boolean) : [];
}

function buildRangeMatcher(range) {
  if (range === "under-500k") return (price) => price < 500000;
  if (range === "500k-1tr") return (price) => price >= 500000 && price <= 1000000;
  if (range === "over-1tr") return (price) => price > 1000000;
  return () => true;
}

function HomeIcon() {
  return <MaterialSymbol name="home" />;
}

function ShopIcon() {
  return <MaterialSymbol name="shopping_bag" filled />;
}

function ServicesIcon() {
  return <MaterialSymbol name="medical_services" />;
}

function PetsIcon() {
  return <MaterialSymbol name="pets" />;
}

function AdviceIcon() {
  return <MaterialSymbol name="lightbulb" />;
}

export default function ShopAccessoriesClient({
  products,
  categories,
  priceBands
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [favorites, setFavorites] = useState([]);
  const [banner, setBanner] = useState("");

  useEffect(() => {
    setFavorites(readFavorites());
  }, []);

  useEffect(() => {
    if (!banner) return undefined;
    const timer = window.setTimeout(() => setBanner(""), 1800);
    return () => window.clearTimeout(timer);
  }, [banner]);

  const selectedCategories = parseCategories(searchParams.get("categories"));
  const petType = searchParams.get("pet") || "Chó";
  const priceRange = searchParams.get("price") || "500k-1tr";
  const sort = searchParams.get("sort") || "best";
  const page = Number.parseInt(searchParams.get("page") || "1", 10) || 1;

  const setParams = (updates) => {
    const next = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === "" || value === undefined) {
        next.delete(key);
      } else {
        next.set(key, String(value));
      }
    });
    router.replace(`${pathname}?${next.toString()}`, { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const categorySet = new Set(selectedCategories);
    const matchRange = buildRangeMatcher(priceRange);

    const list = products.filter((product) => {
      if (categorySet.size && !categorySet.has(product.category)) return false;
      if (petType && product.petType !== petType) return false;
      return matchRange(product.priceValue);
    });

    list.sort((a, b) => {
      if (sort === "low") return a.priceValue - b.priceValue;
      if (sort === "high") return b.priceValue - a.priceValue;
      if (sort === "new") return b.id.localeCompare(a.id);
      const aScore = a.badge === "Bán chạy" ? 3 : a.compareAt ? 2 : 1;
      const bScore = b.badge === "Bán chạy" ? 3 : b.compareAt ? 2 : 1;
      return bScore - aScore || b.priceValue - a.priceValue;
    });

    return list;
  }, [petType, priceRange, products, selectedCategories, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const pagedProducts = filteredProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  useEffect(() => {
    if (page !== safePage) {
      setParams({ page: safePage === 1 ? null : safePage });
    }
  }, [page, safePage]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleCategory = (category) => {
    const next = new Set(selectedCategories);
    if (next.has(category)) next.delete(category);
    else next.add(category);
    setParams({
      categories: next.size ? Array.from(next).join(",") : null,
      page: null
    });
  };

  const resetFilters = () => {
    router.replace(pathname, { scroll: false });
  };

  const toggleFavorite = (productId) => {
    const next = favorites.includes(productId)
      ? favorites.filter((id) => id !== productId)
      : [...favorites, productId];
    setFavorites(next);
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
    setBanner(
      next.includes(productId)
        ? "Đã lưu vào yêu thích"
        : "Đã bỏ khỏi yêu thích"
    );
  };

  const addToCart = (product) => {
    addCartItem({
      slug: product.slug,
      title: product.title,
      price: product.price.replace(" ₫", "đ"),
      image: product.image,
      optionTitle: "Mua một lần",
      note: product.summary
    });
    setBanner(`Đã thêm "${product.title}" vào giỏ`);
  };

  return (
    <>
      <section className="pvshop-shell">
        <aside className="pvshop-sidebar">
          <div className="pvshop-filter-card pvshop-filter-card--doctor">
            <div className="pvshop-filter-card-icon">
              <MaterialSymbol name="pet_supplies" />
            </div>
            <div className="pvshop-filter-head">
              <div>
                <p className="pvshop-filter-eyebrow">Bác sĩ Paws gợi ý</p>
                <h2>Bác sĩ Paws gợi ý</h2>
              </div>
            </div>
            <p className="pvshop-doctor-note">
              Gợi ý dành riêng cho Max dựa trên hồ sơ sức khỏe gần đây.
            </p>

            <div className="pvshop-filter-group">
              <h3>Loại thú cưng</h3>
              {["Chó", "Mèo"].map((item) => (
                <label key={item}>
                  <input
                    type="checkbox"
                    checked={petType === item}
                    onChange={() => setParams({ pet: item, page: null })}
                  />
                  <span>{item === "Chó" ? "Chó (Ưu tiên)" : item}</span>
                </label>
              ))}
            </div>

            <div className="pvshop-filter-group">
              <h3>Tầm giá</h3>
              {priceBands.map((item) => {
                const value =
                  item === "Dưới 500k"
                    ? "under-500k"
                    : item === "500k - 1tr"
                      ? "500k-1tr"
                      : "over-1tr";
                return (
                  <label key={item}>
                    <input
                      type="radio"
                      name="price"
                      checked={priceRange === value}
                      onChange={() => setParams({ price: value, page: null })}
                    />
                    <span>{item}</span>
                  </label>
                );
              })}
            </div>

            <div className="pvshop-filter-group">
              <h3>Thương hiệu</h3>
              {categories.slice(0, 2).map((item) => (
                <label key={item}>
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(item)}
                    onChange={() => toggleCategory(item)}
                  />
                  <span>{item}</span>
                </label>
              ))}
            </div>

            <button
              type="button"
              className="pvshop-apply-button"
              onClick={() => setBanner("Đã áp dụng gợi ý AI")}
            >
              Áp dụng
            </button>
          </div>
        </aside>

        <div className="pvshop-main">
          {banner ? <div className="pvshop-banner">{banner}</div> : null}

          <section className="pvshop-cluster">
            <div>
              <h1>Chăm sóc sức khỏe toàn diện</h1>
              <p>
                <MaterialSymbol name="info" />
                <span>
                  Dựa trên đánh giá gần đây, Bác sĩ Paws khuyên bạn nên tập trung vào xương khớp cho Max.
                </span>
              </p>
            </div>
            <div className="pvshop-cluster-tags">
              <span>Xương khớp</span>
              <span>Chó lớn tuổi</span>
            </div>
          </section>

          {pagedProducts.length ? (
            <div className="pvshop-grid">
              {pagedProducts.map((product) => {
                const isFavorite = favorites.includes(product.id);
                return (
                  <article key={product.id} className="pvshop-card">
                    {product.badge ? (
                      <div className={`pvshop-badge${product.badge === "Bán chạy" ? " warm" : ""}`}>
                        {product.badge === "Bán chạy" ? "Khuyên dùng" : product.badge}
                      </div>
                    ) : null}
                    <button
                      type="button"
                      className={`pvshop-favorite${isFavorite ? " active" : ""}`}
                      aria-label={isFavorite ? "Bỏ yêu thích" : "Yêu thích"}
                      onClick={() => toggleFavorite(product.id)}
                    >
                      <HeartIcon filled={isFavorite} />
                    </button>
                    {product.href ? (
                      <Link href={product.href} className="pvshop-image">
                        <img alt={product.title} src={product.image} />
                      </Link>
                    ) : (
                      <div className="pvshop-image">
                        <img alt={product.title} src={product.image} />
                      </div>
                    )}
                    <div className="pvshop-copy">
                      <h3>
                        {product.href ? <Link href={product.href}>{product.title}</Link> : product.title}
                      </h3>
                      <p>{product.summary}</p>
                      <div className="pvshop-price-row">
                        <p className="pvshop-price">{product.price.replace(" ₫", "₫")}</p>
                        <button
                          type="button"
                          className="pvshop-cart"
                          aria-label={`Thêm ${product.title} vào giỏ`}
                          onClick={() => addToCart(product)}
                        >
                          <CartIcon />
                          <span>Thêm</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="pvshop-empty">
              <h3>Không có sản phẩm khớp bộ lọc hiện tại</h3>
              <p>Thử đổi danh mục, pet type hoặc mức giá để xem thêm sản phẩm.</p>
              <button type="button" onClick={resetFilters}>Đặt lại bộ lọc</button>
            </div>
          )}
        </div>
      </section>

      <nav className="pvshop-mobile-nav" aria-label="Điều hướng di động">
        <Link href="/">
          <HomeIcon />
          <span>Trang chủ</span>
        </Link>
        <Link href="/shop/" className="active">
          <ShopIcon />
          <span>Cửa hàng</span>
        </Link>
        {/* <Link href="/services/">
          <ServicesIcon />
          <span>Dịch vụ</span>
        </Link> */}
        <Link href="/pet-profiles/">
          <PetsIcon />
          <span>Hồ sơ</span>
        </Link>
        <Link href="/advice/">
          <AdviceIcon />
          <span>Tư vấn</span>
        </Link>
      </nav>
    </>
  );
}
