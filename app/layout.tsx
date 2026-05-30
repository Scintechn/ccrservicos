import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { business } from "@/lib/business";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${business.brandFull} — Remodelações e Obras no Norte de Portugal`,
  description:
    "CCR Serviços Gerais e Reformas: remodelações de cozinhas, casas de banho, obras comerciais e reabilitação no Porto, Braga, Viana do Castelo e Guimarães. Orçamentos gratuitos via WhatsApp.",
  metadataBase: new URL(business.siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    title: business.brandFull,
    description: business.tagline,
    locale: "pt_PT",
    type: "website",
    siteName: business.brandName,
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: business.legalName,
  url: business.siteUrl,
  telephone: business.phone.mobile.display,
  areaServed: business.serviceAreas.map((city) => ({
    "@type": "City",
    name: city,
  })),
  address: {
    "@type": "PostalAddress",
    addressRegion: "Norte",
    addressCountry: "PT",
  },
  description: business.tagline,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-PT" className={`${inter.variable} ${jakarta.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-white"
        >
          Saltar para o conteúdo
        </a>
        {children}
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
