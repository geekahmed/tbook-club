import type { Metadata, Viewport } from "next";
import { Caveat, Figtree, Fraunces } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { siteConfig } from "@/config/site";
import { defaultLocale } from "@/i18n/config";
import { getDirection, getMessages } from "@/i18n";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", axes: ["opsz"] });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", display: "swap" });

const t = getMessages();

export const metadata: Metadata = {
  // Trailing slash keeps the repository path (/<repo>/) when relative URLs are resolved.
  metadataBase: new URL(`${siteConfig.url}/`),
  title: { default: t.meta.title, template: t.meta.titleTemplate },
  description: t.meta.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: t.meta.title,
    description: t.meta.description,
    url: "./",
    locale: "en_EG",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: t.meta.ogAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: t.meta.title,
    description: t.meta.description,
    images: ["/og.png"],
  },
  alternates: { canonical: "./" },
};

export const viewport: Viewport = {
  themeColor: "#1f3a2e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={defaultLocale} dir={getDirection()} className={`${fraunces.variable} ${figtree.variable} ${caveat.variable}`}>
      <body>
        <Header copy={t.nav} />
        <main id="main" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <Footer copy={t.footer} nav={t.nav} common={t.common} />
      </body>
    </html>
  );
}
