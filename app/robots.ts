import type { MetadataRoute } from "next";

/** ملف ثابت، لازم force-static مع output: export */
export const dynamic = "force-static";

/** نسخة تجريبية غير منشورة: ممنوع الزحف تمامًا لحد ما العيادة توافق. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
