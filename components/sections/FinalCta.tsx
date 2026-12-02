import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Rings } from "@/components/ui/Rings";
import { SplitText } from "@/components/ui/SplitText";
import { site } from "@/lib/site";

export function FinalCta({
  title = ["Let's Protect", "What Matters Most."],
  text = "Connect with Pearl Insurance Broker to discuss your insurance requirements and discover solutions tailored to your needs.",
}: {
  title?: [string, string];
  text?: string;
}) {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <div className="container">
        <div className="final-cta__panel">
          <div className="final-cta__art" aria-hidden="true">
            <Rings className="final-cta__rings" count={9} spin />
            <span className="final-cta__pearl" />
            <svg className="final-cta__arc" viewBox="0 0 600 600">
              <path d="M60 300a240 240 0 0 0 480 0" />
            </svg>
          </div>
          <div className="final-cta__content on-dark">
            <p className="eyebrow" data-reveal>
              Get in touch
            </p>
            <SplitText id="final-cta-title" className="h2" parts={[title[0], { text: title[1], className: "final-cta__em" }]} />
            <p className="final-cta__text" data-reveal>
              {text}
            </p>
            <div className="btn-row" data-reveal>
              <ButtonLink href="/contact-us/#enquire" variant="coral">
                Request a Consultation
              </ButtonLink>
              <ButtonLink href={site.contact.phoneHref} variant="outline-light" icon="phone">
                Call Our Team
              </ButtonLink>
            </div>
            <div className="final-cta__contacts" data-reveal>
              <a href={site.contact.phoneHref}>
                <Icon name="phone" /> {site.contact.phoneDisplay}
              </a>
              <a href={`mailto:${site.contact.email}`}>
                <Icon name="mail" /> {site.contact.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
