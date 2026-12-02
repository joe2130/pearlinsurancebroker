import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SplitText } from "@/components/ui/SplitText";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/lib/site";

export interface Crumb {
  label: string;
  href?: string;
}

const DEFAULT_IMAGE = "/images/photos/banner-handshake.webp";

/**
 * Inner-page hero: a single photo banner styled like the homepage hero slides
 * (rounded card, photo with dark gradient, white copy), without the carousel.
 */
export function PageHero({
  eyebrow,
  title,
  accent,
  lead,
  crumbs,
  image = DEFAULT_IMAGE,
  focus,
  children,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  lead?: string;
  crumbs: Crumb[];
  /** Banner photo (public path) */
  image?: string;
  /** CSS object-position for the photo, e.g. "60% 40%" */
  focus?: string;
  children?: ReactNode;
}) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...crumbs];
  return (
    <section className="banner-hero">
      <div className="container">
        <div className="banner-hero__card">
          <div className="banner-hero__media" aria-hidden="true">
            <Image src={image} alt="" fill preload sizes="(max-width: 1320px) 100vw, 1280px" style={{ objectPosition: focus ?? "center" }} className="banner-hero__img" />
          </div>
          <div className="banner-hero__copy">
            <nav className="crumbs" aria-label="Breadcrumb" data-reveal="fade">
              <ol>
                {all.map((c, i) =>
                  c.href && i < all.length - 1 ? (
                    <li key={c.label}>
                      <Link href={c.href}>{c.label}</Link>
                    </li>
                  ) : (
                    <li key={c.label} aria-current="page">
                      {c.label}
                    </li>
                  )
                )}
              </ol>
            </nav>
            {eyebrow ? (
              <p className="eyebrow" data-reveal style={{ "--reveal-delay": 80 } as React.CSSProperties}>
                {eyebrow}
              </p>
            ) : null}
            <SplitText
              as="h1"
              className="banner-hero__title"
              immediate
              delay={100}
              parts={accent ? [title, { text: accent, className: "hero-slide__accent" }] : [title]}
            />
            {lead ? (
              <p className="banner-hero__text" data-reveal style={{ "--reveal-delay": 450 } as React.CSSProperties}>
                {lead}
              </p>
            ) : null}
            {children ? (
              <div className="btn-row banner-hero__ctas" data-reveal style={{ "--reveal-delay": 600 } as React.CSSProperties}>
                {children}
              </div>
            ) : null}
          </div>
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            ...(c.href ? { item: `${site.url}${c.href}` } : {}),
          })),
        }}
      />
    </section>
  );
}
