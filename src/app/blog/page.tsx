/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { blogConfig } from "@/config/blog";
import { getPublishedPosts } from "@/lib/blog";
import { buildMetadata, absoluteUrl } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { CtaBanner } from "@/components/CtaBanner";

type Props = { searchParams: Promise<{ page?: string; category?: string }> };

const CATEGORIES = ["Home Security", "Business Security", "Car Keys", "Local Guides"];
const catSlug = (c: string) => c.toLowerCase().replace(/\s+/g, "-");

export async function generateMetadata({ searchParams }: Props) {
  const { page: pg, category } = await searchParams;
  const page = Number(pg || 1);
  const cat = CATEGORIES.find((c) => catSlug(c) === category);
  const base = cat ? `${cat} Tips from a Denver Locksmith` : "Denver Locksmith Blog: Security Tips & Advice";
  const qs = new URLSearchParams({ ...(cat ? { category: catSlug(cat) } : {}), ...(page > 1 ? { page: String(page) } : {}) }).toString();
  return buildMetadata({
    title: page > 1 ? `${base} – Page ${page}` : base,
    description: `Practical lock, key and security advice from ${siteConfig.name}, the Thornton-based Denver locksmith. Home, business and car key tips.`,
    path: `/blog${qs ? `?${qs}` : ""}`,
  });
}

export default async function BlogPage({ searchParams }: Props) {
  const { page: pg, category } = await searchParams;
  const cat = CATEGORIES.find((c) => catSlug(c) === category);
  const all = (await getPublishedPosts()).filter((p) => !cat || p.categories.includes(cat));
  const totalPages = Math.max(1, Math.ceil(all.length / blogConfig.postsPerPage));
  const page = Math.min(totalPages, Math.max(1, Number(pg || 1)));
  const posts = all.slice((page - 1) * blogConfig.postsPerPage, page * blogConfig.postsPerPage);
  const href = (p: number) => {
    const qs = new URLSearchParams({ ...(cat ? { category: catSlug(cat) } : {}), ...(p > 1 ? { page: String(p) } : {}) }).toString();
    return `/blog${qs ? `?${qs}` : ""}`;
  };

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `${siteConfig.name} Blog`,
          url: absoluteUrl("/blog"),
          publisher: { "@id": `${siteConfig.url}/#business` },
          blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: absoluteUrl(`/blog/${p.slug}`), datePublished: p.date })),
        }}
      />
      <Breadcrumbs items={[{ name: "Blog", path: "/blog" }, ...(cat ? [{ name: cat, path: href(1) }] : [])]} />
      <section className="container-page pb-16">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">{cat ? `${cat} Tips` : "Denver Locksmith Blog"}</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          Straightforward advice on locks, keys and security from our locksmiths in Thornton and Denver.
        </p>
        <nav aria-label="Blog categories" className="mt-6 flex flex-wrap gap-2">
          <Link href="/blog" className={`rounded-full border px-4 py-1.5 text-sm font-medium ${!cat ? "border-brand-700 bg-brand-700 text-white" : "border-slate-300 bg-white hover:border-brand-600"}`}>All</Link>
          {CATEGORIES.map((c) => (
            <Link key={c} href={`/blog?category=${catSlug(c)}`} className={`rounded-full border px-4 py-1.5 text-sm font-medium ${cat === c ? "border-brand-700 bg-brand-700 text-white" : "border-slate-300 bg-white hover:border-brand-600"}`}>{c}</Link>
          ))}
        </nav>
        {posts.length === 0 ? (
          <p className="mt-10 text-slate-600">No articles yet — check back soon.</p>
        ) : (
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="card flex h-full flex-col overflow-hidden p-0">
                  {p.image && <img src={p.image.url} alt={p.image.alt} width={600} height={315} loading="lazy" className="aspect-[1200/630] w-full object-cover" />}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">{p.categories[0]}</p>
                    <h2 className="mt-2 font-bold text-slate-900">{p.title}</h2>
                    <p className="mt-2 line-clamp-3 flex-1 text-sm text-slate-600">{p.excerpt}</p>
                    <p className="mt-4 text-xs text-slate-500">
                      <time dateTime={p.date}>{new Date(p.date).toLocaleDateString("en-US", { dateStyle: "medium", timeZone: "America/Denver" })}</time>
                      {p.readingMinutes ? ` · ${p.readingMinutes} min read` : ""}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {totalPages > 1 && (
          <nav aria-label="Pagination" className="mt-10 flex justify-center gap-4">
            {page > 1 && <Link href={href(page - 1)} className="btn-primary" rel="prev">← Newer</Link>}
            <span className="self-center text-sm text-slate-600">Page {page} of {totalPages}</span>
            {page < totalPages && <Link href={href(page + 1)} className="btn-primary" rel="next">Older →</Link>}
          </nav>
        )}
      </section>
      <CtaBanner />
    </>
  );
}
