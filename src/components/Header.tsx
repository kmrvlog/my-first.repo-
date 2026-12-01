import Link from "next/link";
import { navLinks, siteConfig } from "@/config/site";
import { PhoneLink } from "./PhoneLink";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="bg-brand-900 text-center text-sm text-white">
        <p className="px-4 py-1.5">
          {siteConfig.is24x7 ? "Open 24/7 · " : ""}Serving {siteConfig.primaryMarket}, {siteConfig.address.city} &amp; the metro area
        </p>
      </div>
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-brand-900" aria-label={`${siteConfig.name} home`}>
          <img src={siteConfig.logo} alt="" width={36} height={36} className="h-9 w-9" />
          <span className="text-lg leading-tight">{siteConfig.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-6 text-sm font-medium text-slate-700">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-brand-700">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/booking" className="hidden rounded-lg border border-brand-700 px-4 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50 md:inline-flex">Book Online</Link>
          <PhoneLink className="btn-primary hidden sm:inline-flex" />
          {/* Mobile menu – <details> needs no client-side JavaScript */}
          <details className="group relative lg:hidden">
            <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-md border border-slate-300 [&::-webkit-details-marker]:hidden" aria-label="Open menu">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
            </summary>
            <nav aria-label="Mobile" className="absolute right-0 mt-2 w-60 rounded-lg border border-slate-200 bg-white p-2 shadow-xl">
              <ul>
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block rounded px-3 py-2 text-slate-700 hover:bg-slate-100">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
