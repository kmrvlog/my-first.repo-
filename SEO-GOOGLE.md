# Google Search Console, Google Business Profile & Local SEO Plan

Site: **https://lockandkeysolution24.com** · Sitemap: **https://lockandkeysolution24.com/sitemap.xml**

> **Honest expectations:** nobody can guarantee page 1 on Google. Locksmith is one of the most
> competitive (and spam-heavy) local niches. The fastest route to page 1 is the **Google Maps
> "local pack"** through your Google Business Profile, often within weeks once verified and reviewed.
> Regular organic rankings for "Denver locksmith" usually take **3–6+ months** of consistent work.
> The website is now technically ready. The steps below are what move rankings.

---

## 1. Set up Google Search Console (15 minutes)

### Option A: Domain property (recommended, covers http/https/www)
1. Go to <https://search.google.com/search-console> → **Add property** → **Domain** → enter `lockandkeysolution24.com`.
2. Google shows a **TXT record** (looks like `google-site-verification=abc123...`). Copy it.
3. In **Hostinger hPanel** → **Domains** → your domain → **DNS / Nameservers** → **DNS records**:
   - Type: `TXT` · Name: `@` · Value: *paste the code* · TTL: default → **Add record**.
4. Back in Search Console, click **Verify**. (DNS can take from a few minutes up to a few hours.)

### Option B: HTML tag (if DNS is not on Hostinger)
1. Search Console → **Add property** → **URL prefix** → `https://lockandkeysolution24.com`.
2. Choose **HTML tag**. Copy only the `content="..."` value.
3. Hostinger → your Node.js app → **Environment variables** → add
   `GOOGLE_SITE_VERIFICATION=the-code`, then **redeploy**.
   (Or paste it into `googleSiteVerification` in `src/config/site.ts` and push.)
4. Click **Verify**.

### After verification
1. **Sitemaps** (left menu) → enter `sitemap.xml` → **Submit**.
   - The sitemap updates itself hourly and includes all service pages, all 31 area pages,
     service-in-area pages and each blog post once it is published.
2. **URL Inspection** → paste each URL below → **Request indexing** (once per URL):
   - `https://lockandkeysolution24.com/`
   - `/services/residential-locksmith-denver`
   - `/services/commercial-locksmith-denver`
   - `/services/automotive-locksmith-denver`
   - `/locations/thornton` and `/locations/denver`
   - `/blog`
3. Check back weekly:
   - **Pages**: make sure important pages are "Indexed".
   - **Performance**: see which searches show your site.
   - **Core Web Vitals / HTTPS**: should be green.

### Bing (also powers ChatGPT search, DuckDuckGo and Yahoo)
<https://www.bing.com/webmasters> → **Import from Google Search Console**. It takes one click once GSC is verified.
(Optional: set `BING_SITE_VERIFICATION` if you verify by meta tag instead.)

---

## 2. Google Business Profile: the #1 local ranking factor

1. Create or claim it at <https://business.google.com>.
2. **Business name:** exactly `Lock and Key Solutions`. Do **not** add keywords like "Denver 24/7 Locksmith";
   Google suspends profiles for that.
3. **Primary category:** `Locksmith`. Secondary categories, only if you offer them: `Key duplication service`, `Safe & vault shop`.
4. **Address: important.** Only show `9091 Washington St, Thornton, CO 80229` if customers can actually
   visit a staffed location there during posted hours. If you work from vans or a home, choose
   **"I deliver goods and services to my customers"**, **hide the address** and add service areas
   (Thornton, Denver, Northglenn, Westminster, etc.). Locksmiths are closely policed by Google, and
   wrong address settings are the most common reason profiles get suspended.
5. **Phone:** `(303) 586-1503` · **Website:** `https://lockandkeysolution24.com` · **Hours:** Open 24 hours (only if true).
6. **Services:** add Residential, Commercial and Automotive locksmith, plus lockouts, rekeying, car key replacement and so on.
7. **Photos:** real photos of your van, team, tools and finished jobs. No stock photos.
8. Post an update weekly (link to a new blog article or a seasonal tip).
9. When the profile is live, send me the profile link. I'll add it to the site's schema and footer (`googleBusinessUrl`).

## 3. Reviews: the fastest ranking boost
- Ask **every** happy customer for a Google review (text them the review link right after the job).
- Reply to every review, good or bad, within a day or two.
- **Never** buy, swap or write fake reviews; it can get the profile suspended.
- Once you have real reviews, put the real numbers in `rating` in `src/config/site.ts` and the site will show them in its schema.

## 4. Citations (NAP consistency)
List the business with the **exact same Name, Address (or service area) and Phone** on:
Apple Business Connect · Bing Places · Yelp · BBB · Facebook · Nextdoor · Angi · Thumbtack · Yellow Pages · Chamber of Commerce (Thornton / North Metro Denver).
Inconsistent details (old numbers, "St" vs "Street") weaken rankings.

## 5. Links and mentions
- Join the Thornton or North Metro Chamber of Commerce (directory link).
- Sponsor a local school, sports team or community event (often comes with a website link).
- Partner with realtors, property managers and HOAs. They often link to trusted vendors.
- Avoid paid link schemes and "SEO packages" that promise hundreds of backlinks.

## 6. What the website already does
- `Locksmith` (LocalBusiness) schema with address, geo, 24/7 hours, phone, service area, services and contact point
- `Service`, `BreadcrumbList`, `FAQPage` and `BlogPosting` schema
- Unique, Yoast-style titles (≤60 chars) and meta descriptions (120–156 chars) on every page
- 31 area pages + 93 service-in-area pages + 3 detailed service pages
- 50 blog articles (~1,500 words each) publishing on a schedule: 10 live now, then 2 per week until April 2027
- Auto sitemap and robots.txt, canonical URLs, fast static pages, mobile click-to-call

**Test the schema:** <https://search.google.com/test/rich-results> and <https://validator.schema.org> (paste any page URL).

## 7. Blog schedule
Controlled in `src/config/blog.ts`:
- `initialBatch: 10`: articles live on launch day
- `postsPerWeek: 2`: new articles appear automatically (no redeploy needed)
- `publishAllNow: true`: publishes every article immediately (not recommended for a brand-new domain)

## 8. Monthly checklist
- [ ] Check Search Console → Performance and Pages
- [ ] Reply to all new reviews; ask recent customers for reviews
- [ ] Post 2–4 Google Business Profile updates
- [ ] Add photos of recent jobs to the profile
- [ ] Check that phone, hours and address are identical everywhere
