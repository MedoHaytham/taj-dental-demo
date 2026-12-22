import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export default function NotFound() {
  return (
    <PageShell>
      <div className="wrap py-16 md:py-24">
        <h1 className="text-[2rem] leading-tight font-black text-sign md:text-5xl">
          الصفحة مش موجودة
        </h1>
        <p className="mt-3 max-w-prose text-lg">
          الرابط اللي فتحته مش موجود. تقدر ترجع للرئيسية أو تشوف الخدمات.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-solid min-h-11 px-5">
            الرئيسية
          </Link>
          <Link href="/services" className="btn btn-outline min-h-11 px-5">
            الخدمات
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
