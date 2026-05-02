import { NextResponse } from "next/server";
import { getCalendarMap } from "@/lib/urlmap";
import { qualityReport } from "@/lib/content";
import { setPublishStatus } from "@/lib/publish-state";

const ALLOWED = new Set(["draft", "ready", "published"]);

export async function POST(req) {
  const body = await req.json();
  const status = body?.status;
  const week = body?.week || "all";
  const onlyNeedsWork = Boolean(body?.onlyNeedsWork);
  if (!ALLOWED.has(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  let rows = getCalendarMap();
  if (week !== "all") {
    rows = rows.filter((r) => r.week === String(week));
  }
  if (onlyNeedsWork) {
    rows = rows.filter((r) => {
      const q = qualityReport(r.target_url);
      return q.score < q.max;
    });
  }

  let updated = 0;
  let blocked = 0;
  const details = [];

  for (const row of rows) {
    const url = row.target_url;
    const q = qualityReport(url);
    if (status === "published" && q.score < q.max) {
      blocked += 1;
      details.push({
        url,
        result: "blocked",
        reason: `quality ${q.score}/${q.max}`
      });
      continue;
    }
    setPublishStatus(url, status);
    updated += 1;
    details.push({ url, result: "updated", status });
  }

  return NextResponse.json({
    ok: true,
    week,
    status,
    total: rows.length,
    updated,
    blocked,
    details
  });
}
