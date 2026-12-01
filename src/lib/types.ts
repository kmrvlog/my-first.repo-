export type FAQ = { question: string; answer: string };

export type SeoData = {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  noindex?: boolean;
};

export type Service = {
  id: number;
  slug: string;
  title: string;
  /** Optional custom H1 (defaults to the title). */
  h1?: string;
  /** Yoast-style focus keyphrase – used for reference / internal QA only. */
  focusKeyphrase?: string;
  excerpt: string; // plain text
  /** Short bullet points used on "service in city" pages (avoids duplicating the full article). */
  highlights?: string[];
  content: string; // HTML
  image?: { url: string; alt: string; width?: number; height?: number };
  priceFrom?: string;
  icon?: string; // emoji or short label
  emergency?: boolean;
  faqs: FAQ[];
  seo: SeoData;
  modified?: string;
};

export type Location = {
  id: number;
  slug: string;
  title: string; // City / neighbourhood name, e.g. "Chatham"
  region?: string; // e.g. "IL" or "Kent"
  /** Slug of the parent area for neighborhood pages (e.g. "denver"). */
  parent?: string;
  excerpt: string;
  content: string; // HTML — write UNIQUE copy per area!
  postcodes: string[]; // ZIP / post codes covered
  neighborhoods: string[];
  landmarks: string[];
  responseTime?: string; // e.g. "15–25 minutes"
  lat?: number;
  lng?: number;
  faqs: FAQ[];
  seo: SeoData;
  modified?: string;
};

export type Post = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  modified: string;
  author?: string;
  image?: { url: string; alt: string; width?: number; height?: number };
  categories: string[];
  seo: SeoData;
  focusKeyphrase?: string;
  faqs?: FAQ[];
  readingMinutes?: number;
};

export type Page = {
  id: number;
  slug: string;
  title: string;
  content: string;
  modified?: string;
  seo: SeoData;
};

export type Testimonial = {
  name: string;
  location?: string;
  text: string;
  rating: number;
};
