import Script from "next/script";
import { allProductions, siteData } from "@/data/site-data";

export function JsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: siteData.company.name,
      url: "https://fornarifilms.com.br",
      logo: "https://fornarifilms.com.br/logos/fornari-logo-horizontal.jpg",
      email: siteData.company.email,
      sameAs: [siteData.company.instagram]
    },
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: siteData.company.name,
      description: siteData.seo.description,
      telephone: siteData.company.whatsapp,
      areaServed: "BR"
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: siteData.daisy.name,
      jobTitle: siteData.daisy.subtitle,
      worksFor: {
        "@type": "Organization",
        name: siteData.company.name
      }
    },
    ...allProductions.map((production) => ({
      "@context": "https://schema.org",
      "@type": production.category === "Filmes" ? "Movie" : "CreativeWork",
      name: production.title,
      description: production.description,
      url: `https://fornarifilms.com.br/producoes/${production.slug}`,
      genre: production.category
    }))
  ];

  return (
    <Script id="json-ld" type="application/ld+json">
      {JSON.stringify(data)}
    </Script>
  );
}
