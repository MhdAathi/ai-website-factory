import type { MetadataRoute } from "next";
import { footerLinks, siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...footerLinks.map((link) => link.href)];
  return paths.map((path) => ({ url: new URL(path, siteConfig.url).toString() }));
}
