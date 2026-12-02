import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SplitText } from "@/components/ui/SplitText";
import { pillars } from "@/lib/content";

export function WhyPearl({ headingLevel = "h2" }: { headingLevel?: "h2" }) {
  return (
    <section className="section section--dark why" id="why-pearl" aria-labelledby="why-title">
      <div className="why__bg" aria-hidden="true" />
      <div className="container why__grid">
        <div className="why__intro">
          <div className="why__sticky">
            <p className="eyebrow" data-reveal>
              Why Choose Pearl
            </p>
            <SplitText as={headingLevel} id="why-title" className="h2" parts={["Advice built on", { text: "understanding your risk.", className: "why__accent" }]} />
            <p className="lead" data-reveal>
              We place a high value on developing strong relationships with our clients and insurers — providing personalised service at every stage, from risk identification and assessment to comprehensive coverage, competitive terms and seamless claim servicing.
            </p>
            <div data-reveal>
              <ButtonLink href="/contact-us/#enquire" variant="light">
                Speak with an Advisor
              </ButtonLink>
            </div>
          </div>
        </div>

        <ol className="why__list">
          {pillars.map((p, i) => (
            <li key={p.title} className="pillar" data-reveal style={{ "--reveal-delay": (i % 2) * 120 } as React.CSSProperties}>
              <div className="pillar__top">
                <span className="pillar__num">{String(i + 1).padStart(2, "0")}</span>
                <span className="pillar__icon" aria-hidden="true">
                  <Icon name={p.icon} />
                </span>
              </div>
              <h3 className="pillar__title">{p.title}</h3>
              <p className="pillar__text">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
