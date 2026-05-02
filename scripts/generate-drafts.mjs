import fs from "fs";
import path from "path";

const root = process.cwd();
const urlMapPath = path.join(root, "execution", "url-map-p1.csv");
const calPath = path.join(root, "execution", "content-calendar-12-weeks.csv");
const outRoot = path.join(root, "content", "p1");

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

function outlineByIntent(intent) {
  if (intent === "informational") {
    return [
      "Van de thuong gap va dau hieu nhan biet",
      "Cach xu ly tung buoc cho nguoi moi",
      "Loi hay gap va cach tranh",
      "Khi nao can gap bac si thu y"
    ];
  }
  if (intent === "commercial investigation") {
    return [
      "Tieu chi chon san pham",
      "So sanh uu va nhuoc diem",
      "Goi y theo ngan sach",
      "Ket luan nen mua cho truong hop nao"
    ];
  }
  return [
    "San pham phu hop voi nhu cau nao",
    "Bang gia va lua chon pho bien",
    "Cach su dung dung de tranh loi",
    "Goi y mua nhanh theo ngan sach"
  ];
}

function toDraft(row, calendar) {
  const outline = outlineByIntent(row.intent);
  return [
    `TITLE: ${row.keyword}`,
    `KEYWORD: ${row.keyword}`,
    `INTENT: ${row.intent}`,
    `SILO: ${row.silo}`,
    `PAGE_TYPE: ${row.page_type}`,
    `PRIORITY: ${row.priority_tier}`,
    `PRIMARY_CTA: ${row.primary_cta}`,
    `PUBLISH_WEEK: ${calendar?.week || ""}`,
    `PUBLISH_DATE: ${calendar?.publish_date || ""}`,
    "",
    "## Muc tieu bai viet",
    `Bai viet nay nham tra loi dung nhu cau tim kiem: "${row.keyword}" va dieu huong ve CTA: "${row.primary_cta}".`,
    "",
    "## Outline",
    ...outline.map((x) => `- ${x}`),
    "",
    "## Internal links bat buoc",
    `- 1 link ve pillar /${row.silo}/`,
    "- 2 links sang bai lien quan cung silo",
    "- 1-2 links sang /review/ hoac /san-pham/",
    "- 1 link sang trang co intent khac de tao bridge funnel",
    "- 1 link toi bai co trust gate neu co yeu to suc khoe",
    "",
    "## FAQ de chen schema",
    "- Cau hoi 1: Nguoi moi nuoi thuong hoi gi ve chu de nay?",
    "- Cau hoi 2: Truong hop nao nen uu tien mua ngay?",
    "- Cau hoi 3: Khi nao can tham khao y kien bac si thu y?",
    "- Cau hoi 4: Loi pho bien nhat nguoi moi hay mac la gi?",
    "",
    "## CTA block",
    `Xem ngay: ${row.primary_cta}`
  ].join("\n");
}

function toPillarDraft(row) {
  return [
    `TITLE: ${row.keyword}`,
    `KEYWORD: ${row.keyword}`,
    `INTENT: ${row.intent}`,
    "SILO: pillar",
    `PAGE_TYPE: ${row.content_type}`,
    "PRIORITY: P1",
    "PRIMARY_CTA: xem-san-pham-va-review",
    `PUBLISH_WEEK: ${row.week}`,
    `PUBLISH_DATE: ${row.publish_date}`,
    "",
    "## Muc tieu bai pillar",
    `Trang pillar cho chu de: "${row.keyword}", dieu huong traffic sang cac bai P1 trong cung silo va cac trang money page.`,
    "",
    "## Outline",
    "- Tong quan van de nguoi nuoi thuong gap",
    "- Dieu huong theo nhom bai viet lien quan",
    "- Bai noi bat nen doc truoc",
    "- San pham/review de tham khao ngay",
    "",
    "## Internal links bat buoc",
    "- Link toi 5 bai guide chinh trong silo",
    "- Link toi 3 bai comparison/review trong silo",
    "- Link /san-pham/ va /review/",
    "- Link toi bai cho nguoi moi nuoi",
    "- Link toi bai co trust gate cao (neu co)",
    "",
    "## FAQ de chen schema",
    "- Chu de nay nen bat dau tu dau?",
    "- Loi hay gap cua nguoi moi nuoi?",
    "- Khi nao nen uu tien mua san pham ho tro?",
    "- Nhom bai nao nen doc tiep theo?",
    "",
    "## CTA block",
    "Xem ngay danh sach bai noi bat va san pham de xuat"
  ].join("\n");
}

const urlRows = readCsv(urlMapPath);
const calRows = readCsv(calPath);

fs.mkdirSync(outRoot, { recursive: true });

let count = 0;
const generated = new Set();
for (const row of urlRows) {
  const parts = row.url.split("/").filter(Boolean);
  const silo = parts[0];
  const slug = parts[1];
  if (!slug) continue;
  const outDir = path.join(outRoot, silo);
  fs.mkdirSync(outDir, { recursive: true });
  const cal = calRows.find((x) => x.target_url === row.url) || null;
  const outFile = path.join(outDir, `${slug}.md`);
  fs.writeFileSync(outFile, toDraft(row, cal), "utf8");
  generated.add(row.url);
  count += 1;
}

for (const row of calRows) {
  if (generated.has(row.target_url)) continue;
  const parts = row.target_url.split("/").filter(Boolean);
  if (parts.length < 2) continue;
  const silo = parts[0];
  const slug = parts[1];
  const outDir = path.join(outRoot, silo);
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, `${slug}.md`);
  const synthetic = {
    keyword: row.keyword,
    intent: row.intent || "informational",
    silo,
    page_type: row.content_type || "guide",
    priority_tier: "P2",
    primary_cta: (row.cta_target || "xem-chi-tiet").replaceAll("/", "")
  };
  fs.writeFileSync(outFile, toDraft(synthetic, row), "utf8");
  generated.add(row.target_url);
  count += 1;
}

const pillarRows = calRows.filter((r) => r.content_type === "pillar");
for (const row of pillarRows) {
  const parts = row.target_url.split("/").filter(Boolean);
  const silo = parts[0];
  const outDir = path.join(outRoot, "_pillar");
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, `${silo}.md`);
  fs.writeFileSync(outFile, toPillarDraft(row), "utf8");
}

console.log(`generated ${count} drafts in content/p1`);
