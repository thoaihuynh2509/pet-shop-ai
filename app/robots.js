export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/editor"]
    },
    sitemap: "https://petcarevietnam.vn/sitemap.xml"
  };
}
