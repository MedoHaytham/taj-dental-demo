import { clinic, telHref, whatsappHref } from "@/data/clinic";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="wrap py-12 md:py-16">
      <div className="max-w-xl">
        <h2 id="contact-title" className="section-title">كلمنا واحجز ميعادك</h2>
        <ul className="mt-4 border-t-2 border-sign">
          {clinic.phones.map((phone) => (
            <li key={phone.number} className="border-b border-line">
              <a href={telHref(phone.number)} className="flex min-h-20 items-center justify-between gap-3 py-3">
                <span>
                  <span className="block text
-base leading-normal">{phone.label}</span>
                  <bdi dir="ltr" className="block text-3xl leading-snug font-extrabold text-sign tabular-nums">
                    {phone.number}
                  </bdi>
                </span>
                <PhoneIcon className="size-7 shrink-0 text-sign" />
              </a>
            </li>
          ))}
        </ul>
        <a href={whatsappHref(clinic)} target="_blank" rel="noopener noreferrer" className="btn btn-chat mt-6 w-full text-lg">
          <WhatsAppIcon className="size-6 shrink-0" />
          ابعتلنا على واتساب
        </a>
      </div>
    </section>
  );
}

