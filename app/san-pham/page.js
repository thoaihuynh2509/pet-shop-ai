import { getUrlMap } from "@/lib/urlmap";
import Link from "next/link";

export default function ProductIndexPage() {
  const rows = getUrlMap().filter((r) =>
    ["collection", "product", "review", "comparison"].includes(r.page_type)
  );
  return (
    <main className="wrap">
      <section className="card" style={{ marginBottom: 24 }}>
        <p className="kicker">Featured Product</p>
        <h1>Máy lọc nước tự động</h1>
        <p>
          Trang sản phẩm đã được triển khai từ Stitch với thư viện ảnh, khối lợi ích,
          thông số kỹ thuật và sản phẩm liên quan.
        </p>
        <Link href="/shop/accessories/may-loc-nuoc-tu-dong/" className="cta">
          Xem trang sản phẩm
        </Link>
      </section>

      <p className="kicker">Product Hub</p>
      <h1>San pham de xuat</h1>
      <p>Collection de ban hang theo keyword va intent mua hang.</p>
      <div className="grid">
        {rows.map((r) => (
          <article key={r.url} className="card">
            <p className="kicker">{r.silo}</p>
            <h3>
              <Link href={r.url}>{r.keyword}</Link>
            </h3>
            <p>{r.page_type}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
