import type { MetadataRoute } from "next";
import { clinic, siteUrl } from "@/data/clinic";

/** ملف ثابت، لازم force-static مع output: export */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/services/`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/about/`, lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: `${siteUrl}/contact/`, lastModified, changeFrequency: "yearly", priority: 0.8 },
  ];

  const services: MetadataRoute.Sitemap = clinic.services.map((service) => ({
    url: `${siteUrl}/services/${service.slug}/`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...pages, ...services];
}
