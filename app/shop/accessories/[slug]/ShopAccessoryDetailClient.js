"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import MaterialSymbol from "@/components/material-symbol";
import ProductDetailGallery from "@/components/product-detail-gallery";
import { addCartItem, buildCheckoutHref } from "@/lib/shop-cart";

function buildPath(points) {
  return points
    .map(([x, y], index) => `${index === 0 ? "M" : "L"} ${x} ${y}`)
    .join(" ");
}

function StarRow({ rating, ratingCount }) {
  return (
    <div className="pvpd-rating-stars" aria-label={`Đánh giá ${rating} trên 5`}>
      <MaterialSymbol name="star" filled />
      <MaterialSymbol name="star" filled />
      <MaterialSymbol name="star" filled />
      <MaterialSymbol name="star" filled />
      <MaterialSymbol name="star_half" filled />
      <span className="pvpd-rating-value">{rating}</span>
      {ratingCount ? <span className="pvpd-rating-count">({ratingCount} đánh giá)</span> : null}
    </div>
  );
}

export default function ShopAccessoryDetailClient({ product }) {
  const defaultOptionIndex = Math.max(
    0,
    product.purchaseOptions.findIndex((option) => option.active)
  );
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(defaultOptionIndex);
  const [notice, setNotice] = useState("");

  const selectedOption = product.purchaseOptions[selectedOptionIndex] || product.purchaseOptions[0];
  const chartSeries = product.aiVerdict.chart.series;
  const comparison = product.comparison;
  const checkoutHref = useMemo(
    () => buildCheckoutHref(product.slug, selectedOption?.title),
    [product.slug, selectedOption?.title]
  );

  const handleAddToCart = () => {
    addCartItem({
      slug: product.slug,
      title: product.title,
      price: product.price,
      image: product.gallery[0]?.src || product.gallery[0]?.poster || "",
      optionTitle: selectedOption?.title || "Mặc định",
      note: selectedOption?.note || product.summary
    });
    setNotice(`Đã thêm "${product.title}" vào giỏ với tùy chọn "${selectedOption?.title || "Mặc định"}"`);
  };

  return (
    <main className="wrap pvpd-page">
      <nav className="pvpd-breadcrumb" aria-label="Breadcrumb">
        <Link href="/shop/accessories/">Cửa hàng</Link>
        <MaterialSymbol name="chevron_right" />
        <Link href="/shop/accessories/">{product.category}</Link>
        <MaterialSymbol name="chevron_right" />
        <span>{product.breadcrumb}</span>
      </nav>

      <section className="pvpd-hero">
        <ProductDetailGallery items={product.gallery} />

        <div className="pvpd-copy">
          <div className="pvpd-copy-head">
            <div className="pvpd-badge-row">
              <span className="pvpd-badge">{product.badge || "Công thức AI"}</span>
              <StarRow rating={product.rating} ratingCount={product.ratingCount} />
            </div>
            <h1>{product.title}</h1>
            <p className="pvpd-summary">{product.summary}</p>
          </div>

          <div className="pvpd-price-row">
            <strong>{product.price}</strong>
            {product.compareAt ? <span>{product.compareAt}</span> : null}
          </div>

          <section className="pvpd-purchase-options" aria-labelledby="product-purchase-options">
            <h2 id="product-purchase-options">Tùy chọn mua</h2>
            <div className="pvpd-purchase-list">
              {product.purchaseOptions.map((option, index) => {
                const isActive = index === selectedOptionIndex;
                return (
                  <button
                    key={option.title}
                    type="button"
                    className={`pvpd-purchase-card${isActive ? " is-active" : ""}`}
                    aria-pressed={isActive}
                    onClick={() => setSelectedOptionIndex(index)}
                  >
                    <div className="pvpd-purchase-radio" aria-hidden="true" />
                    <div>
                      <div className="pvpd-purchase-title-row">
                        <strong>{option.title}</strong>
                        {option.badge ? <span>{option.badge}</span> : null}
                      </div>
                      <p>{option.note}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <div className="pvpd-actions">
            <button type="button" className="pvpd-primary-action" onClick={handleAddToCart}>
              <MaterialSymbol name="shopping_cart" />
              <span>Thêm vào giỏ - {product.price}</span>
            </button>
            <Link href={checkoutHref} className="pvpd-secondary-action">
              Mua ngay
            </Link>
          </div>

          {notice ? <p className="pvpd-notice" role="status">{notice}</p> : null}

          <p className="pvpd-delivery-note">
            <MaterialSymbol name="local_shipping" />
            <span>Miễn phí giao hàng cho lịch trình tối ưu hóa bằng AI.</span>
          </p>
        </div>
      </section>

      <section className="pvpd-ai-panel" aria-labelledby="ai-verdict">
        <div className="pvpd-ai-identity">
          <div className="pvpd-ai-avatar">
            {product.aiVerdict.avatar ? (
              <img alt="Bác sĩ AI" src={product.aiVerdict.avatar} />
            ) : (
              <MaterialSymbol name="neurology" />
            )}
          </div>
          <div>
            <h2 id="ai-verdict">Nhận định từ Bác sĩ AI</h2>
            <p>{product.aiVerdict.profile}</p>
          </div>
        </div>
        <div className="pvpd-ai-content">
          <p className="pvpd-ai-summary">{product.aiVerdict.summary}</p>
          <div className="pvpd-ai-chips">
            {product.aiVerdict.chips.map((item) => (
              <span key={item.label}>
                <MaterialSymbol name={item.icon} />
                <span>{item.label}</span>
              </span>
            ))}
          </div>
          <div className="pvpd-ai-chart">
            <div className="pvpd-ai-chart-head">
              <strong>{product.aiVerdict.chart.title}</strong>
              <span>{product.aiVerdict.chart.horizon}</span>
            </div>
            <div className="pvpd-ai-chart-canvas" aria-hidden="true">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pvpd-ai-chart-svg">
                {chartSeries.map((series) => (
                  <path
                    key={series.label}
                    d={buildPath(series.points)}
                    fill="none"
                    stroke={series.color}
                    strokeWidth={series.dashed ? "2" : "3"}
                    strokeDasharray={series.dashed ? "4 4" : undefined}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}
              </svg>
              <div className="pvpd-ai-chart-legends">
                {chartSeries.map((series) => (
                  <span key={series.label}>
                    <i style={{ backgroundColor: series.color }} />
                    <span>{series.label}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pvpd-specs" aria-labelledby="product-specs">
        <h2 id="product-specs" className="pvpd-section-title">{comparison.title}</h2>
        <p className="pvpd-section-intro">{comparison.intro}</p>
        <div className="pvpd-spec-table-wrap">
          <table className="pvpd-spec-table pvpd-comparison-table">
            <thead>
              <tr>
                {comparison.columns.map((column, index) => (
                  <th key={column} className={index === 1 ? "is-emphasis" : ""}>
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map(([label, petvibe, standard], index) => (
                <tr key={label} className={index % 2 === 0 ? "is-muted" : ""}>
                  <td>{label}</td>
                  <td className="is-emphasis">
                    {typeof petvibe === "object" ? (
                      petvibe.type === "highlight" ? (
                        <span className="pvpd-metric-highlight">{petvibe.value}</span>
                      ) : (
                        <MaterialSymbol name={petvibe.type === "check" ? "check_circle" : "cancel"} />
                      )
                    ) : (
                      petvibe
                    )}
                  </td>
                  <td>
                    {typeof standard === "object" ? (
                      <MaterialSymbol name={standard.type === "check" ? "check_circle" : "cancel"} />
                    ) : (
                      standard
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
