import fs from "fs";
import path from "path";

function draftPathFromUrl(urlPath) {
  const parts = urlPath.split("/").filter(Boolean);
  const silo = parts[0];
  const slug = parts[1];
  if (!slug) {
    return path.join(process.cwd(), "content", "p1", "_pillar", `${silo}.md`);
  }
  return path.join(process.cwd(), "content", "p1", silo, `${slug}.md`);
}

export function loadDraftByUrl(urlPath) {
  const filePath = draftPathFromUrl(urlPath);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const lines = raw.split("\n");
  const meta = {};
  let bodyStart = 0;
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (!line.trim()) {
      bodyStart = i + 1;
      break;
    }
    const idx = line.indexOf(":");
    if (idx > 0) {
      const k = line.slice(0, idx).trim();
      const v = line.slice(idx + 1).trim();
      meta[k] = v;
    }
  }
  return {
    meta,
    body: lines.slice(bodyStart)
  };
}

export function renderBlocks(lines) {
  const blocks = [];
  let list = [];
  const flushList = () => {
    if (!list.length) return;
    blocks.push({ type: "ul", items: list });
    list = [];
  };

  for (const line of lines) {
    if (!line.trim()) {
      flushList();
      continue;
    }
    if (line.startsWith("## ")) {
      flushList();
      blocks.push({ type: "h2", text: line.replace("## ", "") });
      continue;
    }
    if (line.startsWith("### ")) {
      flushList();
      blocks.push({ type: "h3", text: line.replace("### ", "") });
      continue;
    }
    if (line.startsWith("- ")) {
      list.push(line.replace("- ", ""));
      continue;
    }
    flushList();
    blocks.push({ type: "p", text: line });
  }
  flushList();
  return blocks;
}

function normalize(text) {
  return text.toLowerCase().trim();
}

function isInternalSectionHeading(text) {
  const value = normalize(text);
  return [
    "muc tieu bai viet",
    "outline",
    "internal links bat buoc",
    "faq de chen schema",
    "cta block"
  ].includes(value);
}

export function getPublicArticleContent(lines) {
  const blocks = renderBlocks(lines);
  const lead = [];
  const sections = [];
  const internalSections = {};
  let currentSection = null;

  for (const block of blocks) {
    if (block.type === "h2") {
      if (isInternalSectionHeading(block.text)) {
        currentSection = { hidden: true, title: block.text, blocks: [] };
        internalSections[normalize(block.text)] = currentSection;
        continue;
      }
      currentSection = { hidden: false, title: block.text, blocks: [] };
      sections.push(currentSection);
      continue;
    }

    if (!currentSection) {
      if (block.type === "p") lead.push(block.text);
      continue;
    }

    if (!currentSection.hidden) {
      currentSection.blocks.push(block);
    }
  }

  return {
    lead,
    sections: sections.filter((section) => section.blocks.length > 0),
    internalSections
  };
}

export function hasDraftByUrl(urlPath) {
  return fs.existsSync(draftPathFromUrl(urlPath));
}

export function qualityReport(urlPath) {
  const draft = loadDraftByUrl(urlPath);
  if (!draft) {
    return {
      score: 0,
      max: 6,
      items: [
        { label: "Draft file exists", pass: false },
        { label: "Has at least 3 H2 sections", pass: false },
        { label: "Has FAQ section", pass: false },
        { label: "Has internal links section", pass: false },
        { label: "Has CTA block section", pass: false },
        { label: "Has at least 12 list bullets", pass: false }
      ]
    };
  }

  const lines = draft.body;
  const h2Count = lines.filter((l) => l.startsWith("## ")).length;
  const hasFaq = lines.some((l) => l.toLowerCase().includes("faq"));
  const hasInternal = lines.some((l) =>
    l.toLowerCase().includes("internal links bat buoc")
  );
  const hasCta = lines.some((l) => l.toLowerCase().includes("cta block"));
  const bulletCount = lines.filter((l) => l.startsWith("- ")).length;

  const items = [
    { label: "Draft file exists", pass: true },
    { label: "Has at least 3 H2 sections", pass: h2Count >= 3 },
    { label: "Has FAQ section", pass: hasFaq },
    { label: "Has internal links section", pass: hasInternal },
    { label: "Has CTA block section", pass: hasCta },
    { label: "Has at least 12 list bullets", pass: bulletCount >= 12 }
  ];

  const score = items.filter((i) => i.pass).length;
  return { score, max: items.length, items };
}
