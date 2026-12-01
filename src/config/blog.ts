/**
 * BLOG PUBLISHING SCHEDULE
 * ─────────────────────────
 * Publishing 50 articles on day one can look like mass-produced content to Google.
 * Instead, `initialBatch` articles go live on `launchDate`, then `postsPerWeek`
 * more appear automatically (the site re-checks every hour – no redeploy needed).
 *
 * Want everything live immediately? Set `publishAllNow: true`.
 */
export const blogConfig = {
  launchDate: "2026-12-01",
  initialBatch: 10,
  postsPerWeek: 2,
  publishAllNow: false,
  postsPerPage: 12,
};
