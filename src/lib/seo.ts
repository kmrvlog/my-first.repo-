import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { FAQ, Location, Post, SeoData, Service } from "./types";

export const absoluteUrl = (path = "/") => `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;

/** Consistent <head> metadata for every page, with Yoast overrides when present. */
export function buildMetadata({
  title,
  description,
  path,
  image,
  seo,
  type = "website",
  publishedTime,
  modifiedTime,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  seo?: SeoData;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const finalTitle = seo?.title || title;
  const finalDescription = (seo?.description || description).slice(0, 300);
  const url = absoluteUrl(path);
  const ogImage = seo?.ogImage || image || siteConfig.ogImage;

  return {
    // `absolute` so Yoast titles (which already include the brand) aren't double-branded
    title: seo?.title ? { absolute: finalTitle } : finalTitle,
    description: finalDescription,
    alternates: { canonical: url },
    robots: seo?.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type,
      url,
      title: finalTitle,
      description: finalDescription,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: [{ url: ogImage }],
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: finalTitle, description: finalDescription, images: [ogImage] },
  };
}

// ───────────────────────── JSON-LD (schema.org) ─────────────────────────

const BUSINESS_ID = `${siteConfig.url}/#business`;

const postalAddress = {
  "@type": "PostalAddress",
  ...(siteConfig.address.street ? { streetAddress: siteConfig.address.street } : {}),
  addressLocality: siteConfig.address.city,
  addressRegion: siteConfig.address.region,
  postalCode: siteConfig.address.postalCode,
  addressCountry: siteConfig.address.country,
};

function openingHoursSpecification() {
  if (siteConfig.is24x7) {
    return [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
    ];
  }
  return siteConfig.openingHours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.days,
    opens: h.opens,
    closes: h.closes,
  }));
}

/** The main LocalBusiness entity — schema.org has a dedicated `Locksmith` type. */
export function locksmithSchema(services: Service[], locations: Location[]) {
  const sameAs = Object.values(siteConfig.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Locksmith",
    "@id": BUSINESS_ID,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phoneE164,
    email: siteConfig.email,
    logo: absoluteUrl(siteConfig.logo),
    image: absoluteUrl(siteConfig.ogImage),
    priceRange: siteConfig.priceRange,
    paymentAccepted: siteConfig.paymentAccepted.join(", "),
    ...(siteConfig.foundingYear ? { foundingDate: String(siteConfig.foundingYear) } : {}),
    address: postalAddress,
    geo: { "@type": "GeoCoordinates", latitude: siteConfig.geo.lat, longitude: siteConfig.geo.lng },
    ...(siteConfig.googleBusinessUrl ? { hasMap: siteConfig.googleBusinessUrl } : {}),
    openingHoursSpecification: openingHoursSpecification(),
    areaServed: locations.map((l) => ({
      "@type": l.parent ? "Place" : "City",
      name: l.region ? `${l.title}, ${l.region}` : l.title,
      url: absoluteUrl(`/locations/${l.slug}`),
    })),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phoneE164,
      contactType: "customer service",
      areaServed: "US-CO",
      availableLanguage: ["English"],
      ...(siteConfig.is24x7 ? { hoursAvailable: openingHoursSpecification() } : {}),
    },
    // Service radius around the shop (miles → meters) – helps Google understand the service area.
    serviceArea: {
      "@type": "GeoCircle",
      geoMidpoint: { "@type": "GeoCoordinates", latitude: siteConfig.geo.lat, longitude: siteConfig.geo.lng },
      geoRadius: 40000,
    },
    knowsAbout: [
      "Emergency lockouts",
      "Lock rekeying",
      "Lock replacement",
      "Smart lock installation",
      "Master key systems",
      "Access control",
      "Panic bars and exit devices",
      "Car key replacement",
      "Transponder key programming",
      "Key fob programming",
    ],
    currenciesAccepted: "USD",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Locksmith Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: absoluteUrl(`/services/${s.slug}`) },
      })),
    },
    ...(siteConfig.rating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: siteConfig.rating.value,
            reviewCount: siteConfig.rating.count,
            bestRating: 5,
          },
        }
      : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    publisher: { "@id": BUSINESS_ID },
    inLanguage: siteConfig.language,
  };
}

export function serviceSchema(service: Service, location?: Location) {
  const area = location
    ? { "@type": "City", name: location.region ? `${location.title}, ${location.region}` : location.title }
    : [
        { "@type": "City", name: `${siteConfig.primaryMarket}, ${siteConfig.address.region}` },
        { "@type": "City", name: `${siteConfig.address.city}, ${siteConfig.address.region}` },
      ];
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: location ? `${service.title} in ${location.title}` : service.title,
    serviceType: service.title,
    description: service.excerpt,
    url: absoluteUrl(location ? `/locations/${location.slug}/${service.slug}` : `/services/${service.slug}`),
    provider: { "@id": BUSINESS_ID },
    areaServed: area,
    ...(service.image ? { image: service.image.url } : {}),
    ...(service.emergency ? { hoursAvailable: openingHoursSpecification() } : {}),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: FAQ[]) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function articleSchema(post: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": absoluteUrl(`/blog/${post.slug}#article`),
    headline: post.title.slice(0, 110),
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.modified,
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(`/blog/${post.slug}`) },
    author: post.author
      ? { "@type": "Person", name: post.author }
      : { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    publisher: { "@id": BUSINESS_ID },
    image: post.image ? (/^https?:\/\//.test(post.image.url) ? post.image.url : absoluteUrl(post.image.url)) : absoluteUrl(siteConfig.ogImage),
    articleSection: post.categories[0],
    ...(post.focusKeyphrase ? { keywords: post.focusKeyphrase } : {}),
    inLanguage: siteConfig.language,
    isPartOf: { "@id": `${siteConfig.url}/#website` },
  };
}
