import { clinic, telHref } from "@/data/clinic";
import { PhoneIcon, ToothIcon } from "@/components/icons";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white">
      <div className="wrap flex min-h-16 items-center justify-between gap-3">
        <a href="#top" className="flex min-h-11 min-w-0 items-center gap-2 font-extrabold text-sign">
          <ToothIcon className="size-7 shrink-0" />
          <span className="text-[0.95rem] leading-snug sm:text-lg">{clinic.name}</span>
        </a>
        <a

          href={telHref(clinic.phones[0].number)}
          className="btn btn-outline !min-h-11 shrink-0 !px-3.5 text-[0.95rem]"
        >
          <PhoneIcon className="size-5" />
          اتصل
        </a>
      </div>
    </header>
  );
}

