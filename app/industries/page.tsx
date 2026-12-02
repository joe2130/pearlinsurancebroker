import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCta } from "@/components/sections/FinalCta";
import { ButtonLink } from "@/components/ui/Button";
import { industries } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Industries We Serve",
  description:
    "Pearl Insurance Broker serves manufacturing, hospitality, technology, energy, housing societies, pharmaceutical, construction, automobile, education, agriculture, F&B, engineering, shipping, textile and sports.",
  path: "/industries/",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries We Serve"
        title="Every sector has its own risks."
        accent="We know the difference."
        lead="We work with businesses across fifteen industries — understanding their operations and exposures before recommending the protection they need."
        crumbs={[{ label: "Industries" }]}
        image="/images/photos/corp-general.webp"
      >
        <ButtonLink href="/contact-us/?requirement=Corporate%20Insurance#enquire" variant="coral">
          Discuss your industry
        </ButtonLink>
      </PageHero>
      <section className="section">
        <div className="container">
          <ul className="ind-grid">
            {industries.map((ind, i) => (
              <li key={ind.name} className="ind-tile" data-reveal style={{ "--reveal-delay": (i % 3) * 90 } as React.CSSProperties}>
                <div className="ind-tile__media">
                  <Image src={`/images/photos/${ind.image}.webp`} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 400px" />
                  <span className="ind-tile__num">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="ind-tile__body">
                  <h2 className="ind-tile__title">{ind.name}</h2>
                  <p>{ind.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta title={["Don't see your industry?", "Let's talk."]} text="Our team advises businesses across sectors. Tell us about your operations and we'll help you understand your exposures." />
    </>
  );
}
