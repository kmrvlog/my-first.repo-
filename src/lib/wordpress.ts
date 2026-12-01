import "server-only";
import { fallbackLocations, fallbackServices } from "@/config/fallback-content";
import type { FAQ, Location, Page, Post, SeoData, Service } from "./types";
import { normalizeUrl } from "./url";

/**
 * Headless WordPress data layer (WP REST API — no extra plugins required).
 *
 * Content types expected in WordPress (registered by wordpress/locksmith-headless.php):
 *   - services  (CPT)  →  /wp-json/wp/v2/services
 *   - locations (CPT)  →  /wp-json/wp/v2/locations
 *   - posts / pages    →  built in
 *
 * All requests are cached with Next.js tags so WordPress can purge them
 * instantly via /api/revalidate when content is saved.
 */

const WP_URL = normalizeUrl(process.env.WORDPRESS_URL);
const REVALIDATE = Number(process.env.WORDPRESS_REVALIDATE_SECONDS || 3600);

export const isWordPressConfigured = Boolean(WP_URL);

type WPRendered = { rendered: string };
type WPImage = { source_url: string; alt_text?: string; media_details?: { width?: number; height?: number } };
type WPItem = {
  id: number;
  slug: string;
  date: string;
  modified: string;
  title: WPRendered;
  content: WPRendered;
  excerpt?: WPRendered;
  meta?: Record<string, unknown>;
  acf?: Record<string, unknown>;
  yoast_head_json?: {
    title?: string;
    description?: string;
    canonical?: string;
    og_image?: { url: string }[];
    robots?: { index?: string };
  };
  rank_math?: unknown;
  _embedded?: {
    "wp:featuredmedia"?: WPImage[];
    author?: { name: string }[];
    "wp:term"?: { name: string; taxonomy: string }[][];
  };
};

/**
 * When WordPress is unreachable (wrong WORDPRESS_URL, CMS down, no REST API),
 * skip further requests for a short cool-down instead of retrying on every page.
 * This keeps builds fast and stops them hanging; the built-in content is used meanwhile.
 */
const COOL_DOWN_MS = 60_000;
let wpUnavailableUntil = 0;
let warned = false;

function markUnavailable(reason: string) {
  wpUnavailableUntil = Date.now() + COOL_DOWN_MS;
  if (!warned) {
    warned = true;
    console.warn(
      `[wordpress] ${WP_URL} is not responding as a WordPress REST API (${reason}). ` +
        "Using built-in content. Check WORDPRESS_URL points at your WordPress install (e.g. https://cms.yourdomain.com).",
    );
  }
}

