import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { GoogleTagManager } from "@/components/site/GoogleTagManager";
import { SiteSmoothScroll } from "@/components/site/SiteSmoothScroll";
import { CrispChat } from "@/components/support/CrispChat";
import { siteUrl } from "@/lib/site/metadata";
import { getRequestLocale } from "@/lib/site/request-locale";
import "./globals.css";

const rethinkSans = localFont({
  src: "./fonts/rethink-sans.woff2",
  variable: "--rethink-sans",
  weight: "100 900",
});

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk.woff2",
  variable: "--space-grotesk",
  weight: "100 900",
});
const instrumentSerif = localFont({
  src: "./fonts/instrument-serif-italic.ttf",
  variable: "--instrument-serif",
  weight: "400",
  style: "italic",
  preload: false,
});

export const metadata: Metadata = {
  title: "Mundpay",
  applicationName: "Mundpay",
  appleWebApp: { title: "Mundpay" },
  icons: [{ url: "/favicon.avif", type: "image/avif" }],
};

export const viewport: Viewport = { themeColor: "#050700" };

const organizationJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Mundpay",
  url: new URL("/", siteUrl).href,
  logo: new URL("/favicon.avif", siteUrl).href,
}).replace(/</g, "\\u003c");

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const locale = await getRequestLocale();

  return (
    <html lang={locale}>
      <body className={[rethinkSans.variable, spaceGrotesk.variable, instrumentSerif.variable].join(" ")}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: organizationJsonLd }} />
        <GoogleTagManager containerId={process.env.GTM_CONTAINER_ID?.trim()} />
        <SiteSmoothScroll />
        <CrispChat websiteId={process.env.CRISP_WEBSITE_ID?.trim()} />
        {children}
      </body>
    </html>
  );
}
