import type { Metadata, Viewport } from "next";
import { Navbar } from "@/components/layout/Navbar/Navbar";
import { Footer } from "@/components/layout/Footer/Footer";
import { SocialSidebar } from "@/components/layout/SocialSidebar/SocialSidebar";
import { FloatingContact } from "@/components/layout/FloatingContact/FloatingContact";
import { BookingProvider } from "@/components/layout/BookingDrawer/BookingDrawer";
import { LenisProvider } from "@/components/effects/LenisProvider/LenisProvider";
import { AosInit } from "@/components/effects/AosInit/AosInit";
import { SiteContentProvider } from "@/components/content/SiteContentProvider";
import { buildSite } from "@/data/site";
import { buildLocations } from "@/data/locations";
import { getContent } from "@/lib/content";
import { mediaUrl } from "@/lib/media";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#3c3127",
  maximumScale: 5,
};

// Default title, description and share image (each page can override them in
// Admin → SEO Manager → HiGlow Website).
export async function generateMetadata(): Promise<Metadata> {
  const { seo, settings } = await getContent();
  const site = buildSite(settings);
  const image = mediaUrl(seo.shareImage) || "/assets/hero-bridal.jpg";
  return {
    metadataBase: new URL(site.url),
    title: { default: seo.homeTitle, template: `%s | ${site.name} — beauty & salon by CityCalls` },
    description: seo.homeDescription,
    applicationName: site.name,
    keywords: [
      "HiGlow", "beauty salon Ghaziabad", "salon in Raj Nagar", "bridal makeup Ghaziabad", "salon at home Noida",
      "hair spa", "keratin treatment", "facial", "waxing", "manicure pedicure", "CityCalls salon",
    ],
    openGraph: {
      siteName: site.name,
      type: "website",
      locale: "en_IN",
      title: seo.homeTitle,
      description: seo.homeDescription,
      images: [{ url: image, width: 1200, height: 630, alt: "HiGlow — beauty & salon by CityCalls" }],
    },
    twitter: { card: "summary_large_image", title: seo.homeTitle, description: seo.homeDescription, images: [image] },
    icons: {
      icon: [
        { url: "/favicon.ico" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      ],
      apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
    },
    manifest: "/site.webmanifest",
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const content = await getContent();
  const site = buildSite(content.settings);
  const { cities } = buildLocations(content.locations, content.subLocations);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: site.name,
    alternateName: "HiGlow — beauty & salon by CityCalls",
    description: content.seo.homeDescription,
    url: site.url,
    telephone: site.phonesRaw[0],
    email: site.email,
    image: `${site.url}/assets/hero-bridal.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Raj Nagar",
      addressLocality: "Ghaziabad",
      addressRegion: "Uttar Pradesh",
      postalCode: "201002",
      addressCountry: "IN",
    },
    areaServed: cities.map((c) => c.name),
    openingHours: "Mo-Su 10:00-21:00",
    priceRange: "₹₹",
    sameAs: [site.socials.instagram, site.socials.facebook, site.socials.youtube].filter((u) => u && !/^https?:\/\/(www\.)?(instagram|facebook)\.com\/?$/.test(u)),
    parentOrganization: { "@type": "Organization", name: "CityCalls", url: "https://citycalls.in" },
  };
  return (
    // data-scroll-behavior: page changes jump instantly, not through the smooth scroll.
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* Loaded as <link> (not a CSS @import): Next's CSS pipeline drops the
            Lato @import, and components reference these families by name. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&display=swap"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;600;700&family=Roboto:wght@300;400;500;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      {/* Browser extensions (e.g. ColorZilla adds cz-shortcut-listen) put attributes on
          <body> before React loads; ignore those, not real mismatches. */}
      <body suppressHydrationWarning>
        {/* <Preloader /> and <TopBar /> are disabled on the live site; see components/layout. */}
        <LenisProvider />
        <AosInit />
        <SiteContentProvider content={{ settings: content.settings, catalog: content.catalog, locations: content.locations, subLocations: content.subLocations }}>
        <BookingProvider>
          <Navbar />
          <SocialSidebar />
          <FloatingContact />
          <main className="relative pt-[68px] md:pt-[76px]">{children}</main>
          <Footer />
        </BookingProvider>
        </SiteContentProvider>
      </body>
    </html>
  );
}
