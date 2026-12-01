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
  excerpt: string; // plain text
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
