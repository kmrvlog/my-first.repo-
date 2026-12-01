import Link from "next/link";
import { navLinks, siteConfig } from "@/config/site";
import { getLocations, getServices } from "@/lib/wordpress";

export async function Footer() {
  const [services, locations] = await Promise.all([getServices(), getLocations()]);
  const a = siteConfig.address;
  return (
    <footer className="bg-slate-950 pb-24 pt-14 text-slate-300 sm:pb-10">
      <div className="container-page grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        {/* NAP block — must match Google Business Profile exactly */}
        <div>
          <p className="text-lg font-bold text-white">{siteConfig.name}</p>
          <address className="mt-3 not-italic leading-relaxed">
            {a.street && <>{a.street}<br /></>}
            {a.city}, {a.region} {a.postalCode}<br />
            Serving {siteConfig.primaryMarket} &amp; the metro area<br />
            <a href={`tel:${siteConfig.phoneE164}`} className="font-semibold text-white hover:underline">{siteConfig.phone}</a><br />
            <a href={`mailto:${siteConfig.email}`} className="hover:underline">{siteConfig.email}</a>
          </address>
          <p className="mt-3 text-sm">
            {siteConfig.is24x7
              ? "Open 24 hours, 7 days a week"
              : siteConfig.openingHours.map((h) => `${h.days[0].slice(0, 3)}${h.days.length > 1 ? `–${h.days.at(-1)!.slice(0, 3)}` : ""} ${h.opens}–${h.closes}`).join(" · ")}
          </p>
          {siteConfig.licenseNumber && <p className="mt-1 text-sm">License #{siteConfig.licenseNumber}</p>}
          {siteConfig.googleBusinessUrl && (
            <a href={siteConfig.googleBusinessUrl} className="mt-3 inline-block text-sm text-white underline" rel="noopener" target="_blank">Find us on Google Maps</a>
          )}
        </div>

        <div>
          <p className="font-semibold text-white">Services</p>
          <ul className="mt-3 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`} className="hover:text-white">{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-semibold text-white">Areas We Serve</p>
          <ul className="mt-3 space-y-2 text-sm">
            {locations.filter((l) => !l.parent).slice(0, 10).map((l) => (
              <li key={l.slug}><Link href={`/locations/${l.slug}`} className="hover:text-white">Locksmith {l.title}</Link></li>
            ))}
            {locations.length > 10 && (
              <li><Link href="/locations" className="font-semibold text-white hover:underline">All {locations.length} areas →</Link></li>
            )}
          </ul>
        </div>

        <div>
          <p className="font-semibold text-white">Company</p>
          <ul className="mt-3 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>
            ))}
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
          </ul>
          <div className="mt-4 flex gap-3 text-sm">
            {Object.entries(siteConfig.social).filter(([, url]) => url).map(([name, url]) => (
              <a key={name} href={url} rel="noopener" target="_blank" className="capitalize hover:text-white">{name}</a>
            ))}
          </div>
        </div>
      </div>
      <p className="container-page mt-12 border-t border-slate-800 pt-6 text-xs text-slate-500">
        © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
      </p>
    </footer>
  );
}
