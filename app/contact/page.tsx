import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Contact } from "@/components/contact";
import { Location } from "@/components/location";
import { OpeningHours } from "@/components/opening-hours";
import { clinic, ogImage } from "@/data/clinic";

export const metadata: Metadata = {
  title: { absolute: `تواصل وحجز | ${clinic.name} في ${clinic.area}` },
  description: `أرقام ${clinic.name} وواتساب الحجز والعنوان في ${clinic.area} ومواعيد العمل: ${clinic.phones[0].number}.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    images: [ogImage],
    title: `تواصل وحجز | ${clinic.name}`,
    description: `${clinic.phones[0].number} — ${clinic.address.street}، ${clinic.address.area}.`,
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "تواصل" }]} />

      <div className="wrap pt-6 pb-12 md:pb-16">
        <h1 className="text-[2rem] leading-tight font-black text-sign md:text-5xl">تواصل واحجز ميعادك</h1>
        <p className="mt-3 max-w-prose text-lg">
          اتصل بينا أو ابعتلنا على واتساب، والعيادة في {clinic.area}، {clinic.city}.
        </p>

        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <Contact />
          <Location />
        </div>

        <div className="mt-12 border-t border-line pt-8">
          <OpeningHours />
        </div>
      </div>
    </>
  );
}
