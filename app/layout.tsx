import { cookies } from "next/headers";
import type { Metadata } from "next";
import "./globals.css";
import "./catalog.css";
import "./privacy.css";
import "./storefront.css";
import "./layout-refinement.css";
import "./side-cart.css";
import "./modern-storefront.css";
import { Sora, Source_Sans_3 } from "next/font/google";

const sora = Sora({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-sora",
});
const sourceSans = Source_Sans_3({
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-source-sans",
});
import { siteUrl } from "@/lib/config/site";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { CookieConsentProvider } from "@/components/privacy/cookie-consent";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Katukina - Tribal Rapé, Mapacho, Kambo, Sananga, Shamanic Tools & Incenses",
    template: "%s | Katukina",
  },
  description:
    "Discover Katukina: incense, botanicals and objects connecting nature, culture and everyday rituals. Explore the collection and its origins.",
  alternates: { canonical: "/" },
  robots: { index: process.env.SITE_INDEXABLE === "true", follow: true },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Katukina",
    title:
      "Katukina - Tribal Rapé, Mapacho, Kambo, Sananga, Shamanic Tools & Incenses",
    description: "Nature, tradition and connection in every discovery.",
    images: [
      {
        url: "/images/original-background.jpg",
        alt: "Katukina geometric pattern",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Katukina - Tribal Rapé, Mapacho, Kambo, Sananga, Shamanic Tools & Incenses",
    images: ["/images/original-background.jpg"],
  },
};
export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const preferences = await cookies();
  const stored = preferences.get("katukina_destination")?.value ??
    preferences.get("katukina_estimated_destination")?.value;
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${sora.variable} ${sourceSans.variable}`}
    >
      <body>
        <CookieConsentProvider>
          <SiteHeader destination={stored === "none" ? "" : stored || ""} />
          {children}
          <SiteFooter />
        </CookieConsentProvider>
      </body>
    </html>
  );
}
