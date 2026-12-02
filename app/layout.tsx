import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileCta } from "@/components/layout/MobileCta";
import { ChatWidget } from "@/components/layout/ChatWidget";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/lib/site";

import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/components.css";
import "@/styles/home.css";
import "@/styles/pages.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap", weight: ["500", "600", "700", "800"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Pearl Insurance Broker | Insurance & Risk Management Solutions",
    template: "%s | Pearl Insurance Broker",
  },
  description:
    "Pearl Insurance Broker provides corporate and retail insurance solutions and risk management strategies — General, Life, Employee Benefits, Liability, Health, Motor and more. Offices in New Delhi and Jaipur.",
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    url: "/",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630, alt: "Pearl Insurance Broker — Risk Management & Beyond" }],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "InsuranceAgency",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/brand/pearl-logo.png`,
  image: `${site.url}/images/og-image.png`,
  description: site.description,
  foundingDate: String(site.foundingYear),
  telephone: "+91-8178157638",
  email: site.contact.email,
  areaServed: "IN",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.offices[1].street,
    addressLocality: site.offices[1].locality,
    addressRegion: site.offices[1].region,
    postalCode: site.offices[1].postalCode,
    addressCountry: "IN",
  },
  department: [
    {
      "@type": "InsuranceAgency",
      name: `${site.name} — ${site.offices[0].label}`,
      telephone: "+91-8178157638",
      address: {
        "@type": "PostalAddress",
        streetAddress: site.offices[0].street,
        addressLocality: site.offices[0].locality,
        addressRegion: site.offices[0].region,
        postalCode: site.offices[0].postalCode,
        addressCountry: "IN",
      },
    },
  ],
  sameAs: site.social.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${manrope.variable} ${inter.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Flag JS before first paint so reveal styles never hide content for no-JS visitors */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen, Grammarly) inject
          attributes on <body> before React hydrates; ignore those attribute-only diffs. */}
      <body suppressHydrationWarning>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCta />
        <ChatWidget />
        <RevealObserver />
        <JsonLd data={orgSchema} />
      </body>
    </html>
  );
}
