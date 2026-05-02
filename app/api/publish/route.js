import { NextResponse } from "next/server";
import { getPublishStatus, listPublishState, setPublishStatus } from "@/lib/publish-state";
import { qualityReport } from "@/lib/content";

const ALLOWED = new Set(["draft", "ready", "published"]);

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const urlPath = searchParams.get("url");
  if (!urlPath) {
    return NextResponse.json({ items: listPublishState() });
  }
  return NextResponse.json({ url: urlPath, status: getPublishStatus(urlPath) });
}

export async function POST(req) {
  const body = await req.json();
  const urlPath = body?.url;
  const status = body?.status;
  if (!urlPath || !ALLOWED.has(status)) {
    return NextResponse.json({ error: "Invalid url/status" }, { status: 400 });
  }
  const q = qualityReport(urlPath);
  if (status === "published" && q.score < q.max) {
    return NextResponse.json(
      { error: `Publish blocked: quality ${q.score}/${q.max}` },
      { status: 409 }
    );
  }
  const saved = setPublishStatus(urlPath, status);
  return NextResponse.json({ ok: true, url: urlPath, status: saved });
}
