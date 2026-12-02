import { PageHero } from "@/components/sections/PageHero";
import { ProductCard, enquireHref } from "@/components/sections/ProductCard";
import { FinalCta } from "@/components/sections/FinalCta";
import { Faq } from "@/components/sections/Faq";
import { ButtonLink } from "@/components/ui/Button";
import { productsInGroup } from "@/lib/products";
import { faqs } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Retail Insurance — Health, Life, Motor, Travel & Home",
  description:
    "Personal insurance from Pearl Insurance Broker: term life, floater and individual health, top-up, critical illness, personal accident, travel, home and motor insurance.",
  path: "/insurance-solutions/retail/",
});

export default function RetailPage() {
  const items = productsInGroup("retail");
  return (
    <>
      <PageHero
        eyebrow="Retail Insurance"
        title="Protection for you,"
        accent="your family and your home."
        lead="Health, life, motor, travel and home insurance — with honest guidance on the cover that fits your life stage and budget."
        crumbs={[{ label: "Insurance Solutions", href: "/insurance-solutions/" }, { label: "Retail" }]}
        image="/images/photos/banner-family-india.webp"
        focus="50% 40%"
      >
        <ButtonLink href={enquireHref("Health Insurance")} variant="coral">
          Talk to an Advisor
        </ButtonLink>
      </PageHero>
      <section className="section">
        <div className="container">
          <div className="p-grid">
            {items.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} tone="coral" />
            ))}
          </div>
        </div>
      </section>
      <Faq items={faqs.filter((_, i) => [0, 2, 5].includes(i))} title="Questions about personal insurance." />
      <FinalCta />
    </>
  );
}
