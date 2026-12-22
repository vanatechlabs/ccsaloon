import type { Metadata, Viewport } from "next";
import { Navbar } from "@/components/layout/Navbar/Navbar";
import { Footer } from "@/components/layout/Footer/Footer";
import { SocialSidebar } from "@/components/layout/SocialSidebar/SocialSidebar";
import { FloatingContact } from "@/components/layout/FloatingContact/FloatingContact";
import { BookingProvider } from "@/components/layout/BookingDrawer/BookingDrawer";
import { LenisProvider } from "@/components/effects/LenisProvider/LenisProvider";
import { AosInit } from "@/components/effects/AosInit/AosInit";
import { SITE } from "@/data/site";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#3c3127",
  maximumScale: 5,
};

const TITLE = `${SITE.name} — Beauty & Salon by CityCalls | Ghaziabad, Noida & Delhi NCR`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITLE, template: `%s | ${SITE.name} — beauty & salon by CityCalls` },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "HiGlow", "beauty salon Ghaziabad", "salon in Raj Nagar", "bridal makeup Ghaziabad", "salon at home Noida",
    "hair spa", "keratin treatment", "facial", "waxing", "manicure pedicure", "CityCalls salon",
  ],
  openGraph: {
    siteName: SITE.name,
    type: "website",
    locale: "en_IN",
    title: TITLE,
    description: SITE.description,
    images: [{ url: "/assets/hero-bridal.jpg", width: 1200, height: 630, alt: "HiGlow — beauty & salon by CityCalls" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: SITE.description, images: ["/assets/hero-bridal.jpg"] },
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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: SITE.name,
  alternateName: "HiGlow — beauty & salon by CityCalls",
  description: SITE.description,
  url: SITE.url,
  telephone: SITE.phonesRaw[0],
  email: SITE.email,
  image: `${SITE.url}/assets/hero-bridal.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Raj Nagar",
    addressLocality: "Ghaziabad",
    addressRegion: "Uttar Pradesh",
    postalCode: "201002",
    addressCountry: "IN",
  },
  areaServed: ["Ghaziabad", "Noida", "Greater Noida", "Delhi"],
  openingHours: "Mo-Su 10:00-21:00",
  priceRange: "₹₹",
  parentOrganization: { "@type": "Organization", name: "CityCalls", url: "https://citycalls.in" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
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
        <BookingProvider>
          <Navbar />
          <SocialSidebar />
          <FloatingContact />
          <main className="relative pt-[68px] md:pt-[76px]">{children}</main>
          <Footer />
        </BookingProvider>
      </body>
    </html>
  );
}
