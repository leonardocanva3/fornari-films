import type { MetadataRoute } from "next";
import { allProductions } from "@/data/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://fornarifilms.com.br";
  const staticRoutes = ["", "/producoes", "/projetos", "/sobre", "/contato"];
  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: new Date()
    })),
    ...allProductions.map((production) => ({
      url: `${base}/producoes/${production.slug}`,
      lastModified: new Date()
    }))
  ];
}
