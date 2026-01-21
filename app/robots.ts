import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/impressum", "/datenschutz", "/agb"],
    },
    sitemap: "https://svbo-kfz.de/sitemap.xml",
  };
}

