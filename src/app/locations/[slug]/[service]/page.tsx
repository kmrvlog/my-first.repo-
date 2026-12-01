import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { getLocation, getLocations, getService, getServices } from "@/lib/wordpress";
import { buildMetadata, serviceSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Prose } from "@/components/Prose";
import { FaqList } from "@/components/FaqList";
import { CtaBanner } from "@/components/CtaBanner";
import { PhoneLink } from "@/components/PhoneLink";

/**
 * "Service in City" landing pages, e.g. /locations/chatham/car-locksmith
 * These target high-intent searches like "car locksmith chatham".
 * TIP: Google penalises thin, near-duplicate pages. The page combines the
 * unique location copy + unique service copy, but for your most important
 * combos, add extra unique text in WordPress.
 */

type Props = { params: Promise<{ slug: string; service: string }> };

export async function generateStaticParams() {
  const [locations, services] = await Promise.all([getLocations(), getServices()]);
  return locations.flatMap((l) => services.map((s) => ({ slug: l.slug, service: s.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, service: serviceSlug } = await params;
  const [location, service] = await Promise.all([getLocation(slug), getService(serviceSlug)]);
  if (!location || !service) return {};
  const place = location.region ? `${location.title}, ${location.region}` : location.title;
  return buildMetadata({
    title: `${service.title} in ${place}`,
    description: `${service.title} in ${place} from ${siteConfig.name}. ${service.excerpt} Call ${siteConfig.phone}.`,
    path: `/locations/${location.slug}/${service.slug}`,
    image: service.image?.url,
  });
}

export default async function LocationServicePage({ params }: Props) {
  const { slug, service: serviceSlug } = await params;
  const [location, service, services] = await Promise.all([getLocation(slug), getService(serviceSlug), getServices()]);
  if (!location || !service) notFound();
  const place = location.region ? `${location.title}, ${location.region}` : location.title;

  return (
    <>
      <JsonLd data={serviceSchema(service, location)} />
      <Breadcrumbs
        items={[
          { name: "Areas We Serve", path: "/locations" },
          ...(location.parent ? [{ name: "Denver", path: `/locations/${location.parent}` }] : []),
          { name: location.title, path: `/locations/${location.slug}` },
          { name: service.title, path: `/locations/${location.slug}/${service.slug}` },
        ]}
      />
      <div className="container-page grid gap-10 pb-12 lg:grid-cols-[1fr_320px]">
        <article>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">{service.title} in {place}</h1>
          <p className="mt-4 text-lg text-slate-600">
            Looking for a {service.title.toLowerCase()} in {location.title}? {siteConfig.name} is a local locksmith based in {siteConfig.address.city}
            {location.responseTime ? `, with a typical response time of ${location.responseTime} in ${location.title}` : ""}.
            {location.neighborhoods.length > 0 && ` We cover ${location.neighborhoods.join(", ")} and the rest of ${location.title}.`}
          </p>
          <Prose html={location.content} className="mt-8" />
          {service.highlights && service.highlights.length > 0 && (
            <section className="mt-10">
              <h2 className="section-title">{service.title} Services in {location.title}</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {service.highlights.map((h) => (
                  <li key={h} className="flex gap-2 text-slate-700"><span className="text-accent-600" aria-hidden="true">✔</span>{h}</li>
                ))}
              </ul>
            </section>
          )}
          <p className="mt-8 text-slate-600">
            Want the full details? Read our complete guide to{" "}
            <Link href={`/services/${service.slug}`} className="font-semibold text-brand-700 hover:underline">{service.title.toLowerCase()} services</Link>, or{" "}
            <Link href="/booking" className="font-semibold text-brand-700 hover:underline">book online</Link>.
          </p>
          {location.landmarks.length > 0 && (
            <p className="mt-6 text-slate-600">Whether you&apos;re near {location.landmarks.join(" or ")}, our mobile vans can reach you quickly.</p>
          )}
          <FaqList faqs={location.faqs} title={`${location.title} Locksmith FAQs`} />
        </article>
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="card text-center">
            <p className="font-semibold text-slate-900">{service.title} in {location.title}</p>
            {service.priceFrom && <p className="mt-1 text-sm text-slate-600">From <strong>{service.priceFrom}</strong></p>}
            <PhoneLink className="btn-primary mt-4 w-full justify-center" />
          </div>
          <div className="card">
            <p className="font-semibold text-slate-900">More services in {location.title}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {services.filter((s) => s.slug !== service.slug).map((s) => (
                <li key={s.slug}><Link href={`/locations/${location.slug}/${s.slug}`} className="text-brand-700 hover:underline">{s.title}</Link></li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
      <CtaBanner heading={`Need ${service.title.toLowerCase()} in ${location.title}?`} />
    </>
  );
}
