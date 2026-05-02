import { NextResponse } from "next/server";
import {
  listVersions,
  readDraft,
  readVersion,
  writeDraft
} from "@/lib/draft-io";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const urlPath = searchParams.get("url");
  const mode = searchParams.get("mode");
  if (!urlPath) {
    return NextResponse.json({ error: "Missing url param" }, { status: 400 });
  }
  if (mode === "versions") {
    const versions = listVersions(urlPath);
    return NextResponse.json({ url: urlPath, versions });
  }
  if (mode === "version") {
    const id = searchParams.get("id");
    const content = readVersion(urlPath, id);
    if (content == null) {
      return NextResponse.json({ error: "Version not found" }, { status: 404 });
    }
    return NextResponse.json({ url: urlPath, id, content });
  }
  const content = readDraft(urlPath);
  if (content == null) {
    return NextResponse.json({ error: "Draft not found" }, { status: 404 });
  }
  return NextResponse.json({ url: urlPath, content });
}

export async function POST(req) {
  const body = await req.json();
  const urlPath = body?.url;
  const content = body?.content;
  const action = body?.action || "save";
  if (!urlPath) {
    return NextResponse.json({ error: "Missing url" }, { status: 400 });
  }
  if (action === "restore") {
    const id = body?.id;
    const versionContent = readVersion(urlPath, id);
    if (versionContent == null) {
      return NextResponse.json({ error: "Version not found" }, { status: 404 });
    }
    const savedPath = writeDraft(urlPath, versionContent);
    return NextResponse.json({ ok: true, path: savedPath, restored: id });
  }
  const savedPath = writeDraft(urlPath, content);
  if (!savedPath) {
    return NextResponse.json({ error: "Invalid url" }, { status: 400 });
  }
  return NextResponse.json({ ok: true, path: savedPath });
}
