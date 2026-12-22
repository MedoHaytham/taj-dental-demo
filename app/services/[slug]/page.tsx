import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { BookingButtons } from "@/components/booking-buttons";
import { OpeningHours } from "@/components/opening-hours";
import { serviceIcons } from "@/components/icons";
import { clinic, getService, ogImage, siteUrl } from "@/data/clinic";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return clinic.services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: { absolute: `${service.metaTitle} | ${clinic.name}` },
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      images: [ogImage],
      title: `${service.metaTitle} | ${clinic.name}`,
      description: service.metaDescription,
      url: `/services/${service.slug}`,
    },
  };
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return notFound();

  const Icon = serviceIcons[service.icon];
  const others = clinic.services.filter((item) => item.slug !== service.slug).slice(0, 3);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    url: `${siteUrl}/services/${service.slug}`,
    provider: { "@id": `${siteUrl}/#clinic` },
    areaServed: { "@type": "City", name: clinic.city },
  };

  return (
    <PageShell active="services">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <Breadcrumbs items={[{ href: "/services", label: "الخدمات" }, { label: service.title }]} />

      <article className="wrap pt-6 pb-12 md:pb-16">
        <div className="flex items-start gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-sign text-gold">
            <Icon className="size-7" />
          </span>
          <div>
            <h1 className="text-[2rem] leading-tight font-black text-sign md:text-5xl">
              {service.title} في {clinic.area}
            </h1>
            <p className="mt-2 max-w-prose text-lg">{service.summary}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-[1.4fr_1fr]">
          <div className="space-y-8">
            <section aria-labelledby="what-title">
              <h2 id="what-title" className="section-title">
                إيه هي {service.title}؟
              </h2>
              <div className="mt-2 max-w-prose space-y-3">
                {service.what.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section aria-labelledby="suits-title">
              <h2 id="suits-title" className="section-title">
                لمين تناسب؟
              </h2>
              <ul className="mt-2 max-w-prose space-y-2">
                {service.suits.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="visit-title">
              <h2 id="visit-title" className="section-title">
                بيحصل إيه في الزيارة؟
              </h2>
              <ol className="mt-2 max-w-prose space-y-3">
                {service.visit.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sign text-sm font-extrabold text-white">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="rounded-lg bg-white p-5">
              <h2 className="text-xl font-extrabold text-sign">احجز {service.title}</h2>
              <p className="mt-1 text-base">
                {clinic.doctor.name}، {clinic.doctor.title}.
              </p>
              <div className="mt-4">
                <BookingButtons />
              </div>
            </div>

            <div className="rounded-lg border border-line p-5">
              <h2 className="text-xl font-extrabold text-sign">خدمات تانية</h2>
              <ul className="mt-2 space-y-2">
                {others.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/services/${item.slug}`}
                      className="inline-flex min-h-9 items-center text-base text-sign underline underline-offset-4 hover:text-ink"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="mt-3 inline-flex min-h-9 items-center text-base font-bold text-sign">
                العنوان ومواعيد العمل
              </Link>
            </div>
          </aside>
        </div>

        <div className="mt-12 border-t border-line pt-8">
          <OpeningHours />
        </div>
      </article>
    </PageShell>
  );
}
