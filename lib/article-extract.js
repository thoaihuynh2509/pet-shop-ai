function decodeEntities(input) {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function stripTags(input) {
  return decodeEntities(input.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim());
}

function getMeta(html, property) {
  const patterns = [
    new RegExp(
      `<meta[^>]+property=["']${property}["'][^>]+content=["']([^"']+)["'][^>]*>`,
      "i"
    ),
    new RegExp(
      `<meta[^>]+content=["']([^"']+)["'][^>]+property=["']${property}["'][^>]*>`,
      "i"
    )
  ];
  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match?.[1]) return decodeEntities(match[1]);
  }
  return "";
}

function pickContentBlock(html) {
  const articleMatch = html.match(/<article[\s\S]*?<\/article>/i);
  if (articleMatch) return articleMatch[0];
  const mainMatch = html.match(/<main[\s\S]*?<\/main>/i);
  if (mainMatch) return mainMatch[0];
  return html;
}

function extractParagraphs(block, limit = 12) {
  const matches = block.match(/<p[\s\S]*?<\/p>/gi) || [];
  const paragraphs = matches
    .map((p) => stripTags(p))
    .filter((text) => text.length >= 80)
    .slice(0, limit);
  return paragraphs;
}

export async function fetchArticleContent(url) {
  if (!url) return null;
  try {
    const res = await fetch(url, {
      next: { revalidate: 3600 },
      headers: {
        "user-agent": "petvibe-content-ingestor/1.0",
        accept: "text/html,application/xhtml+xml"
      }
    });
    if (!res.ok) return null;
    const html = await res.text();
    const title = getMeta(html, "og:title");
    const image = getMeta(html, "og:image");
    const block = pickContentBlock(html);
    const paragraphs = extractParagraphs(block);
    if (!paragraphs.length) return null;
    return { title, image, paragraphs };
  } catch {
    return null;
  }
}
