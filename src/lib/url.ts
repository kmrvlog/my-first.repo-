/**
 * Normalises a URL coming from an environment variable.
 * Hosting panels often store values like "example.com" or "www.example.com/"
 * without a protocol, which makes `new URL()` throw and breaks the build.
 *
 *   "lockandkeysolution24.com"   → "https://lockandkeysolution24.com"
 *   " https://cms.example.com/ " → "https://cms.example.com"
 *   "localhost:3000"             → "http://localhost:3000"
 *   "" / undefined / garbage     → undefined
 */
export function normalizeUrl(value: string | undefined | null): string | undefined {
  let v = (value ?? "").trim().replace(/^["']|["']$/g, "");
  if (!v) return undefined;
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(v)) {
    const isLocal = /^(localhost|127\.0\.0\.1|0\.0\.0\.0)(:\d+)?(\/|$)/i.test(v);
    v = `${isLocal ? "http" : "https"}://${v.replace(/^\/+/, "")}`;
  }
  try {
    const u = new URL(v);
    if (u.protocol !== "http:" && u.protocol !== "https:") return undefined;
    return `${u.origin}${u.pathname}`.replace(/\/+$/, "");
  } catch {
    return undefined;
  }
}
