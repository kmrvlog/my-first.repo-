import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getLocations } from "@/lib/wordpress";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";

const { city, region } = siteConfig.address;

export const metadata = buildMetadata({
  title: `Areas We Serve | Locksmith Near ${city}, ${region}`,
  description: `${siteConfig.name} provides mobile locksmith services across ${city} and nearby towns. Find your local locksmith and response times.`,
  path: "/locations",
});

export default async function LocationsPage() {
  const locations = await getLocations();
  return (
    <>
      <Breadcrumbs items={[{ name: "Areas We Serve", path: "/locations" }]} />
      <section className="container-page pb-16">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Areas We Serve</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">Our mobile locksmiths cover {city} and the surrounding area. Choose your town for local response times and services.</p>
        {[
          { heading: "Cities and Towns", items: locations.filter((l) => !l.parent) },
          { heading: "Denver Neighborhoods", items: locations.filter((l) => l.parent === "denver") },
        ]
          .filter((g) => g.items.length > 0)
          .map((g) => (
            <div key={g.heading} className="mt-12">
              <h2 className="section-title">{g.heading}</h2>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {g.items.map((l) => (
                  <li key={l.slug}>
                    <Link href={`/locations/${l.slug}`} className="card block h-full">
                      <h3 className="text-lg font-semibold text-slate-900">Locksmith in {l.title}{l.region ? `, ${l.region}` : ""}</h3>
                      <p className="mt-2 text-sm text-slate-600">{l.excerpt}</p>
                      {l.responseTime && <p className="mt-3 text-sm font-medium text-brand-700">⏱ Typical response: {l.responseTime}</p>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
      </section>
      <CtaBanner />
    </>
  );
}
