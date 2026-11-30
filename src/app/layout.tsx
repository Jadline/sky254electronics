import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import Script from "next/script";
import { siteUrl } from "@/config/site";
import "./globals.css";

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
});

const description =
  "Phones, TVs, fridges, CCTV and accessories in Nairobi. Pay with M-Pesa, with same-day delivery in Nairobi.";

export const metadata: Metadata = {
  // Relative links in metadata (canonical, Open Graph) are made absolute with this.
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sky254 Electronics",
    template: "%s | Sky254 Electronics",
  },
  description,
  // Each page sets its own canonical link (alternates.canonical).
  openGraph: {
    type: "website",
    siteName: "Sky254 Electronics",
    locale: "en_KE",
    title: "Sky254 Electronics",
    description,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${rubik.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        {children}
        {/*
          Google Consent Mode defaults: everything denied until the visitor accepts on the CookieYes
          banner, which then updates it. It must run before CookieYes and the Google tag (scripts with
          beforeInteractive run in the order they appear here). With "Allow Google tags to fire before
          consent" on in CookieYes, the Google tag still loads, but sets no cookies until consent, which
          lets Google detect it and model conversions. CookieYes reports "Default consent not set" without this.
        */}
        <Script id="consent-default" strategy="beforeInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;` +
            `gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",functionality_storage:"denied",personalization_storage:"denied",security_storage:"granted",wait_for_update:2000});` +
            `gtag("set","ads_data_redaction",true);gtag("set","url_passthrough",true);`}
        </Script>
        {/* CookieYes consent banner. It loads before the analytics tags so it can hold them back until the visitor agrees. */}
        <Script
          id="cookieyes"
          src="https://cdn-cookieyes.com/client_data/72604d4879e68a40015de4f9cf4cde4f/script.js"
          strategy="beforeInteractive"
        />
      </body>
    </html>
  );
}
