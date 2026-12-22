import type { MetadataRoute } from "next";

/** ملف ثابت، لازم force-static مع output: export */
export const dynamic = "force-static";

/**
 * نسخة تجريبية غير منشورة: الزحف مسموح عمدًا عشان جوجل تقرأ هيدر
 * noindex ووسم الميتا وتشيل الصفحات من نتايج البحث.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
  };
}
