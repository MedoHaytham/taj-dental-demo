import { clinic, formatTime } from "@/data/clinic";

export function OpeningHours() {
  return (
    <section id="hours" aria-labelledby="hours-title" className="wrap py-12 md:py-16">
      <div className="max-w-xl">
        <h2 id="hours-title" className="section-title">مواعيد العيادة</h2>
        <table className="mt-4 w-full border-collapse border-t-2 border-sign bg-white">
          <caption className="sr-only">مواعيد العيادة خلال الأسبوع</caption>
          <tbody>
            {clinic.hours.map((row) => (
              <tr key={row.day} className="border-b border-line">
                <th scope="row" className="px-3 py-3 text-start font-bold">{row.day}</th>
                <td className="px-3 py-3 text-end tabular-nums">
                  {row.closed || !row.opens || !row.closes ? (
                    <strong className="text-[#a32f22]">مغلق</strong>
                  ) : (
                    <>
                      {formatTime(row.opens)} – {formatTime(row.closes)}
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-base">{clinic.hoursNote}</p>
      </div>
    </section>
  );
}

