import { clinic, fullAddress, mapsHref, siteUrl, whatsappHref } from "@/data/clinic";

/** بيانات العيادة المنظمة، مرة واحدة في الموقع كله وتت referenced من باقي الصفحات */
export function DentistSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${siteUrl}/#clinic`,
    name: clinic.name,
    url: siteUrl,
    description: `${clinic.name} في ${clinic.area} — ${clinic.doctor.name}`,
    telephone: clinic.phones.map((phone) => phone.number),
    image: `${siteUrl}/og.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: fullAddress(clinic),
      addressLocality: clinic.city,
      addressRegion: clinic.city,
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
