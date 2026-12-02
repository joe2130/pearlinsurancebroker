import type { Metadata } from "next";

/** Consistent per-page metadata with canonical URL and Open Graph. */
export function pageMeta({ title, description, path, absoluteTitle }: { title: string; description: string; path: string; absoluteTitle?: boolean }): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", images: [{ url: "/images/og-image.png", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description },
  };
}
