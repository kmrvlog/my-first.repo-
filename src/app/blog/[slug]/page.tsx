import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { getAllPosts, getPost } from "@/lib/wordpress";
import { articleSchema, buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Prose } from "@/components/Prose";
import { CtaBanner } from "@/components/CtaBanner";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getAllPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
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
  const post = await getPost((await params).slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd data={articleSchema(post)} />
      <Breadcrumbs items={[{ name: "Tips & News", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }]} />
      <article className="container-page max-w-3xl pb-16">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">{post.title}</h1>
        <p className="mt-3 text-sm text-slate-500">
          <time dateTime={post.date}>{new Date(post.date).toLocaleDateString(siteConfig.locale.replace("_", "-"), { dateStyle: "long" })}</time>
          {post.author && <> · {post.author}</>}
        </p>
        {post.image && <Image src={post.image.url} alt={post.image.alt} width={post.image.width || 1200} height={post.image.height || 630} className="mt-8 rounded-xl" priority sizes="(min-width: 768px) 768px, 100vw" />}
        <Prose html={post.content} className="mt-8" />
      </article>
      <CtaBanner />
    </>
  );
}
