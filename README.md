# عيادة تاج لطب الأسنان — صفحة واحدة

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4، عربي RTL، موبايل أولًا، بدون أي JavaScript في المتصفح.

## التشغيل

```bash
npm install
npm run dev
npm run build && npm start
```

## إعادة استخدامه لعيادة تانية

كل بيانات العيادة في `data/clinic.ts`. غيّر الاسم، الدكتور، العنوان، الأرقام، رقم الواتساب،
المواعيد والخدمات — والموقع كله يتحدث، بما في ذلك روابط الواتساب والخريطة وبيانات
محركات البحث (JSON-LD في `app/page.tsx`).

## الملفات

- `data/clinic.ts` — مصدر البيانات الوحيد + دوال `telHref`, `whatsappHref`, `mapsHref`, `fullAddress`, `formatTime`
- `app/layout.tsx` — الخط (Cairo)، الميتا، `lang="ar" dir="rtl"`
- `app/page.tsx` — تجميع الأقسام + JSON-LD
- `app/globals.css` — ألوان الهوية كـ Tailwind tokens
- `components/` — الهيدر، الهيرو، الخدمات، المواعيد، العنوان، التواصل، الفوتر، زر الواتساب الثابت

## النشر

Vercel: اربط الريبو واختار Next.js preset، بدون أي متغيرات بيئة.
