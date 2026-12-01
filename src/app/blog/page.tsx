import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getPosts } from "@/lib/wordpress";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

type Props = { searchParams: Promise<{ page?: string }> };

export async function generateMetadata({ searchParams }: Props) {
  const page = Number((await searchParams).page || 1);
  return buildMetadata({
    title: page > 1 ? `Home Security Tips & News – Page ${page}` : "Home Security Tips & Locksmith News",
    description: `Advice on locks, home security and car keys from the ${siteConfig.address.city} locksmiths at ${siteConfig.name}.`,
    path: page > 1 ? `/blog?page=${page}` : "/blog",
  });
}

export default async function BlogPage({ searchParams }: Props) {
  const page = Math.max(1, Number((await searchParams).page || 1));
  const { posts, totalPages } = await getPosts(page, 12);

  return (
    <>
      <Breadcrumbs items={[{ name: "Tips & News", path: "/blog" }]} />
      <section className="container-page pb-16">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Security Tips &amp; News</h1>
        {posts.length === 0 ? (
          <p className="mt-6 text-slate-600">No articles yet — check back soon.</p>
        ) : (
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="card block h-full overflow-hidden p-0">
                  {p.image && <Image src={p.image.url} alt={p.image.alt} width={600} height={340} className="aspect-video w-full object-cover" sizes="(min-width: 1024px) 360px, 100vw" />}
                  <div className="p-6">
                    <time dateTime={p.date} className="text-xs text-slate-500">{new Date(p.date).toLocaleDateString(siteConfig.locale.replace("_", "-"), { dateStyle: "medium" })}</time>
                    <h2 className="mt-1 font-semibold text-slate-900">{p.title}</h2>
                    <p className="mt-2 line-clamp-3 text-sm text-slate-600">{p.excerpt}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {totalPages > 1 && (
          <nav aria-label="Pagination" className="mt-10 flex justify-center gap-4">
            {page > 1 && <Link href={page === 2 ? "/blog" : `/blog?page=${page - 1}`} className="btn-primary" rel="prev">← Newer</Link>}
            {page < totalPages && <Link href={`/blog?page=${page + 1}`} className="btn-primary" rel="next">Older →</Link>}
          </nav>
        )}
      </section>
    </>
  );
}
