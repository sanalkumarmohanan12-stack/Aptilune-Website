import type { MetadataRoute } from "next";

const SITE = (process.env.SITE_URL || "http://localhost:3010").replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE}/` }];
}
