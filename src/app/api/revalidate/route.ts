import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

/**
 * On-demand revalidation webhook. WordPress calls this when content is saved
 * (see wordpress/locksmith-headless.php), so changes go live in seconds.
 *
 * POST /api/revalidate
 * Header: x-revalidate-secret: <REVALIDATE_SECRET>
 * Body:   { "type": "services" | "locations" | "posts" | "pages", "slug": "optional" }
 */
export async function POST(req: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || req.headers.get("x-revalidate-secret") !== secret) {
    return NextResponse.json({ ok: false, message: "Invalid secret" }, { status: 401 });
  }

  const body = (await req.json().catch(() => ({}))) as { type?: string; slug?: string };
  const allowed = ["services", "locations", "posts", "pages"];

  if (body.type && allowed.includes(body.type)) {
    revalidateTag(body.type, "max");
    if (body.slug) revalidateTag(`${body.type === "posts" ? "post" : "page"}:${body.slug}`, "max");
  } else {
    revalidateTag("wordpress", "max");
  }
  // Services & locations appear in the global layout (nav/footer/schema), so refresh every page.
  revalidatePath("/", "layout");

  return NextResponse.json({ ok: true, revalidated: body.type ?? "all", now: Date.now() });
}
