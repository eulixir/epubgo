import type { MetadataRoute } from "next";
import { localePaths } from "@/i18n/locales";
import { guidePaths, siteOrigin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...Object.values(localePaths), ...guidePaths].map((path) => ({ url: `${siteOrigin}${path}` }));
}
