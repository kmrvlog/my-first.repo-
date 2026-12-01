import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCallBar } from "@/components/MobileCallBar";
import { JsonLd } from "@/components/JsonLd";
import { locksmithSchema, websiteSchema } from "@/lib/seo";
import { getLocations, getServices } from "@/lib/wordpress";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.homeTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  formatDetection: { telephone: true, address: true },
  // Search Console / Bing Webmaster verification (set in src/config/site.ts or env vars)
  verification: {
    ...(siteConfig.googleSiteVerification ? { google: siteConfig.googleSiteVerification } : {}),
    ...(siteConfig.bingSiteVerification ? { other: { "msvalidate.01": siteConfig.bingSiteVerification } } : {}),
  },
  other: {
    "geo.region": `${siteConfig.address.country}-${siteConfig.address.region}`,
    "geo.placename": siteConfig.address.city,
    "geo.position": `${siteConfig.geo.lat};${siteConfig.geo.lng}`,
    ICBM: `${siteConfig.geo.lat}, ${siteConfig.geo.lng}`,
  },
};

export const viewport: Viewport = { themeColor: "#0f1f4d", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [services, locations] = await Promise.all([getServices(), getLocations()]);
  return (
    <html lang={siteConfig.language} className={inter.variable}>
      <body className="bg-slate-50 font-sans text-slate-800 antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
        <JsonLd data={[locksmithSchema(services, locations), websiteSchema()]} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}
