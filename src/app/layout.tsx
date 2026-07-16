import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingWhatsapp } from "@/components/floating-whatsapp";
import { JsonLd } from "@/components/json-ld";
import { siteData } from "@/data/site-data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["500", "600", "700"]
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fornarifilms.com.br"),
  title: {
    default: siteData.seo.title,
    template: "%s | Fornari Films Co."
  },
  description: siteData.seo.description,
  keywords: siteData.seo.keywords,
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: siteData.seo.title,
    description: siteData.seo.description,
    url: "/",
    siteName: "Fornari Films Co.",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/logos/fornari-logo-horizontal.jpg",
        width: 1024,
        height: 1024,
        alt: "Logotipo Fornari Films Co."
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: siteData.seo.title,
    description: siteData.seo.description,
    images: ["/logos/fornari-logo-horizontal.jpg"]
  },
  icons: {
    icon: "/logos/fornari-logo-vertical.jpg",
    apple: "/logos/fornari-logo-vertical.jpg"
  },
  manifest: "/manifest.webmanifest"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased">
        <JsonLd />
        <Header />
        {children}
        <Footer />
        <FloatingWhatsapp />
        <Script id="structured-breadcrumb" type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Início",
                item: "https://fornarifilms.com.br/"
              }
            ]
          })}
        </Script>
      </body>
    </html>
  );
}
