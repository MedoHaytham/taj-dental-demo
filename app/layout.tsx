import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import { DentistSchema } from "@/components/dentist-schema";
import { SiteFooter } from "@/components/site-footer";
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
  // نسخة تجريبية: مش عايزينها تظهر في جوجل خالص، والرابط شغال لأي حد معاه.
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#12386b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body>
        <DentistSchema />
        {children}
        <SiteFooter />
        <StickyWhatsApp />
      </body>
    </html>
  );
}
