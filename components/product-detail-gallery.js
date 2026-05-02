"use client";

import { useState } from "react";
import MaterialSymbol from "@/components/material-symbol";

const DEFAULT_GALLERY = [
  {
    type: "image",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCqCwMuogz2SA9MmVRWLNGMVhOgVrfCvzTuElMmnbSf-5NYyu0rIYfdU1alHqSqv9H0MYEGastDS_yDdLV2idZPW7loXlZijqqkenvaK3yILMNeCMKWUkFsnpZZEYd2j754Q3K1u7uqpj50ABzdg49W3cmMKuXL_NK7x6fWf6PHGinBBHwOJ1ZC5moiic-ASntzJRzLUR_PPpvn2R5ARbJs9TwzYhzlodo_PJuFczOi1pUgqTMr_uJIGtKn_9YvrLjTqh8mZ_-ApXc",
    alt: "Hình ảnh sản phẩm"
  }
];

function PlayIcon() {
  return <MaterialSymbol name="play_circle" />;
}

export default function ProductDetailGallery({ items = DEFAULT_GALLERY }) {
  const gallery = items.length ? items : DEFAULT_GALLERY;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = gallery[Math.min(activeIndex, gallery.length - 1)];

  return (
    <div className="pvpd-gallery">
      <div className="pvpd-gallery-stage">
        <img
          alt={activeItem.alt || "Máy lọc nước tự động"}
          src={activeItem.poster || activeItem.src}
        />
        {activeItem.type === "video" ? (
          <div className="pvpd-stage-overlay">
            <button type="button" className="pvpd-play-badge" aria-label="Phát video demo">
              <PlayIcon />
              <span>{activeItem.label}</span>
            </button>
          </div>
        ) : null}
      </div>

      <div className="pvpd-thumb-grid" aria-label="Thư viện ảnh sản phẩm">
        {gallery.map((item, index) => (
          <button
            key={item.src || item.label}
            type="button"
            className={index === activeIndex ? "is-active" : ""}
            aria-pressed={index === activeIndex}
            aria-label={item.alt || item.label || `Ảnh ${index + 1}`}
            onClick={() => setActiveIndex(index)}
          >
            {item.type === "video" ? (
              <span className="pvpd-video-thumb">
                <PlayIcon />
              </span>
            ) : (
              <img alt={item.alt} src={item.src} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
