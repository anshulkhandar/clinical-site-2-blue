import type { MetadataRoute } from "next";
import { getSiteData } from "@/lib/data/clinic-data";

export default function robots(): MetadataRoute.Robots {
  const base = getSiteData().siteUrl;
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${base}/sitemap.xml`,
  };
}

