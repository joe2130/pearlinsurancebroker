import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { ProductCard } from "@/components/sections/ProductCard";
import { FinalCta } from "@/components/sections/FinalCta";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  getGroup,
  getProduct,
  getProductPage,
  groupHref,
  products,
  productsInGroup,
  retailImages,
  type ContentBlock,
} from "@/lib/products";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const segment = p.group === "retail" ? "Retail" : "Corporate";
  return pageMeta({
    title: `${p.name} — ${segment} Insurance`,
    description: `${p.short} Speak to Pearl Insurance Broker for expert advice, tailored coverage and claims assistance.`,
    path: `/services/${slug}/`,
  });
}

/** Groups consecutive list items so they render as a single list. */
type Rendered =
  | { kind: "heading"; text: string; level: 2 | 3 }
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: { label?: string; text: string }[] };

function structure(blocks: ContentBlock[]): Rendered[] {
  const out: Rendered[] = [];
  for (const b of blocks) {
    if (b.type === "item") {
      const last = out[out.length - 1];
      if (last?.kind === "list") last.items.push({ label: b.label, text: b.text });
      else out.push({ kind: "list", items: [{ label: b.label, text: b.text }] });
    } else if (b.type === "heading" || b.type === "subheading") {
      out.push({ kind: "heading", text: b.text, level: b.type === "heading" ? 2 : 3 });
    } else {
      out.push({ kind: "paragraph", text: b.text });
    }
  }
  return out;
}

function ProductBody({ blocks }: { blocks: Rendered[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.kind === "heading") {
          const H = b.level === 2 ? "h2" : "h3";
          return (
            <H key={i} className={b.level === 2 ? "prose__h2" : "prose__h3"}>
              {b.text.replace(/^\d+\.\s*/, "")}
            </H>
          );
        }
        if (b.kind === "paragraph") return <p key={i}>{b.text}</p>;
        const labelled = b.items.every((it) => it.label);
        if (labelled && b.items.length >= 2) {
          return (
            <ul key={i} className="feature-grid">
              {b.items.map((it, j) => (
                <li key={j}>
                  <strong>{it.label}</strong>
                  <span>{it.text}</span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <ul key={i} className="check-list">
            {b.items.map((it, j) => (
              <li key={j}>
                <Icon name="check" />
                <span>
                  {it.label ? <strong>{it.label}: </strong> : null}
                  {it.text}
                </span>
              </li>
            ))}
          </ul>
        );
      })}
    </>
  );
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  const page = getProductPage(slug);
  if (!product || !page) notFound();

  const group = getGroup(product.group);
  const isRetail = product.group === "retail";
  const crumbs = [
    { label: "Insurance Solutions", href: "/insurance-solutions/" },
    isRetail
      ? { label: "Retail", href: "/insurance-solutions/retail/" }
      : { label: group.name, href: groupHref(group.id) },
    { label: product.name },
  ];
  const related = productsInGroup(product.group).filter((p) => p.slug !== slug).slice(0, 3);
  const blocks = structure(page.blocks);
  const image = retailImages[slug] ?? (isRetail ? "/images/photos/banner-family-india.webp" : group.image);

  return (
    <>
      <PageHero
        eyebrow={isRetail ? "Retail Insurance" : `Corporate · ${group.name}`}
        title={product.name}
        lead={product.short}
        crumbs={crumbs}
        image={image}
      >
        <a href="#enquire" className="btn btn--coral">
          <span>Request a Consultation</span>
          <span className="btn__icon" aria-hidden="true">
            <Icon name="arrow-right" />
          </span>
        </a>
        <a href={site.contact.phoneHref} className="btn btn--ghost">
          <span>{site.contact.phoneDisplay}</span>
          <span className="btn__icon" aria-hidden="true">
            <Icon name="phone" />
          </span>
        </a>
      </PageHero>

      <section className="section product">
        <div className="container product__grid">
          <article className="prose">
            {page.tagline ? <h2 className="prose__h2">{page.tagline}</h2> : null}
            {page.intro ? <p className="prose__intro">{page.intro}</p> : null}
            <ProductBody blocks={blocks} />

            <div className="product__note">
              <Icon name="alert" />
              <p>
                This is a summary for general information. Coverage, exclusions and conditions vary by insurer and policy wording — our team will help you
                understand the terms that apply to you.
              </p>
            </div>
          </article>

          <aside className="product__aside">
            <div className="product__sticky">
              <EnquiryForm
                id="enquire"
                title={`Enquire about ${product.name}`}
                subtitle="Get expert advice and a tailored quote."
                defaultRequirement={product.requirement}
                product={product.name}
              />
              <div className="aside-card">
                <p>Prefer to talk?</p>
                <a href={site.contact.phoneHref}>
                  <Icon name="phone" /> {site.contact.phoneDisplay}
                </a>
                <a href={site.contact.whatsappHref} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {related.length ? (
        <section className="section section--pearl related">
          <div className="container">
            <div className="section-head section-head--split">
              <div data-reveal>
                <p className="eyebrow">Related covers</p>
                <h2 className="h2">More in {isRetail ? "Retail Insurance" : group.name}</h2>
              </div>
              <div data-reveal>
                <Link className="link" href={isRetail ? "/insurance-solutions/retail/" : groupHref(group.id)}>
                  View all {isRetail ? "retail covers" : group.name} <Icon name="arrow-right" />
                </Link>
              </div>
            </div>
            <div className="p-grid">
              {related.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} tone={isRetail ? "coral" : "teal"} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <FinalCta />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: product.name,
          serviceType: product.name,
          description: page.intro ?? product.short,
          provider: { "@id": `${site.url}/#organization` },
          areaServed: "IN",
          url: `${site.url}/services/${slug}/`,
        }}
      />
    </>
  );
}
