import Link from "next/link";
import { getCalendarMap, findEntryByPath } from "@/lib/urlmap";
import { hasDraftByUrl, qualityReport } from "@/lib/content";
import { getPublishStatus } from "@/lib/publish-state";
import BulkActions from "./BulkActions";

function weekOptions(rows) {
  const set = new Set(rows.map((r) => r.week));
  return [...set].sort((a, b) => Number(a) - Number(b));
}

export default function EditorPage({ searchParams }) {
  const rows = getCalendarMap();
  const selectedWeek = searchParams?.week || "all";
  const onlyNeedsWork = searchParams?.status === "needs-work";
  const weeks = weekOptions(rows);
  let filtered =
    selectedWeek === "all" ? rows : rows.filter((r) => r.week === selectedWeek);
  filtered = filtered.filter((r) => {
    if (!onlyNeedsWork) return true;
    const q = qualityReport(r.target_url);
    return q.score < q.max;
  });
  const summary = rows.reduce(
    (acc, r) => {
      const q = qualityReport(r.target_url);
      if (q.score === q.max) acc.ready += 1;
      else acc.needs += 1;
      return acc;
    },
    { ready: 0, needs: 0 }
  );

  return (
    <main className="wrap">
      <p className="kicker">Content Editor</p>
      <h1>Lich content P1</h1>
      <p>Quan ly theo tuan, mo nhanh trang URL de bien tap draft.</p>

      <div className="pillars" style={{ marginBottom: 16 }}>
        <div className="card">
          <strong>Total URLs</strong>
          <p>{rows.length}</p>
        </div>
        <div className="card">
          <strong>Ready</strong>
          <p>{summary.ready}</p>
        </div>
        <div className="card">
          <strong>Needs work</strong>
          <p>{summary.needs}</p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <strong>Loc theo tuan: </strong>
        <Link className="cta" href="/editor">
          all
        </Link>
        {weeks.map((w) => (
          <Link key={w} className="cta" href={`/editor?week=${w}`}>
            week {w}
          </Link>
        ))}
        <Link className="cta" href="/editor?status=needs-work">
          needs-work
        </Link>
      </div>

      <BulkActions
        selectedWeek={selectedWeek}
        onlyNeedsWork={onlyNeedsWork}
      />
      <div style={{ margin: "12px 0" }}>
        <Link className="cta" href="/publish">
          xem publish feed
        </Link>
      </div>

      <table>
        <thead>
          <tr>
            <th>Week</th>
            <th>Date</th>
            <th>Keyword</th>
            <th>Intent</th>
            <th>Type</th>
            <th>Status</th>
            <th>Quality</th>
            <th>Publish</th>
            <th>Open</th>
            <th>Edit</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((r) => {
            const mapped = findEntryByPath(r.target_url);
            const ready = hasDraftByUrl(r.target_url);
            const quality = qualityReport(r.target_url);
            const publish = getPublishStatus(r.target_url);
            return (
              <tr key={r.target_url}>
                <td>{r.week}</td>
                <td>{r.publish_date}</td>
                <td>{r.keyword}</td>
                <td>{r.intent}</td>
                <td>{r.content_type}</td>
                <td>{ready ? "draft-ready" : "missing-draft"}</td>
                <td>
                  {quality.score}/{quality.max}
                </td>
                <td>{publish}</td>
                <td>
                  {mapped ? (
                    <Link href={r.target_url}>open page</Link>
                  ) : (
                    <span>unmapped</span>
                  )}
                </td>
                <td>
                  <Link href={`/editor/edit?url=${encodeURIComponent(r.target_url)}`}>
                    edit draft
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </main>
  );
}
