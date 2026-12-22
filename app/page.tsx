import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { BookingButtons } from "@/components/booking-buttons";
import { Hero } from "@/components/hero";
import { OpeningHours } from "@/components/opening-hours";
import { clinic, ogImage, openDaysLabel } from "@/data/clinic";
import { serviceIcons } from "@/components/icons";

export const metadata: Metadata = {
  title: { absolute: `دكتور أسنان في ${clinic.area} | ${clinic.name}` },
  description: `دكتور أسنان في ${clinic.area}، ${clinic.city}: كشف، حشو، تقويم، تركيبات زيركون، تبييض ليزر وتنظيف جير مع ${clinic.doctor.name}. احجز على واتساب أو اتصل.`,
  alternates: { canonical: "/" },
  openGraph: {
    images: [ogImage],
    title: `دكتور أسنان في ${clinic.area} | ${clinic.name}`,
    description: `${clinic.doctor.name} — ${clinic.doctor.title}. ${openDaysLabel(clinic)}.`,
    url: "/",
  },
};

export default function HomePage() {
  return (
    <PageShell active="home">
      <Hero />

      <section id="services" aria-labelledby="services-title" className="border-y border-line bg-white py-12 md:py-16">
        <div className="wrap">
          <h2 id="services-title" className="section-title">
            بنعمل إيه في العيادة
          </h2>
          <ul className="mt-4 grid md:grid-cols-2 md:gap-x-12">
            {clinic.services.map((service) => {
              const Icon = serviceIcons[service.icon];
              return (
                <li key={service.slug} className="border-b border-line">
                  <Link
                    href={`/services/${service.slug}`}
                    className="flex items-start gap-4 py-5 hover:bg-porcelain"
                  >
                    <Icon className="mt-1 size-8 shrink-0 text-sign" />
                    <span>
                      <span className="block text-lg leading-relaxed font-extrabold">{service.title}</span>
                      <span className="block text-base">{service.summary}</span>
                      <span className="mt-1 block text-sm font-bold text-sign">تفاصيل الخدمة</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 border-s-4 border-gold ps-4 font-bold">{clinic.promo}</p>
          <Link href="/services" className="btn btn-outline mt-6 w-full sm:w-auto">
            كل الخدمات
          </Link>
        </div>
      </section>

      <div className="wrap py-12 md:py-16">
        <OpeningHours />
        <div className="mt-10 rounded-lg bg-white p-5 md:p-8">
          <h2 className="section-title">احجز ميعادك</h2>
          <p className="mt-2 max-w-prose">
            الحجز المسبق أفضل عشان مانخليكش تستنى. ابعتلنا على واتساب أو اتصل بينا في مواعيد العمل.
          </p>
          <div className="mt-5 max-w-sm">
            <BookingButtons />
          </div>
        </div>
      </div>
    </PageShell>
  );
}
