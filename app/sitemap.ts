import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number][] = [
    ["/", 1],
    ["/insurance-solutions/", 0.9],
    ["/insurance-solutions/corporate/", 0.9],
    ["/insurance-solutions/retail/", 0.9],
    ["/about-us/", 0.7],
    ["/our-team/", 0.6],
    ["/industries/", 0.7],
    ["/claims-assistance/", 0.8],
    ["/insights/", 0.5],
    ["/contact-us/", 0.8],
    ["/privacy-policy/", 0.2],
    ["/terms-and-conditions/", 0.2],
    ["/disclaimer/", 0.2],
  ];
  return [
    ...pages.map(([path, priority]) => ({ url: `${site.url}${path}`, lastModified: now, priority })),
    ...products.map((p) => ({ url: `${site.url}/services/${p.slug}/`, lastModified: now, priority: 0.8 })),
  ];
}