async function wpFetch<T>(path: string, tags: string[]): Promise<{ data: T; totalPages: number } | null> {
  if (!WP_URL || Date.now() < wpUnavailableUntil) return null;
  try {
    const res = await fetch(`${WP_URL}/wp-json${path}`, {
      next: { revalidate: REVALIDATE, tags: ["wordpress", ...tags] },
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      markUnavailable(`HTTP ${res.status} for ${path}`);
      return null;
    }
    if (!(res.headers.get("content-type") || "").includes("json")) {
      markUnavailable(`non-JSON response for ${path}`);
      return null;
    }
    warned = false;
    return {
      data: (await res.json()) as T,
      totalPages: Number(res.headers.get("X-WP-TotalPages") || 1),
    };
  } catch (err) {
    markUnavailable(err instanceof Error ? (err.cause instanceof Error ? err.cause.message : err.message) : String(err));
    return null;
  }
}

/** Fetch every item of a collection (handles pagination, 100 per page). */
async function wpFetchAll(endpoint: string, tags: string[], query = ""): Promise<WPItem[] | null> {
  const first = await wpFetch<WPItem[]>(`${endpoint}?per_page=100&_embed=1${query}`, tags);
  if (!first) return null;
  const items = [...first.data];
  for (let page = 2; page <= Math.min(first.totalPages, 20); page++) {
    const next = await wpFetch<WPItem[]>(`${endpoint}?per_page=100&_embed=1&page=${page}${query}`, tags);
    if (next) items.push(...next.data);
  }
  return items;
}

// ───────────────────────── helpers ─────────────────────────

const ENTITIES: Record<string, string> = {
  "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#039;": "'", "&apos;": "'",
  "&nbsp;": " ", "&hellip;": "…", "&ndash;": "–", "&mdash;": "—",
  "&#8217;": "’", "&#8216;": "‘", "&#8220;": "“", "&#8221;": "”", "&#8211;": "–", "&#8212;": "—", "&#8230;": "…",
};

export function decodeEntities(str = ""): string {
  return str
    .replace(/&#(\d+);/g, (m, code) => ENTITIES[m] ?? String.fromCharCode(Number(code)))
    .replace(/&[a-z]+;/gi, (m) => ENTITIES[m] ?? m);
}

export function stripHtml(html = ""): string {
  return decodeEntities(html.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
}

/** Rewrites absolute links that point at the WP backend so they stay on the Next.js domain. */
function rewriteLinks(html = ""): string {
  if (!WP_URL) return html;
  const escaped = WP_URL.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return html.replace(new RegExp(`href="${escaped}(?!/wp-content)`, "g"), 'href="');
}

function field(item: WPItem, key: string): unknown {
  return item.acf?.[key] ?? item.meta?.[key];
}

function str(item: WPItem, key: string): string | undefined {
  const v = field(item, key);
  return typeof v === "string" && v.trim() ? v.trim() : undefined;
}

function num(item: WPItem, key: string): number | undefined {
  const v = Number(field(item, key));
  return Number.isFinite(v) && v !== 0 ? v : undefined;
}

/** Accepts an array, or a comma/newline separated string. */
function list(item: WPItem, key: string): string[] {
  const v = field(item, key);
  if (Array.isArray(v)) return v.map(String).filter(Boolean);
  if (typeof v === "string") return v.split(/[\n,]/).map((s) => s.trim()).filter(Boolean);
  return [];
}

/**
 * FAQs can come from an ACF repeater ([{question, answer}]) or from the
 * plain-text meta box in the bundled plugin using this format:
 *   Q: How fast can you get here?
 *   A: Usually within 20 minutes.
 */
function faqs(item: WPItem): FAQ[] {
  const v = field(item, "faqs");
  if (Array.isArray(v)) {
    return v
      .map((f: { question?: string; answer?: string }) => ({ question: f.question?.trim() || "", answer: f.answer?.trim() || "" }))
      .filter((f) => f.question && f.answer);
  }
  if (typeof v !== "string") return [];
  const out: FAQ[] = [];
  const re = /Q:\s*([\s\S]+?)\s*\n\s*A:\s*([\s\S]+?)(?=\n\s*Q:|$)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(v))) out.push({ question: m[1].trim(), answer: m[2].trim() });
  return out;
}

function image(item: WPItem) {
  const media = item._embedded?.["wp:featuredmedia"]?.[0];
  if (!media?.source_url) return undefined;
  return {
    url: media.source_url,
    alt: media.alt_text || stripHtml(item.title.rendered),
    width: media.media_details?.width,
    height: media.media_details?.height,
  };
}

/** Uses Yoast SEO data when the plugin is installed. */
function seo(item: WPItem): SeoData {
  const y = item.yoast_head_json;
  if (!y) return {};
  return {
    title: y.title ? decodeEntities(y.title) : undefined,
    description: y.description,
    ogImage: y.og_image?.[0]?.url,
    noindex: y.robots?.index === "noindex",
  };
}

// ───────────────────────── mappers ─────────────────────────

function toService(item: WPItem): Service {
  return {
    id: item.id,
    slug: item.slug,
    title: decodeEntities(item.title.rendered),
    excerpt: stripHtml(item.excerpt?.rendered),
    content: rewriteLinks(item.content.rendered),
    image: image(item),
    priceFrom: str(item, "price_from"),
    icon: str(item, "icon"),
    emergency: Boolean(field(item, "emergency")),
    faqs: faqs(item),
    seo: seo(item),
    modified: item.modified,
  };
}

function toLocation(item: WPItem): Location {
  return {
    id: item.id,
    slug: item.slug,
    title: decodeEntities(item.title.rendered),
    region: str(item, "region"),
    excerpt: stripHtml(item.excerpt?.rendered),
    content: rewriteLinks(item.content.rendered),
    postcodes: list(item, "postcodes"),
    neighborhoods: list(item, "neighborhoods"),
    landmarks: list(item, "landmarks"),
    responseTime: str(item, "response_time"),
    lat: num(item, "lat"),
    lng: num(item, "lng"),
    faqs: faqs(item),
    seo: seo(item),
    modified: item.modified,
  };
}

function toPost(item: WPItem): Post {
  const terms = item._embedded?.["wp:term"]?.flat() ?? [];
  return {
    id: item.id,
    slug: item.slug,
    title: decodeEntities(item.title.rendered),
    excerpt: stripHtml(item.excerpt?.rendered),
    content: rewriteLinks(item.content.rendered),
    date: item.date,
    modified: item.modified,
    author: item._embedded?.author?.[0]?.name,
    image: image(item),
    categories: terms.filter((t) => t.taxonomy === "category").map((t) => decodeEntities(t.name)),
    seo: seo(item),
  };
}

function toPage(item: WPItem): Page {
  return {
    id: item.id,
    slug: item.slug,
    title: decodeEntities(item.title.rendered),
    content: rewriteLinks(item.content.rendered),
    modified: item.modified,
    seo: seo(item),
  };
}

// ───────────────────────── public API ─────────────────────────

export async function getServices(): Promise<Service[]> {
  const items = await wpFetchAll("/wp/v2/services", ["services"], "&orderby=menu_order&order=asc");
  return items?.length ? items.map(toService) : fallbackServices;
}

export async function getService(slug: string): Promise<Service | null> {
  const services = await getServices();
  return services.find((s) => s.slug === slug) ?? null;
}

export async function getLocations(): Promise<Location[]> {
  const items = await wpFetchAll("/wp/v2/locations", ["locations"], "&orderby=title&order=asc");
  return items?.length ? items.map(toLocation) : fallbackLocations;
}

export async function getLocation(slug: string): Promise<Location | null> {
  const locations = await getLocations();
  return locations.find((l) => l.slug === slug) ?? null;
}

export async function getPosts(page = 1, perPage = 12): Promise<{ posts: Post[]; totalPages: number }> {
  const res = await wpFetch<WPItem[]>(`/wp/v2/posts?per_page=${perPage}&page=${page}&_embed=1`, ["posts"]);
  if (!res) return { posts: [], totalPages: 0 };
  return { posts: res.data.map(toPost), totalPages: res.totalPages };
}

export async function getAllPosts(): Promise<Post[]> {
  return (await wpFetchAll("/wp/v2/posts", ["posts"]))?.map(toPost) ?? [];
}

export async function getPost(slug: string): Promise<Post | null> {
  const res = await wpFetch<WPItem[]>(`/wp/v2/posts?slug=${encodeURIComponent(slug)}&_embed=1`, ["posts", `post:${slug}`]);
  return res?.data[0] ? toPost(res.data[0]) : null;
}

export async function getPage(slug: string): Promise<Page | null> {
  const res = await wpFetch<WPItem[]>(`/wp/v2/pages?slug=${encodeURIComponent(slug)}`, ["pages", `page:${slug}`]);
  return res?.data[0] ? toPage(res.data[0]) : null;
}

export async function getAllPages(): Promise<Page[]> {
  return (await wpFetchAll("/wp/v2/pages", ["pages"]))?.map(toPage) ?? [];
}
