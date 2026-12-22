import { clinic, telHref, whatsappHref } from "@/data/clinic";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";

export function StickyWhatsApp() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-line bg-white px-3 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden">
      <a href={whatsappHref(clinic)} target="_blank" rel="noopener noreferrer" className="btn btn-chat flex-1">
        <WhatsAppIcon className="size-6 shrink-0" />
        احجز على واتساب
      </a>
      <a href={telHref(clinic.phones[0].number)} aria-label="اتصل بالعيادة" className="btn btn-outline w-14 shrink-0 !px-0">
        <PhoneIcon className="size-6" />
      </a>
    </div>
  );
}
