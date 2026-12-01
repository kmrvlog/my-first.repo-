import Link from "next/link";
import { siteConfig } from "@/config/site";
import { fallbackTestimonials, generalFaqs } from "@/config/fallback-content";
import { getLocations, getPosts, getServices } from "@/lib/wordpress";
import { buildMetadata } from "@/lib/seo";
import { PhoneLink } from "@/components/PhoneLink";
import { TrustBar } from "@/components/TrustBar";
import { ServiceGrid } from "@/components/ServiceGrid";
import { Testimonials } from "@/components/Testimonials";
import { FaqList } from "@/components/FaqList";
import { CtaBanner } from "@/components/CtaBanner";

const { city, region } = siteConfig.address;

export const metadata = buildMetadata({
  title: `24/7 Locksmith in ${city}, ${region} | Fast Emergency Lockout Service`,
  description: `Locked out in ${city}? ${siteConfig.name} is your local 24/7 locksmith — home, car & business lockouts, lock changes and rekeying. ~${siteConfig.averageResponseMinutes} min response. Call ${siteConfig.phone}.`,
  path: "/",
});

export default async function HomePage() {
  const [services, locations, { posts }] = await Promise.all([getServices(), getLocations(), getPosts(1, 3)]);

  return (
    <>
      <section className="bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
        <div className="container-page grid gap-10 py-16 md:py-24 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="inline-block rounded-full bg-white/10 px-3 py-1 text-sm font-medium">📍 Serving {city} &amp; surrounding areas</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Fast, Trusted Locksmith in {city}, {region}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-brand-100">
              Locked out? Lost your keys? Our licensed local locksmiths are available {siteConfig.is24x7 ? "24/7" : "7 days a week"} and typically arrive in about {siteConfig.averageResponseMinutes} minutes. Upfront pricing — no call-out surprises.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PhoneLink className="btn-primary text-lg" label={`Call ${siteConfig.phone}`} />
              <Link href="/services" className="btn-outline-light">View Services</Link>
            </div>
          </div>
          <TrustBar />
        </div>
      </section>

      <section className="container-page py-16">
        <h2 className="section-title">Locksmith Services in {city}</h2>
        <p className="mt-3 max-w-2xl text-slate-600">From emergency lockouts to full security upgrades — residential, commercial and automotive.</p>
        <div className="mt-8"><ServiceGrid services={services} /></div>
      </section>

      <section className="bg-white py-16">
        <div className="container-page">
          <h2 className="section-title">Areas We Serve</h2>
          <p className="mt-3 max-w-2xl text-slate-600">Mobile locksmiths based in {city}, covering these nearby communities:</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {locations.map((l) => (
              <li key={l.slug}>
                <Link href={`/locations/${l.slug}`} className="inline-block rounded-full border border-slate-300 px-4 py-2 text-sm font-medium hover:border-brand-600 hover:text-brand-700">
                  Locksmith {l.title}{l.region ? `, ${l.region}` : ""}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page py-16">
        <h2 className="section-title">What Our Customers Say</h2>
        {siteConfig.rating && <p className="mt-2 text-slate-600">Rated {siteConfig.rating.value}/5 from {siteConfig.rating.count}+ reviews</p>}
        <div className="mt-8"><Testimonials items={fallbackTestimonials} /></div>
      </section>

      {posts.length > 0 && (
        <section className="bg-white py-16">
          <div className="container-page">
            <h2 className="section-title">Security Tips &amp; News</h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="card block h-full">
                    <h3 className="font-semibold text-slate-900">{p.title}</h3>
                    <p className="mt-2 line-clamp-3 text-sm text-slate-600">{p.excerpt}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className="container-page"><FaqList faqs={generalFaqs} /></div>
      <CtaBanner />
    </>
  );
}
