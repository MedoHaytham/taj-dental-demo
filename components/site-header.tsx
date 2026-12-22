import Link from "next/link";
import { clinic, telHref } from "@/data/clinic";
import { PhoneIcon, ToothIcon } from "./icons";

export type NavKey = "home" | "services" | "about" | "contact";

export const navLinks: { key: NavKey; href: string; label: string }[] = [
  { key: "home", href: "/", label: "الرئيسية" },
  { key: "services", href: "/services", label: "الخدمات" },
  { key: "about", href: "/about", label: "عن العيادة" },
  { key: "contact", href: "/contact", label: "تواصل" },
];

/**
 * الهيدر ثابت ومبني على السيرفر: القسم الحالي بيتبعت من كل صفحة،
 * فمفيش أي جافاسكريبت في المتصفح.
 */
export function SiteHeader({ active }: { active?: NavKey }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-porcelain/95 backdrop-blur">
      <div className="wrap">
        <div className="flex h-16 items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-sign text-gold">
              <ToothIcon className="size-5" />
            </span>
            <span className="text-base font-extrabold md:text-lg">{clinic.name}</span>
          </Link>

          <a
            href={telHref(clinic.phones[0].number)}
            className="btn btn-outline min-h-11 px-4 text-sm"
            aria-label={`اتصل بالعيادة على ${clinic.phones[0].number}`}
          >
            <PhoneIcon className="size-4" />
            اتصل
          </a>
        </div>

        <nav aria-label="أقسام الموقع" className="-mx-4 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0">
          <ul className="flex items-center gap-1 text-sm font-bold md:gap-2 md:text-base">
            {navLinks.map((link) => {
              const isActive = link.key === active;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={
                      isActive
                        ? "inline-flex min-h-11 items-center whitespace-nowrap rounded-t-lg border-b-[3px] border-gold bg-white px-3 font-extrabold text-sign"
                        : "inline-flex min-h-11 items-center whitespace-nowrap rounded-lg border-b-[3px] border-transparent px-3 text-ink hover:bg-white hover:text-sign focus-visible:bg-white"
                    }
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
