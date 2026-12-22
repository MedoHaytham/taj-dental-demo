import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StickyWhatsApp } from "@/components/sticky-whatsapp";
import { clinic, fullAddress, mapsHref, siteUrl, whatsappHref } from "@/data/clinic";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${clinic.name} | أسنان في ${clinic.area}`,
    template: `%s | ${clinic.name}`,
  },
  description: `${clinic.name} في ${clinic.area}، ${clinic.city} — ${clinic.doctor.name}، ${clinic.doctor.title}. كشف وحشو وتقويم وتبييض وتنظيف، وحجز على واتساب.`,
  applicationName: clinic.name,
  openGraph: {
    type: "website",
    locale: "ar_EG",
    siteName: clinic.name,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: clinic.name }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#12386b",
  width: "device-width",
  initialScale: 1,
};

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body>
        <DentistSchema />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <StickyWhatsApp />
      </body>
    </html>
  );
}
