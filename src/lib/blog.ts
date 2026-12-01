import "server-only";
import { blogConfig } from "@/config/blog";
import { articles } from "@/content/blog";
import type { BlogArticle, BlogCategory } from "@/content/blog/types";
import type { Post } from "./types";
import { getAllPosts as getWordPressPosts } from "./wordpress";

const DAY = 86_400_000;

const categoryImage: Record<BlogCategory, string> = {
  "Home Security": "/images/residential-locksmith-denver.svg",
  "Business Security": "/images/commercial-locksmith-denver.svg",
  "Car Keys": "/images/automotive-locksmith-denver.svg",
  "Local Guides": "/images/denver-locksmith.svg",
};

/** Publish date for the n-th article (0-based) according to the schedule. */
function scheduledDate(index: number): Date {
  const launch = new Date(`${blogConfig.launchDate}T09:00:00-07:00`);
  if (index < blogConfig.initialBatch) return launch;
  const n = index - blogConfig.initialBatch + 1;
  const gap = 7 / Math.max(1, blogConfig.postsPerWeek);
  return new Date(launch.getTime() + Math.round(n * gap) * DAY);
}

function wordCount(html: string) {
  return html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
}

function toPost(a: BlogArticle, date: Date): Post {
  const iso = date.toISOString();
  return {
    id: 0,
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    content: a.content,
    date: iso,
    modified: iso,
    author: undefined,
    image: { url: categoryImage[a.category], alt: a.title, width: 1200, height: 630 },
    categories: [a.category],
    seo: { title: a.seoTitle, description: a.description },
    focusKeyphrase: a.focusKeyphrase,
    faqs: a.faqs,
    readingMinutes: Math.max(1, Math.round(wordCount(a.content) / 230)),
  };
}

/** All built-in articles with their scheduled dates (published or not). */
export function getScheduledArticles(): Post[] {
  const now = Date.now();
  return articles.map((a, i) => {
    const d = scheduledDate(i);
    return toPost(a, blogConfig.publishAllNow && d.getTime() > now ? new Date(Math.min(now, d.getTime())) : d);
  });
}

/** Published posts, newest first: built-in articles whose date has passed + WordPress posts. */
export async function getPublishedPosts(): Promise<Post[]> {
  const now = Date.now();
  const local = getScheduledArticles().filter((p) => new Date(p.date).getTime() <= now);
  const wp = await getWordPressPosts();
  const slugs = new Set(wp.map((p) => p.slug));
  return [...wp, ...local.filter((p) => !slugs.has(p.slug))].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime() || a.title.localeCompare(b.title),
  );
}

export async function getPublishedPost(slug: string): Promise<Post | null> {
  return (await getPublishedPosts()).find((p) => p.slug === slug) ?? null;
}

export async function getRelatedPosts(post: Post, limit = 3): Promise<Post[]> {
  const all = await getPublishedPosts();
  const same = all.filter((p) => p.slug !== post.slug && p.categories.some((c) => post.categories.includes(c)));
  const other = all.filter((p) => p.slug !== post.slug && !same.includes(p));
  return [...same, ...other].slice(0, limit);
}
