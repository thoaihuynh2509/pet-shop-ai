import { getUrlMap } from "@/lib/urlmap";
import { BLOG_POSTS } from "@/lib/blog-data";

const BASE = "https://petcarevietnam.vn";

export default function sitemap() {
  const now = new Date();
  const core = [
    "/",
    "/shop/",
    "/shop/accessories/",
    "/shop/accessories/may-loc-nuoc-tu-dong/",
    "/services/",
    "/pet-profiles/",
    "/advice/",
    "/guides/",
    "/blog/",
    "/review/",
    "/san-pham/",
    "/editor/",
    "/publish/"
  ];
  const dynamic = getUrlMap().map((r) => r.url);
  const blogDynamic = BLOG_POSTS.map((post) => `/blog/${post.id}`);
  const all = [...new Set([...core, ...dynamic, ...blogDynamic])];
  return all.map((url) => ({
    url: `${BASE}${url}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: url === "/" ? 1 : 0.7
  }));
}
