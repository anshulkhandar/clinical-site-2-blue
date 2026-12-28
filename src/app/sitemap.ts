import type { MetadataRoute } from "next";
import {
  getArticlesData,
  getConditionsData,
  getSiteData,
} from "@/lib/data/clinic-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteData().siteUrl;
  const staticRoutes = [
    "",
    "/about",
    "/book",
    "/services",
    "/pricing",
    "/conditions",
    "/articles",
    "/contact",
    "/privacy",
    "/disclaimer",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date("2026-12-28"),
  }));

  const conditionRoutes = getConditionsData().map((c) => ({
    url: `${base}/conditions/${c.slug}`,
    lastModified: new Date("2026-12-28"),
  }));

  const articleRoutes = getArticlesData().map((a) => ({
    url: `${base}/articles/${a.slug}`,
    lastModified: new Date("2026-12-28"),
  }));

  return [...staticRoutes, ...conditionRoutes, ...articleRoutes];
}

