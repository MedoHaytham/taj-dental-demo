import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { BookingButtons } from "@/components/booking-buttons";
import { serviceIcons } from "@/components/icons";
import { clinic, ogImage } from "@/data/clinic";

export const metadata: Metadata = {
  title: { absolute: `خدمات أسنان في ${clinic.area}: تقويم، حشو، تبييض وتركيبات` },
  description: `خدمات ${clinic.name} في ${clinic.area}: تقويم أسنان، حشو تجميلي، تركيبات زيركون، تبييض ليزر، تنظيف جير وتركيبات للأسنان المفقودة.`,
  alternates: { canonical: "/services" },
  openGraph: {
    images: [ogImage],
    title: `خدمات أسنان في ${clinic.area}`,
    description: "تقويم، حشو تجميلي، تركيبات زيركون، تبييض ليزر، تنظيف جير وتركيبات.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <PageShell active="services">
      <Breadcrumbs items={[{ label: "الخدمات" }]} />

      <div className="wrap pt-6 pb-12 md:pb-16">
        <h1 className="text-[2rem] leading-tight font-black text-sign md:text-5xl">خدمات العيادة</h1>
        <p className="mt-3 max-w-prose text-lg">
          الخدمات اللي بتقدمها {clinic.name} في {clinic.area}. كل خدمة ليها صفحة فيها التفاصيل ولمين تناسب
          وبيحصل إيه في الزيارة.
        </p>

        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {clinic.services.map((service) => {
            const Icon = serviceIcons[service.icon];
            return (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="flex h-full items-start gap-4 rounded-lg border border-line bg-white p-5 hover:border-sign"
                >
                  <Icon className="mt-1 size-8 shrink-0 text-sign" />
                  <span>
                    <span className="block text-lg font-extrabold">{service.title}</span>
                    <span className="mt-1 block text-base">{service.summary}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 max-w-sm">
          <BookingButtons />
        </div>
      </div>
    </PageShell>
  );
}
