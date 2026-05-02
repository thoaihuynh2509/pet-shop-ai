import fs from "fs";
import path from "path";

const root = process.cwd();
const calendarPath = path.join(root, "execution", "content-calendar-12-weeks.csv");
const outPath = path.join(root, "execution", "draft-quality-report.csv");

function parseCsvLine(line) {
  const out = [];
  let curr = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
      continue;
    }
    if (ch === "," && !inQuotes) {
      out.push(curr);
      curr = "";
      continue;
    }
    curr += ch;
  }
  out.push(curr);
  return out;
}

function readCsv(filePath) {
  const raw = fs.readFileSync(filePath, "utf8").trim();
  const lines = raw.split("\n");
  const headers = parseCsvLine(lines[0]);
  return lines.slice(1).map((line) => {
    const vals = parseCsvLine(line);
    const row = {};
    headers.forEach((h, idx) => {
      row[h] = vals[idx] || "";
    });
    return row;
  });
}

function quality(urlPath) {
  const parts = urlPath.split("/").filter(Boolean);
  const silo = parts[0];
  const slug = parts[1];
  const p =
    slug
      ? path.join(root, "content", "p1", silo, `${slug}.md`)
      : path.join(root, "content", "p1", "_pillar", `${silo}.md`);
  if (!fs.existsSync(p)) {
    return { score: 0, max: 6, status: "missing-draft" };
  }
  const lines = fs.readFileSync(p, "utf8").split("\n");
  const h2 = lines.filter((l) => l.startsWith("## ")).length;
  const faq = lines.some((l) => l.toLowerCase().includes("faq"));
  const internal = lines.some((l) =>
    l.toLowerCase().includes("internal links bat buoc")
  );
  const cta = lines.some((l) => l.toLowerCase().includes("cta block"));
  const bullets = lines.filter((l) => l.startsWith("- ")).length;
  const checks = [true, h2 >= 3, faq, internal, cta, bullets >= 12];
  const score = checks.filter(Boolean).length;
  return { score, max: 6, status: score === 6 ? "ready" : "needs-work" };
}

const rows = readCsv(calendarPath);
const header =
  "week,publish_date,target_url,keyword,intent,draft_status,quality_score,quality_max\n";
const body = rows
  .map((r) => {
    const q = quality(r.target_url);
    return [
      r.week,
      r.publish_date,
      r.target_url,
      r.keyword,
      r.intent,
      q.status,
      q.score,
      q.max
    ].join(",");
  })
  .join("\n");

fs.writeFileSync(outPath, header + body + "\n", "utf8");
console.log(`wrote ${outPath}`);
