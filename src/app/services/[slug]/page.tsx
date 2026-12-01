import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { getLocations, getService, getServices } from "@/lib/wordpress";
import { buildMetadata, serviceSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Prose } from "@/components/Prose";
import { FaqList } from "@/components/FaqList";
import { CtaBanner } from "@/components/CtaBanner";
import { PhoneLink } from "@/components/PhoneLink";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await getService((await params).slug);
  if (!service) return {};
  const { city, region } = siteConfig.address;
  return buildMetadata({
    title: `${service.title} in ${city}, ${region}`,
    description: service.excerpt || `${service.title} in ${city}. Call ${siteConfig.phone} for a fast, upfront quote.`,
    path: `/services/${service.slug}`,
    image: service.image?.url,
    seo: service.seo,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const [service, services, locations] = await Promise.all([getService(slug), getServices(), getLocations()]);
  if (!service) notFound();
  const { city } = siteConfig.address;

  return (
    <>
      <JsonLd data={serviceSchema(service)} />
      <Breadcrumbs items={[{ name: "Services", path: "/services" }, { name: service.title, path: `/services/${service.slug}` }]} />

      <div className="container-page grid gap-10 pb-12 lg:grid-cols-[1fr_320px]">
        <article>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">{service.title} in {city}</h1>
          <p className="mt-4 text-lg text-slate-600">{service.excerpt}</p>
          {service.image && (
            <Image src={service.image.url} alt={service.image.alt} width={service.image.width || 1200} height={service.image.height || 630} className="mt-8 rounded-xl" priority sizes="(min-width: 1024px) 700px, 100vw" />
          )}
          <Prose html={service.content} className="mt-8" />

          <section className="mt-12">
            <h2 className="section-title">{service.title} near you</h2>
            <p className="mt-2 text-slate-600">We provide {service.title.toLowerCase()} across these areas:</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {locations.map((l) => (
                <li key={l.slug}>
                  <Link href={`/locations/${l.slug}/${service.slug}`} className="text-brand-700 hover:underline">
                    {service.title} in {l.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <FaqList faqs={service.faqs} title={`${service.title} FAQs`} />
        </article>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="card text-center">
            <p className="font-semibold text-slate-900">Need help right now?</p>
            {service.priceFrom && <p className="mt-1 text-sm text-slate-600">Prices from <strong>{service.priceFrom}</strong></p>}
            <PhoneLink className="btn-primary mt-4 w-full justify-center" />
            <p className="mt-3 text-xs text-slate-500">Average arrival ~{siteConfig.averageResponseMinutes} minutes</p>
          </div>
          <div className="card">
            <p className="font-semibold text-slate-900">Other services</p>
            <ul className="mt-3 space-y-2 text-sm">
              {services.filter((s) => s.slug !== service.slug).map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`} className="text-brand-700 hover:underline">{s.title}</Link></li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
      <CtaBanner />
    </>
  );
}
