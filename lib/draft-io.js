import fs from "fs";
import path from "path";

const CONTENT_ROOT = path.join(process.cwd(), "content", "p1");
const VERSION_ROOT = path.join(process.cwd(), "content", "versions");

function cleanPart(part) {
  return String(part || "").replace(/[^a-z0-9-]/gi, "");
}

export function draftPathFromUrl(urlPath) {
  const parts = String(urlPath || "").split("/").filter(Boolean);
  const silo = cleanPart(parts[0]);
  const slug = cleanPart(parts[1]);
  if (!silo) return null;
  if (!slug) {
    return path.join(CONTENT_ROOT, "_pillar", `${silo}.md`);
  }
  return path.join(CONTENT_ROOT, silo, `${slug}.md`);
}

export function readDraft(urlPath) {
  const p = draftPathFromUrl(urlPath);
  if (!p || !fs.existsSync(p)) return null;
  return fs.readFileSync(p, "utf8");
}

export function writeDraft(urlPath, content) {
  const p = draftPathFromUrl(urlPath);
  if (!p) return null;
  fs.mkdirSync(path.dirname(p), { recursive: true });
  if (fs.existsSync(p)) {
    backupDraft(urlPath);
  }
  fs.writeFileSync(p, String(content || ""), "utf8");
  return p;
}

function versionDir(urlPath) {
  const parts = String(urlPath || "").split("/").filter(Boolean);
  const silo = cleanPart(parts[0]);
  const slug = cleanPart(parts[1]) || "_pillar";
  if (!silo) return null;
  return path.join(VERSION_ROOT, silo, slug);
}

export function backupDraft(urlPath) {
  const src = draftPathFromUrl(urlPath);
  const vdir = versionDir(urlPath);
  if (!src || !vdir || !fs.existsSync(src)) return null;
  fs.mkdirSync(vdir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const out = path.join(vdir, `${stamp}.md`);
  fs.copyFileSync(src, out);
  return out;
}

export function listVersions(urlPath) {
  const vdir = versionDir(urlPath);
  if (!vdir || !fs.existsSync(vdir)) return [];
  return fs
    .readdirSync(vdir)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .reverse()
    .map((f) => ({
      id: f,
      path: path.join(vdir, f)
    }));
}

export function readVersion(urlPath, versionId) {
  const vdir = versionDir(urlPath);
  if (!vdir) return null;
  const safe = String(versionId || "").replace(/[^a-zA-Z0-9_.-]/g, "");
  const full = path.join(vdir, safe);
  if (!fs.existsSync(full)) return null;
  return fs.readFileSync(full, "utf8");
}
