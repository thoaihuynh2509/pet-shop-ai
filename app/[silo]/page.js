import Link from "next/link";
import { groupBySilo } from "@/lib/urlmap";
import { notFound } from "next/navigation";
import { loadDraftByUrl, qualityReport, renderBlocks } from "@/lib/content";

export function generateStaticParams() {
  const data = groupBySilo();
  return Object.keys(data).map((silo) => ({ silo }));
}

export default async function SiloPage({ params }) {
  const { silo } = await params;
  const data = groupBySilo();
  const rows = data[silo];
  if (!rows) notFound();
  const urlPath = `/${silo}/`;
  const draft = loadDraftByUrl(urlPath);
  const blocks = draft ? renderBlocks(draft.body) : [];
  const quality = qualityReport(urlPath);
  return (
    <main className="wrap">
      <p className="kicker">Silo</p>
      <h1>{silo}</h1>
      <p>Cac trang P1 trong silo nay.</p>
      {draft ? (
        <section className="card" style={{ marginBottom: 16 }}>
          <h2>Pillar draft</h2>
          {blocks.map((b, idx) => {
            if (b.type === "h2") return <h2 key={idx}>{b.text}</h2>;
            if (b.type === "h3") return <h3 key={idx}>{b.text}</h3>;
            if (b.type === "ul") {
              return (
                <ul key={idx}>
                  {b.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            return <p key={idx}>{b.text}</p>;
          })}
          <p>
            Quality: {quality.score}/{quality.max}
          </p>
        </section>
      ) : null}
      <table>
        <thead>
          <tr>
            <th>Keyword</th>
            <th>Intent</th>
            <th>Type</th>
            <th>Tier</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.url}>
              <td>
                <Link href={row.url}>{row.keyword}</Link>
              </td>
              <td>{row.intent}</td>
              <td>{row.page_type}</td>
              <td>{row.priority_tier}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
