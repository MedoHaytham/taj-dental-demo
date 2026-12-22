import Link from "next/link";
import { clinic, telHref } from "@/data/clinic";
import { navLinks } from "./site-header";

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-sign pt-10 pb-28 text-white md:pb-10">
      <div className="wrap grid gap-8 md:grid-cols-3">
        <div>
          <p className="text-xl font-extrabold">{clinic.name}</p>
          <p className="mt-1 text-base text-white/90">
            {clinic.doctor.name} — {clinic.doctor.title}
          </p>
          <p className="mt-3 text-base text-white/90">
            {clinic.address.street}، {clinic.address.building}، {clinic.address.area}، {clinic.address.city}
          </p>
        </div>

        <nav aria-label="روابط الموقع">
          <p className="text-base font-extrabold">الصفحات</p>
          <ul className="mt-2 space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-9 items-center text-base text-white/90 hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-base font-extrabold">الخدمات</p>
          <ul className="mt-2 space-y-1">
            {clinic.services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex min-h-9 items-center text-base text-white/90 hover:text-gold"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-base">
            <a href={telHref(clinic.phones[0].number)} className="underline underline-offset-4">
              <bdi dir="ltr">{clinic.phones[0].number}</bdi>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
