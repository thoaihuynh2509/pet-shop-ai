const GOOGLE_NEWS_ENDPOINT = "https://news.google.com/rss/search";

function stripCdata(input) {
  return input.replace("<![CDATA[", "").replace("]]>", "").trim();
}

function decodeEntities(input) {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function readTag(block, tag) {
  const match = block.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, "i"));
  if (!match) return "";
  return decodeEntities(stripCdata(match[1]));
}

function readMediaImage(block) {
  const media = block.match(/<media:content[^>]*url="([^"]+)"/i);
  if (media?.[1]) return media[1];
  const enclosure = block.match(/<enclosure[^>]*url="([^"]+)"/i);
  if (enclosure?.[1]) return enclosure[1];
  const imgInDescription = block.match(/<img[^>]*src="([^"]+)"/i);
  if (imgInDescription?.[1]) return imgInDescription[1];
  return "";
}

function stripHtml(input) {
  return input.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function parseRss(xmlText) {
  const itemMatches = xmlText.match(/<item>[\s\S]*?<\/item>/gi) || [];
  return itemMatches.map((item) => {
    const title = readTag(item, "title");
    const link = readTag(item, "link");
    const pubDate = readTag(item, "pubDate");
    const source = readTag(item, "source");
    const description = readTag(item, "description");
    return {
      title,
      link,
      pubDate,
      source,
      image: readMediaImage(item),
      snippet: stripHtml(description)
    };
  });
}

export async function fetchLiveNewsByKeyword(keyword, limit = 5) {
  const query = encodeURIComponent(`${keyword} chó mèo thú cưng Việt Nam`);
  const url = `${GOOGLE_NEWS_ENDPOINT}?q=${query}&hl=vi&gl=VN&ceid=VN:vi`;
  try {
    const res = await fetch(url, {
      next: { revalidate: 3600 },
      headers: { "user-agent": "petvibe-news-fetcher/1.0" }
    });
    if (!res.ok) return [];
    const xml = await res.text();
    return parseRss(xml).filter((item) => item.title && item.link).slice(0, limit);
  } catch {
    return [];
  }
}
