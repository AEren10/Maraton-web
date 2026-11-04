import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/rota"] },
      {
        userAgent: [
          "Googlebot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "Claude-SearchBot",
          "Claude-User",
          "PerplexityBot",
          "Applebot",
        ],
        allow: "/",
        disallow: ["/api/", "/rota"],
      },
    ],
    sitemap: "https://maratonapp.com/sitemap.xml",
  };
}
