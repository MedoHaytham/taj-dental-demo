import { clinic, fullAddress, mapsHref } from "@/data/clinic";
import { PinIcon } from "@/components/icons";

export function Location() {
  return (
    <section id="location" aria-labelledby="location-title" className="border-y border-line bg-white py-12 md:py-16">
      <div className="wrap">
        <div className="max-w-xl">
          <h2 id="location-title" className="section-title">هتلاقينا فين</h2>
          <p className="mt-3 text-2xl leading-relaxed font-extrabold">{clinic.address.landmark}</p>
          <address className="mt-2 not-italic">{fullAddress(clinic)}</address>
          <a href={mapsHref(clinic)} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-5 w-full sm:w-auto">
            <PinIcon className="size-5 shrink-0" />
            افتح على الخريطة
          </a>
        </div>
      </div>
    </section>
  );
}

