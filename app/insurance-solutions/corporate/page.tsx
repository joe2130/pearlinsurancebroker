import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { ProductCard, enquireHref } from "@/components/sections/ProductCard";
import { FinalCta } from "@/components/sections/FinalCta";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { corporateGroups, productsInGroup } from "@/lib/products";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Corporate Insurance",
  description:
    "Corporate insurance from Pearl Insurance Broker: General Insurance, Group Life, Employee Benefits, and Liability & Specialty covers such as D&O, CGL, Cyber and Professional Indemnity.",
  path: "/insurance-solutions/corporate/",
});

const requirementFor: Record<string, string> = {
  "general-insurance": "Corporate Insurance",
  "life-insurance": "Life Insurance",
  "employee-benefits": "Employee Benefits",
  "liability-specialty-insurance": "Liability Insurance",
};

// Logical order for the page
const order = ["general-insurance", "liability-specialty-insurance", "employee-benefits", "life-insurance"];

export default function CorporatePage() {
  const groups = order.map((id) => corporateGroups.find((g) => g.id === id)!);
  return (
    <>
      <PageHero
        eyebrow="Corporate Insurance"
        title="Insurance programmes built around"
        accent="how your business runs."
        lead="From the assets on your balance sheet to the people who drive your business — comprehensive cover, risk-improvement advice and claims support under one roof."
        crumbs={[{ label: "Insurance Solutions", href: "/insurance-solutions/" }, { label: "Corporate" }]}
        image="/images/photos/banner-corporate.webp"
      >
        <ButtonLink href={enquireHref("Corporate Insurance")} variant="coral">
          Request a Consultation
        </ButtonLink>
      </PageHero>

      <nav className="subnav" aria-label="Corporate insurance categories">
        <div className="container">
          <ul>
            {groups.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`}>
                  <Icon name={g.icon} />
                  {g.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {groups.map((g, gi) => {
        const items = productsInGroup(g.id);
        return (
          <section key={g.id} id={g.id} className={`section group-section ${gi % 2 ? "section--pearl" : ""}`} aria-labelledby={`${g.id}-title`}>
            <div className="container group-section__grid">
              <div className="group-section__intro">
                <div className="group-section__media" data-reveal="scale">
                  <Image src={g.image} alt="" fill sizes="(max-width: 1000px) 100vw, 420px" />
                  <span className="group-section__count">{items.length} covers</span>
                </div>
                <p className="eyebrow" data-reveal>
                  {String(gi + 1).padStart(2, "0")} · Corporate
                </p>
                <h2 id={`${g.id}-title`} className="h2" data-reveal>
                  {g.name}
                </h2>
                <p className="lead" data-reveal>
                  {g.summary}
                </p>
                <div data-reveal>
                  <ButtonLink href={enquireHref(requirementFor[g.id])} variant="teal" size="sm">
                    Enquire about {g.name}
                  </ButtonLink>
                </div>
              </div>
              <div className="p-grid p-grid--2">
                {items.map((p, i) => (
                  <ProductCard key={p.slug} product={p} index={i} />
                ))}
              </div>
            </div>
          </section>
        );
      })}
      <FinalCta />
    </>
  );
}
