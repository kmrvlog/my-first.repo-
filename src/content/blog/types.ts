import type { FAQ } from "@/lib/types";

export type BlogCategory = "Home Security" | "Business Security" | "Car Keys" | "Local Guides";

/**
 * A built-in blog article. Each one follows Yoast SEO rules:
 * - unique focus keyphrase (used in title, slug, intro, some H2s, meta description, image alt)
 * - SEO title ≤ 60 characters, meta description 120–156 characters
 * - short sentences and paragraphs, transition words, subheadings every <300 words
 * - internal links to service / area pages + one outbound authority link
 */
export type BlogArticle = {
  slug: string;
  title: string; // H1
  seoTitle: string; // ≤ 60 chars
  description: string; // 120–156 chars
  focusKeyphrase: string;
  category: BlogCategory;
  excerpt: string;
  content: string; // HTML
  faqs: FAQ[];
};
