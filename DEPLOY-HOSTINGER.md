# Deploying on Hostinger

Hosting layout:

| Address | What runs there |
|---|---|
| `www.yourdomain.com` | Next.js site (what customers and Google see) |
| `cms.yourdomain.com` | WordPress (admin only, used to add content) |

> **Plan check:** the Next.js site needs a Hostinger plan that supports **Node.js web apps**: Business or Cloud (one Hostinger page also lists Unlimited), or a VPS.
> Static export will not work, because the contact form and instant updates need a running Node.js server.

## 1. WordPress on a subdomain
1. hPanel → **Domains → Subdomains** → create `cms`.
2. **Websites → Add Website → WordPress** → install on `cms.yourdomain.com`.
3. WordPress → **Settings → Permalinks → Post name** → Save.
4. Zip the `wordpress/` folder, then **Plugins → Add New → Upload** → activate "Locksmith Headless".
5. In **File Manager**, edit `wp-config.php` and add these lines above "That's all, stop editing":
   ```php
   define( 'LOCKSMITH_FRONTEND_URL', 'https://www.yourdomain.com' );
   define( 'LOCKSMITH_REVALIDATE_SECRET', 'make-up-a-long-random-password' );
   ```
6. Optional: install **Yoast SEO**.

## 2. Next.js site from GitHub
1. hPanel → **Websites → Add Website → Node.js web app → Deploy from GitHub**.
2. Connect GitHub and pick this repository, branch `main`.
3. Framework: **Next.js** (usually auto-detected).
   - Build command: `npm run build`
   - Start command: `npm start`
   - Node version: **22** or newer
4. Environment variables:
   ```
   WORDPRESS_URL=https://cms.yourdomain.com
   NEXT_PUBLIC_SITE_URL=https://www.yourdomain.com
   REVALIDATE_SECRET=the-same-password-as-in-wp-config
   SMTP_HOST=smtp.hostinger.com
   SMTP_PORT=465
   SMTP_USER=bookings@yourdomain.com
   SMTP_PASS=your-mailbox-password
   ```
   The `SMTP_*` values send booking emails to **mdrakibahmed515@gmail.com**. First create the mailbox in hPanel → **Emails**.
   Without SMTP, WordPress sends the email instead, which is more likely to land in spam.
5. Attach your main domain (`yourdomain.com` + `www`) and enable SSL.

Every push to `main` on GitHub triggers an automatic redeploy.

## 3. Adding content day to day
Log in at `https://cms.yourdomain.com/wp-admin`:
- **Services → Add New**: title, content, excerpt, featured image, plus the "Local SEO Details" box (price, icon, FAQs).
- **Locations → Add New**: one per town. Write unique text for each, plus ZIP codes, neighborhoods and response time.
- **Posts**: blog articles. **Pages**: About, Privacy Policy, etc.

Click **Publish** and the live site updates within seconds. No code or GitHub needed.

To change business details (name, phone, address, hours, rating), edit `src/config/site.ts` on GitHub (pencil icon) and commit. Hostinger then redeploys automatically.

## Moving an existing WordPress site off the main domain
If WordPress currently lives on `yourdomain.com`, migrate it to `cms.yourdomain.com` first. Use hPanel's site copy/migration tool or a migration plugin. After that, point the main domain at the Node.js app.
