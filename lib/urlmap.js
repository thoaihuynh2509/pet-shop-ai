import fs from "fs";
import path from "path";

const CSV_PATH = path.join(process.cwd(), "execution", "url-map-p1.csv");
const CALENDAR_PATH = path.join(
  process.cwd(),
  "execution",
  "content-calendar-12-weeks.csv"
);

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

export function getUrlMap() {
  const raw = fs.readFileSync(CSV_PATH, "utf8").trim();
  const lines = raw.split("\n");
  const headers = parseCsvLine(lines[0]);
  const base = lines.slice(1).map((line) => {
    const vals = parseCsvLine(line);
    const row = {};
    headers.forEach((h, idx) => {
      row[h] = vals[idx] || "";
    });
    return row;
  });
  const known = new Set(base.map((r) => r.url));
  const calRows = getCalendarMap();
  const extra = calRows
    .filter((r) => !known.has(r.target_url))
    .map((r) => {
      const parts = r.target_url.split("/").filter(Boolean);
      const silo = parts[0] || "misc";
      return {
        keyword: r.keyword,
        intent: r.intent || "informational",
        silo,
        url: r.target_url,
        page_type: r.content_type || "guide",
        priority_tier: "P2",
        primary_cta: r.cta_target ? r.cta_target.replaceAll("/", "") : "xem-chi-tiet"
      };
    });
  return [...base, ...extra];
}

export function findEntryByPath(urlPath) {
  return getUrlMap().find((row) => row.url === urlPath) || null;
}

export function groupBySilo() {
  const rows = getUrlMap();
  return rows.reduce((acc, row) => {
    const key = row.silo;
    if (!acc[key]) acc[key] = [];
    acc[key].push(row);
    return acc;
  }, {});
}

export function getCalendarMap() {
  const raw = fs.readFileSync(CALENDAR_PATH, "utf8").trim();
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

export function findCalendarByUrl(urlPath) {
  return getCalendarMap().find((row) => row.target_url === urlPath) || null;
}
