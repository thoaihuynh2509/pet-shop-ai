import Link from "next/link";
import { getUrlMap } from "@/lib/urlmap";

export default function ReviewIndexPage() {
  const rows = getUrlMap().filter((r) =>
    ["comparison", "review"].includes(r.page_type)
  );
  return (
    <main className="wrap">
      <p className="kicker">Review Hub</p>
      <h1>Review va So sanh</h1>
      <p>Trang tong hop bai review/comparison theo nhu cau mua hang.</p>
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
