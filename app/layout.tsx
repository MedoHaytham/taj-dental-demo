import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import { clinic } from "@/data/clinic";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  title: `${clinic.name} | ${clinic.area}`,
  description: `${clinic.name} في ${clinic.area} - ${clinic.doctor.name}، ${clinic.doctor.title}. حجز على واتساب ومواعيد العمل والعنوان.`,
  keywords: ["عيادة أسنان", clinic.area, clinic.city, "تقويم أسنان", "تبييض أسنان"],
  openGraph: {
    type: "website",
    locale: "ar_EG",
    title: `${clinic.name} | ${clinic.area}`,
    description: `${clinic.doctor.name} - ${clinic.doctor.title}. حجز على واتساب.`,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#12386b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body>{children}</body>
    </html>
  );
}
