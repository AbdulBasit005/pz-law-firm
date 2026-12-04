import type { MetadataRoute } from "next";
import { FIRM_INFO } from "@/content/firm";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = FIRM_INFO.siteUrl.replace(/\/$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
