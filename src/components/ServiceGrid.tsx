import Link from "next/link";
import type { Service } from "@/lib/types";

export function ServiceGrid({ services, locationSlug, locationName }: { services: Service[]; locationSlug?: string; locationName?: string }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s) => {
        const href = locationSlug ? `/locations/${locationSlug}/${s.slug}` : `/services/${s.slug}`;
        return (
          <li key={s.slug}>
            <Link href={href} className="card group flex h-full flex-col">
              {s.icon && <span className="text-3xl" aria-hidden="true">{s.icon}</span>}
              <h3 className="mt-3 text-lg font-semibold text-slate-900 group-hover:text-brand-700">
                {locationName ? `${s.title} in ${locationName}` : s.title}
              </h3>
              <p className="mt-2 flex-1 text-sm text-slate-600">{s.excerpt}</p>
              <div className="mt-4 flex items-center justify-between text-sm">
                {s.priceFrom ? <span className="font-medium text-slate-800">From {s.priceFrom}</span> : <span />}
                <span className="font-semibold text-brand-700">Learn more →</span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
