import type { MetadataRoute } from "next";
import { getAllPages, getLocations, getServices } from "@/lib/wordpress";
import { absoluteUrl } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, locations, pages] = await Promise.all([getServices(), getLocations(), getAllPages()]);
  const reserved = new Set(["home", "services", "locations", "blog", "contact"]);
  const now = new Date();

  return [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/services"), lastModified: now, priority: 0.9 },
    { url: absoluteUrl("/locations"), lastModified: now, priority: 0.9 },
    { url: absoluteUrl("/contact"), lastModified: now, priority: 0.8 },
    ...services.map((s) => ({ url: absoluteUrl(`/services/${s.slug}`), lastModified: s.modified ? new Date(s.modified) : now, priority: 0.9 })),
    ...locations.map((l) => ({ url: absoluteUrl(`/locations/${l.slug}`), lastModified: l.modified ? new Date(l.modified) : now, priority: 0.85 })),
    ...locations.flatMap((l) =>
      services.map((s) => ({ url: absoluteUrl(`/locations/${l.slug}/${s.slug}`), lastModified: now, priority: 0.7 })),
    ),
    ...pages.filter((p) => !reserved.has(p.slug) && !p.seo.noindex).map((p) => ({ url: absoluteUrl(`/${p.slug}`), lastModified: p.modified ? new Date(p.modified) : now, priority: 0.4 })),
  ];
}
