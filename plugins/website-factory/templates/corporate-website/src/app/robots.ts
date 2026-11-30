import type { MetadataRoute } from "next";
import { isIndexable, siteConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (!isIndexable) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: new URL("/sitemap.xml", siteConfig.url).toString() };
}
