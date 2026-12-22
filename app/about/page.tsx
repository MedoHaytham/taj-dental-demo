import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { BookingButtons } from "@/components/booking-buttons";
import { OpeningHours } from "@/components/opening-hours";
import { Location } from "@/components/location";
import { clinic, ogImage } from "@/data/clinic";

export const metadata: Metadata = {
  title: { absolute: `عن العيادة | ${clinic.name} في ${clinic.area}` },
  description: `تعرّف على ${clinic.name} في ${clinic.area}: ${clinic.doctor.name}، ${clinic.doctor.title}، والعنوان ومواعيد العمل.`,
  alternates: { canonical: "/about" },
  openGraph: {
    images: [ogImage],
    title: `عن العيادة | ${clinic.name}`,
    description: `${clinic.doctor.name} — ${clinic.doctor.title}. ${clinic.address.street}، ${clinic.address.area}.`,
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <PageShell active="about">
      <Breadcrumbs items={[{ label: "عن العيادة" }]} />

      <div className="wrap pt-6 pb-12 md:pb-16">
        <h1 className="text-[2rem] leading-tight font-black text-sign md:text-5xl">
          عن {clinic.name}
        </h1>
        <p className="mt-3 max-w-prose text-lg">
          {clinic.name} عيادة أسنان في {clinic.area}، {clinic.city}. العيادة بتقدم الكشف والعلاج
          والتركيبات والتقويم، والمواعيد من بعد العصر لحد بالليل عشان تناسب اللي بيشتغل.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <section aria-labelledby="doctor-title" className="rounded-lg bg-white p-5 md:p-6">
            <h2 id="doctor-title" className="section-title">
              الدكتور
            </h2>
            <p className="mt-2 text-2xl font-extrabold text-sign">{clinic.doctor.name}</p>
            <p className="text-base">{clinic.doctor.title}</p>
          </section>

          <section aria-labelledby="clinic-info-title" className="rounded-lg bg-white p-5 md:p-6">
            <h2 id="clinic-info-title" className="section-title">
              العيادة
            </h2>
            <ul className="mt-2 space-y-2 text-base">
              <li>
                العنوان: {clinic.address.street}، {clinic.address.landmark}، {clinic.address.building}،{" "}
                {clinic.address.area}، {clinic.address.city} {clinic.address.postalCode}
              </li>
              <li>المواعيد: من 4:00 م لـ 11:00 م، الجمعة مغلق</li>
              <li>
                <Link href="/contact" className="text-sign underline underline-offset-4">
                  أرقام التليفون والواتساب
                </Link>
              </li>
            </ul>
          </section>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <Location />
          <OpeningHours />
        </div>

        <div className="mt-10 max-w-sm">
          <BookingButtons />
        </div>
      </div>
    </PageShell>
  );
}
