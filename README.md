# Locksmith Website — Next.js front end + headless WordPress

WordPress is where you edit content. This Next.js app is the fast, SEO-optimised public website.

```
WordPress (cms.example.com)  ──REST API──▶  Next.js (www.example.com)
   Services / Locations / Pages               static pages + instant revalidation
   Leads inbox  ◀──── contact form ─────────   /contact
   save_post ─────── webhook ──────────────▶   /api/revalidate
```

## 1. Set up WordPress
1. Upload `wordpress/locksmith-headless.php` to `wp-content/plugins/locksmith-headless/` and activate it.
2. Add to `wp-config.php`:
   ```php
   define( 'LOCKSMITH_FRONTEND_URL', 'https://www.example.com' );
   define( 'LOCKSMITH_REVALIDATE_SECRET', 'a-long-random-string' );
   ```
3. **Settings → Permalinks** → choose "Post name" (needed for the REST API).
4. Optional: install **Yoast SEO**. Its titles and descriptions are used automatically.
5. Add content:
   - **Services**: one per service. Fill in title, content, excerpt, featured image and the "Local SEO Details" box (price, icon, FAQs). Use "Order" to sort them.
   - **Locations**: one per town or area you serve. **Write unique copy for each one**, plus ZIP codes, neighborhoods, landmarks, response time and lat/lng.
   - **Pages**: About, Privacy Policy, etc. Each is served at `/<slug>`.

The plugin also redirects visitors from the WordPress front end to your Next.js site and marks WordPress pages `noindex`, so Google doesn't see duplicate content.

## 2. Set up Next.js
```bash
cp .env.example .env.local   # fill in WORDPRESS_URL, NEXT_PUBLIC_SITE_URL, REVALIDATE_SECRET
npm install
npm run dev                  # http://localhost:3000
```
**Edit `src/config/site.ts`** with your business name, address, phone, hours, geo coordinates and reviews.
Your NAP (name, address, phone) must match your Google Business Profile exactly.

Until WordPress has content, the site shows the demo content in `src/config/fallback-content.ts`.

Deploy to Vercel (or any Node host) with `npm run build && npm start`. Set the same environment variables there.

**Hosting on Hostinger?** See [DEPLOY-HOSTINGER.md](DEPLOY-HOSTINGER.md).

**Google Search Console, Google Business Profile & ranking plan:** see [SEO-GOOGLE.md](SEO-GOOGLE.md).

## Local SEO features included
| Feature | Where |
|---|---|
| `Locksmith` (LocalBusiness) schema: NAP, geo, hours, areaServed, offer catalog, rating | `src/lib/seo.ts`, root layout |
| `Service`, `BreadcrumbList`, `FAQPage`, `BlogPosting`, `WebSite` schema | page components |
| City pages `/locations/[city]` | ZIPs, neighborhoods, map, nearby-area links |
| "Service in City" pages `/locations/[city]/[service]` | target searches like "car locksmith chatham" |
| Unique titles, descriptions and canonicals, plus Open Graph and Twitter cards | `buildMetadata()` |
| Yoast SEO overrides (title, description, noindex) | `src/lib/wordpress.ts` |
| 50 built-in blog articles (~1,500 words each) published on a schedule | `src/content/blog`, `src/config/blog.ts` |
| Auto `sitemap.xml` and `robots.txt` (preview deploys are blocked from indexing) | `src/app/sitemap.ts`, `robots.ts` |
| Click-to-call header, sticky mobile call bar, NAP in footer | components |
| geo meta tags, semantic `<address>`, breadcrumbs, internal linking mesh | |
| Static generation + ISR + instant webhook revalidation (fast Core Web Vitals) | |
| Booking page `/booking` + contact form → email to mdrakibahmed515@gmail.com (SMTP) and WordPress "Leads" | `src/app/booking`, `src/lib/leads.ts` |

## Launch checklist
- [ ] Replace all placeholder business details in `site.ts` (and `rating`: use real numbers or set it to `null`)
- [ ] Replace `public/og-image.png` and `public/logo.svg` / `src/app/icon.svg`
- [ ] Verify the site in Google Search Console and submit `/sitemap.xml`
- [ ] Set your Google Business Profile website to the home page, or to the matching `/locations/...` page for each location
- [ ] Test with Google's Rich Results Test
- [ ] Write unique content for each location (avoid copy-paste city pages)
