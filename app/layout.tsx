import type { Metadata } from "next";
import { BUSINESS } from "@/lib/content";
import "./globals.css";

const SITE_URL = "https://solaceviewhomes.ephoenix.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${BUSINESS.name} — ${BUSINESS.tagline}`,
  description:
    "Solace View Homes offers 24 hour skilled nursing, comprehensive rehabilitation and personalized one-on-one care in a comfortable home-like setting in Saginaw, Michigan.",
  // Site is pre-launch ("Opening Soon") — keep it out of search results until
  // the business is ready to go live. robots.ts blocks crawling at the route
  // level; this blocks indexing even if a page is somehow linked to directly.
  robots: { index: false, follow: false },
  openGraph: {
    title: `${BUSINESS.name} — ${BUSINESS.tagline}`,
    description:
      "Short-term and long-term residential care and rehabilitation in Saginaw, Michigan.",
    url: SITE_URL,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link
          href="https://db.onlinewebfonts.com/c/1cd1e7d71e048159076fd90b39846902?family=Open+Sauce+One"
          rel="stylesheet"
        />
        <link
          href="https://db.onlinewebfonts.com/c/42acf9aa4a6dc2f2886a3f682e337ead?family=Open+Sauce+One+Bold"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
