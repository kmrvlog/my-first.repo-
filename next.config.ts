import type { NextConfig } from "next";
import { normalizeUrl } from "./src/lib/url";

// Allow next/image to optimise media served from your WordPress install.
// normalizeUrl() accepts values with or without "https://", so a bare domain
// in the hosting panel can no longer crash the build.
const wpUrlString = normalizeUrl(process.env.WORDPRESS_URL);
const wpUrl = wpUrlString ? new URL(wpUrlString) : null;

const nextConfig: NextConfig = {
  images: {
    remotePatterns: wpUrl
      ? [{ protocol: wpUrl.protocol.replace(":", "") as "http" | "https", hostname: wpUrl.hostname, pathname: "/wp-content/uploads/**" }]
      : [],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
