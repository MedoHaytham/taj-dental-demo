import { clinic } from "@/data/clinic";
import { serviceIcons } from "@/components/icons";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="border-y border-line bg-white py-12 md:py-16">
      <div className="wrap">
        <h2 id="services-title" className="section-title">بنعمل إيه في العيادة</h2>
        <ul className="mt-4 grid md:grid-cols-2 md:gap-x-12">
          {clinic.services.map((service) => {
            const Icon = serviceIcons[service.icon];
            return (
        
      <li key={service.title} className="flex items-start gap-4 border-b border-line py-5">
                <Icon className="mt-1 size-8 shrink-0 text-sign" />
                <div>
                  <h3 className="text-lg leading-relaxed font-extrabold">{service.title}</h3>
                  <p className="text-base">{service.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 border-s-4 border-gold ps-4 font-bold">{clinic.promo}</p>
      </div>
    </section>
  );
}

