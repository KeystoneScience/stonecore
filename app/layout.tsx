import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://stonecore.io"),
  title: {
    default: "StoneCore — AI Lab & SaaS Holding Company",
    template: "%s | StoneCore",
  },
  description:
    "StoneCore is a holding company and AI lab building a portfolio of SaaS products. We research, incubate, and scale AI-native software for critical workflows.",
  keywords: [
    "StoneCore",
    "AI lab",
    "SaaS holding company",
    "portfolio",
    "applied AI",
    "software studio",
  ],
  authors: [{ name: "StoneCore" }],
  creator: "StoneCore",
  publisher: "StoneCore",
  alternates: {
    canonical: "/",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://stonecore.io/",
    title: "StoneCore — AI Lab & SaaS Holding Company",
    description:
      "We build a portfolio of AI-native SaaS products through research, incubation, and long-term ownership.",
    siteName: "StoneCore",
    images: [
      {
        url: "/og/stonecore-og.png",
        width: 1200,
        height: 630,
        alt: "StoneCore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@stonecore",
    creator: "@stonecore",
    title: "StoneCore — AI Lab & SaaS Holding Company",
    description:
      "We build a portfolio of AI-native SaaS products through research, incubation, and long-term ownership.",
    images: ["/og/stonecore-og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const SITE_URL = "https://stonecore.io/";
const ORG_ID = `${SITE_URL}#organization`;
const LOGO_PATH = "/images/stonecore-logo.png";
const LOGO_URL = new URL(LOGO_PATH, SITE_URL).toString();

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: "StoneCore",
  legalName: "StoneCore",
  description:
    "StoneCore is a holding company and AI lab that builds and scales AI-native SaaS products.",
  url: SITE_URL,
  logo: LOGO_URL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "28 Geary Street",
    addressLocality: "San Francisco",
    addressRegion: "CA",
    addressCountry: "US",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "partnerships",
    email: "hello@stonecore.io",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}#website`,
  inLanguage: "en-US",
  name: "StoneCore",
  description:
    "StoneCore is a holding company and AI lab building a portfolio of SaaS products.",
  url: SITE_URL,
  publisher: {
    "@id": ORG_ID,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
