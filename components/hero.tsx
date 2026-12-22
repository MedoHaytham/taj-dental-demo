import { clinic, formatTime } from "@/data/clinic";
import { BookingButtons } from "@/components/booking-buttons";

export function Hero() {
  const openDays = clinic.hours.filter((row) => !row.closed);
  const closedDays = clinic.hours.filter((row) => row.closed);
  const first = openDays[0];
  const last = openDays[openDays.length - 1];

  return (
    <section id="top" className="wrap grid gap-6 pt-4 pb-12 md:grid-cols-[1.35fr_1fr] md:items-stretch md:gap-8 md:py-14">
      <div className="sign">
        <div className="sign-frame">
          <div className="flex flex-1 flex-col justify-center px-4 py-6 md:px-8 md:py-10">
            <h1 className="text-[2.5rem] leading-[1.4] font-black text-balance md:text-[4.25rem]">
              {clinic.name}
            </h1>
            <p className="mt-1 text-lg md:text-xl">{clinic.tagline}</p>
            <div className="mx-auto mt-4 w-full max-w-sm border-t border-white/35 pt-4">
              <p className="text-2xl font-extrabold text-gold md:text-3xl">{clinic.doctor.name}</p>
              <p className="text-base leading-relaxed">{clinic.doctor.title}</p>
            </div>
          </div>
          {first?.opens && last?.closes ? (
            <p className="bg-white px-3 py-3 leading-relaxed text-sign">
              <span className="block font-extrabold">
                {first.day} لـ {last.day}، من {formatTime(first.opens)} لـ {formatTime(last.closes)}
              </span>
              {closedDays.length > 0 && (
                <span className="block text-sm text-ink">
                  {closedDays.map((row) => row.day).join(" و")} مغلق
                </span>
              )}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col justify-center md:max-w-sm md:justify-self-center">
        <BookingButtons />
        <p className="mt-3 text-center text-base">الحجز المسبق أفضل عشان مانخليكش تستنى.</p>
      </div>
    </section>
  );
}

