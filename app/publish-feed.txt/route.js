import { getCalendarMap } from "@/lib/urlmap";
import { getPublishStatus } from "@/lib/publish-state";

const BASE = "https://petcarevietnam.vn";

export async function GET() {
  const rows = getCalendarMap();
  const publishedUrls = rows
    .filter((r) => getPublishStatus(r.target_url) === "published")
    .map((r) => `${BASE}${r.target_url}`)
    .sort((a, b) => a.localeCompare(b));

  const body = publishedUrls.join("\n");
  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8"
    }
  });
}
