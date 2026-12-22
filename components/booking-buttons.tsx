import { clinic, telHref, whatsappHref } from "@/data/clinic";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";

export function BookingButtons() {
  return (
    <div className="flex flex-col gap-3">
      <a href={whatsappHref(clinic)} target="_blank" rel="noopener noreferrer" className="btn btn-chat text-lg">
        <WhatsAppIcon className="size-6 shrink-0" />
        احجز على واتساب
      </a>
      <a href={telHref(clinic.phones[0].number)} className="btn btn-outline">
        <PhoneIcon className="size-5 shrink-0" />
        <span>
          اتصل <bdi dir="ltr" className="tabular-nums">{clinic.phones[0].number}</bdi>
        </span>
      </a>
    </div>
  );
}

