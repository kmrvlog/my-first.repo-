/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { getPublishedPost, getPublishedPosts, getRelatedPosts } from "@/lib/blog";
import { articleSchema, buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Prose } from "@/components/Prose";
import { FaqList } from "@/components/FaqList";
import { CtaBanner } from "@/components/CtaBanner";
import { PhoneLink } from "@/components/PhoneLink";

// Scheduled articles become visible automatically: pages re-check hourly.
export const revalidate = 3600;
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPublishedPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPublishedPost((await params).slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image?.url,
    seo: post.seo,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.modified,
  });
}

export default async function PostPage({ params }: Props) {
  const post = await getPublishedPost((await params).slug);
  if (!post) notFound();
  const related = await getRelatedPosts(post);
  const date = new Date(post.date).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "America/Denver" });

  return (
    <>
      <JsonLd data={articleSchema(post)} />
      <Breadcrumbs items={[{ name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }]} />
      <div className="container-page grid gap-10 pb-12 lg:grid-cols-[1fr_300px]">
        <article>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">{post.categories[0]}</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">{post.title}</h1>
          <p className="mt-3 text-sm text-slate-500">
            <time dateTime={post.date}>{date}</time> · By the {siteConfig.name} team
            {post.readingMinutes ? ` · ${post.readingMinutes} min read` : ""}
          </p>
          {post.image && (
            <img src={post.image.url} alt={post.image.alt} width={post.image.width || 1200} height={post.image.height || 630} className="mt-8 h-auto w-full rounded-xl" fetchPriority="high" />
          )}
          <Prose html={post.content} className="mt-8" />
          {post.faqs && post.faqs.length > 0 && <FaqList faqs={post.faqs} title="Frequently Asked Questions" />}
        </article>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="card text-center">
            <p className="font-semibold text-slate-900">Need a locksmith now?</p>
            <p className="mt-1 text-sm text-slate-600">Open 24/7 across Denver and Thornton</p>
            <PhoneLink className="btn-primary mt-4 w-full justify-center" />
            <Link href="/booking" className="mt-3 block rounded-lg border border-brand-700 px-4 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50">Book Online</Link>
          </div>
          <div className="card">
            <p className="font-semibold text-slate-900">Our services</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/services/residential-locksmith-denver" className="text-brand-700 hover:underline">Residential Locksmith</Link></li>
              <li><Link href="/services/commercial-locksmith-denver" className="text-brand-700 hover:underline">Commercial Locksmith</Link></li>
              <li><Link href="/services/automotive-locksmith-denver" className="text-brand-700 hover:underline">Automotive Locksmith</Link></li>
              <li><Link href="/locations/thornton" className="text-brand-700 hover:underline">Locksmith in Thornton</Link></li>
            </ul>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="bg-white py-12">
          <div className="container-page">
            <h2 className="section-title">Related Articles</h2>
            <ul className="mt-6 grid gap-5 md:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="card block h-full">
                    <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">{p.categories[0]}</p>
                    <h3 className="mt-2 font-semibold text-slate-900">{p.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-600">{p.excerpt}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CtaBanner />
    </>
  );
}
