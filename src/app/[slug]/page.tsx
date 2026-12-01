import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { getAllPages, getPage } from "@/lib/wordpress";
import { buildMetadata } from "@/lib/seo";
import type { Page } from "@/lib/types";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Prose } from "@/components/Prose";
import { CtaBanner } from "@/components/CtaBanner";

/** Any regular WordPress page (About, Privacy Policy, Pricing…) is served at /<slug>. */

type Props = { params: Promise<{ slug: string }> };

// Shown only until these pages exist in WordPress.
const fallbackPages: Record<string, Page> = {
  about: {
    id: 0, slug: "about", title: `About ${siteConfig.name}`, seo: {},
    content: `<p>${siteConfig.name} has been keeping homes, cars and businesses in ${siteConfig.address.city} secure since ${siteConfig.foundingYear}. We're a local, family-run team of licensed and insured locksmiths.</p>`,
  },
  "privacy-policy": {
    id: 0, slug: "privacy-policy", title: "Privacy Policy", seo: {},
    content: "<p>Add your privacy policy in WordPress (Pages → Privacy Policy).</p>",
  },
};

const RESERVED = new Set(["services", "locations", "blog", "contact", "api"]);

export async function generateStaticParams() {
  const pages = await getAllPages();
  const slugs = new Set([...pages.map((p) => p.slug), ...Object.keys(fallbackPages)]);
  return [...slugs].filter((s) => !RESERVED.has(s) && s !== "home").map((slug) => ({ slug }));
}

async function load(slug: string) {
  return (await getPage(slug)) ?? fallbackPages[slug] ?? null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await load((await params).slug);
  if (!page) return {};
  return buildMetadata({
    title: page.title,
    description: page.content.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 155),
    path: `/${page.slug}`,
    seo: page.seo,
  });
}

export default async function WpPage({ params }: Props) {
  const page = await load((await params).slug);
  if (!page) notFound();
  return (
    <>
      <Breadcrumbs items={[{ name: page.title, path: `/${page.slug}` }]} />
      <article className="container-page max-w-3xl pb-16">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">{page.title}</h1>
        <Prose html={page.content} className="mt-8" />
      </article>
      <CtaBanner />
    </>
  );
}
