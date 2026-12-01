import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { getLocation, getLocations, getServices } from "@/lib/wordpress";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Prose } from "@/components/Prose";
import { ServiceGrid } from "@/components/ServiceGrid";
import { FaqList } from "@/components/FaqList";
import { CtaBanner } from "@/components/CtaBanner";
import { PhoneLink } from "@/components/PhoneLink";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getLocations()).map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const location = await getLocation((await params).slug);
  if (!location) return {};
  const place = location.region ? `${location.title}, ${location.region}` : location.title;
  return buildMetadata({
    title: `Locksmith ${location.title} ${location.region ?? ""} | 24/7 Service`.replace(/\s+/g, " "),
    description: `Need a locksmith in ${place}? ${siteConfig.name} offers fast lockout help, lock changes & car keys${location.responseTime ? ` — typical response ${location.responseTime}` : ""}. Call ${siteConfig.phone}.`,
    path: `/locations/${location.slug}`,
    seo: location.seo,
  });
}

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;
  const [location, services, locations] = await Promise.all([getLocation(slug), getServices(), getLocations()]);
  if (!location) notFound();
  const place = location.region ? `${location.title}, ${location.region}` : location.title;
  // Straight-line distance from the business address (miles)
  const miles =
    location.lat && location.lng
      ? Math.round(
          3959 *
            2 *
            Math.asin(
              Math.sqrt(
                Math.sin(((location.lat - siteConfig.geo.lat) * Math.PI) / 360) ** 2 +
                  Math.cos((siteConfig.geo.lat * Math.PI) / 180) * Math.cos((location.lat * Math.PI) / 180) * Math.sin(((location.lng - siteConfig.geo.lng) * Math.PI) / 360) ** 2,
              ),
            ),
        )
      : null;
  // Six closest areas by straight-line distance (falls back to list order without coordinates)
  const dist = (l: typeof location) =>
    location.lat && location.lng && l.lat && l.lng ? Math.hypot(l.lat - location.lat, (l.lng - location.lng) * Math.cos((location.lat * Math.PI) / 180)) : 99;
  const parent = location.parent ? locations.find((l) => l.slug === location.parent) : undefined;
  const children = locations.filter((l) => l.parent === location.slug);
  const nearby = locations.filter((l) => l.slug !== location.slug).sort((a, b) => dist(a) - dist(b)).slice(0, 6);

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Areas We Serve", path: "/locations" },
          ...(parent ? [{ name: parent.title, path: `/locations/${parent.slug}` }] : []),
          { name: location.title, path: `/locations/${location.slug}` },
        ]}
      />

      <section className="container-page pb-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Locksmith in {place}</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-600">
          {location.excerpt || `Fast, reliable locksmith services for homes, vehicles and businesses in ${place}.`}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <PhoneLink className="btn-primary text-lg" label={`Call ${siteConfig.phone}`} />
          {location.responseTime && <span className="text-sm font-medium text-slate-700">⏱ Typical response in {location.title}: {location.responseTime}</span>}
          {miles !== null && miles >= 2 && (
            <span className="text-sm font-medium text-slate-700">📍 About {miles} miles from our {siteConfig.address.city} location</span>
          )}
        </div>
      </section>

      <div className="container-page grid gap-10 pb-12 lg:grid-cols-[1fr_320px]">
        <div>
          <Prose html={location.content} />

          {children.length > 0 && (
            <section className="mt-12">
              <h2 className="section-title">{location.title} Neighborhoods We Serve</h2>
              <ul className="mt-4 flex flex-wrap gap-3">
                {children.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/locations/${c.slug}`} className="inline-block rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium hover:border-brand-600 hover:text-brand-700">
                      Locksmith {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-12">
            <h2 className="section-title">Our Locksmith Services in {location.title}</h2>
            <div className="mt-6"><ServiceGrid services={services} locationSlug={location.slug} locationName={location.title} /></div>
          </section>

          <FaqList faqs={location.faqs} title={`Locksmith ${location.title} FAQs`} />
        </div>

        <aside className="space-y-6">
          {(location.neighborhoods.length > 0 || location.postcodes.length > 0) && (
            <div className="card">
              <h2 className="font-semibold text-slate-900">Coverage in {location.title}</h2>
              {location.neighborhoods.length > 0 && (
                <>
                  <p className="mt-3 text-sm font-medium text-slate-700">Neighborhoods</p>
                  <p className="text-sm text-slate-600">{location.neighborhoods.join(", ")}</p>
                </>
              )}
              {location.postcodes.length > 0 && (
                <>
                  <p className="mt-3 text-sm font-medium text-slate-700">ZIP codes</p>
                  <p className="text-sm text-slate-600">{location.postcodes.join(", ")}</p>
                </>
              )}
            </div>
          )}
          {location.lat && location.lng && (
            <iframe
              title={`Map of ${location.title}`}
              src={`https://www.google.com/maps?q=${location.lat},${location.lng}&z=12&output=embed`}
              className="h-64 w-full rounded-xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          )}
          {nearby.length > 0 && (
            <div className="card">
              <h2 className="font-semibold text-slate-900">Nearby areas</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {nearby.map((l) => (
                  <li key={l.slug}><Link href={`/locations/${l.slug}`} className="text-brand-700 hover:underline">Locksmith {l.title}</Link></li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
      <CtaBanner heading={`Locked out in ${location.title}?`} />
    </>
  );
}
