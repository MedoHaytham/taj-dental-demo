import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { Location } from "@/components/location";
import { OpeningHours } from "@/components/opening-hours";
import { Services } from "@/components/services";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StickyWhatsApp } from "@/components/sticky-whatsapp";
import { clinic, fullAddress, mapsHref, whatsappHref } from "@/data/clinic";

/** بيانات منظمة لمحركات البحث، مبنية من نفس ملف البيانات */
function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: clinic.name,
    description: `${clinic.name} في ${clinic.area} - ${clinic.doctor.name}`,
    telephone: clinic.phones.map((phone) => phone.number),
    address: {
      "@type": "PostalAddress",
      streetAddress: fullAddress(clinic),
      addressLocality: clinic.city,
      addressCountry: "EG",
      postalCode: clinic.address.postalCode,
    },
    employee: {
      "@type": "Person",
      name: clinic.doctor.name,
      jobTitle: clinic.doctor.title,
    },
    openingHoursSpecification: clinic.hours
      .filter((row) => !row.closed)
      .map((row) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: row.day,
        opens: row.opens,
        closes: row.closes,
      })),
    hasMap: mapsHref(clinic),
    sameAs: [whatsappHref(clinic)],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function Page() {
  return (
    <>
      <StructuredData />
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <OpeningHours />
        <Location />
        <Contact />
      </main>
      <SiteFooter />
      <StickyWhatsApp />
    </>
  );
}

