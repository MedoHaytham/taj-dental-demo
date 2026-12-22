import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/clinic";

/** ملف ثابت، لازم force-static مع output: export */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
