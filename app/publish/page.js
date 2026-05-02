import Link from "next/link";
import { getCalendarMap } from "@/lib/urlmap";
import { getPublishStatus } from "@/lib/publish-state";

const BASE = "https://petcarevietnam.vn";

export default function PublishPage() {
  const rows = getCalendarMap();
  const published = rows
    .filter((r) => getPublishStatus(r.target_url) === "published")
    .sort((a, b) => a.target_url.localeCompare(b.target_url));

  return (
    <main className="wrap">
      <p className="kicker">Publish Feed</p>
      <h1>Danh sach URL da publish</h1>
      <p>Dung de kiem tra trang da san sang index va submit nhanh.</p>

      <div className="card" style={{ marginBottom: 16 }}>
        <strong>Total published:</strong> {published.length}
        <div style={{ marginTop: 8 }}>
          <Link className="cta" href="/publish-feed.txt">
            mo text feed
          </Link>
          <Link className="cta" href="/editor">
            quay lai editor
          </Link>
        </div>
      </div>

      {published.length === 0 ? (
        <p>Chua co URL nao o trang thai published.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>URL</th>
              <th>Week</th>
              <th>Date</th>
              <th>Keyword</th>
              <th>Open</th>
            </tr>
          </thead>
          <tbody>
            {published.map((r) => (
              <tr key={r.target_url}>
                <td>{`${BASE}${r.target_url}`}</td>
                <td>{r.week}</td>
                <td>{r.publish_date}</td>
                <td>{r.keyword}</td>
                <td>
                  <Link href={r.target_url}>open page</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
