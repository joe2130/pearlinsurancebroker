import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SplitText } from "@/components/ui/SplitText";
import { site } from "@/lib/site";

export const claimSteps = [
  { title: "Report Your Claim", text: "Contact the Pearl team as soon as possible and share the relevant details of the incident and your policy.", icon: "phone" as const },
  { title: "Guidance & Documentation", text: "Receive assistance with the required claim documentation, intimation to the insurer and next steps.", icon: "clipboard" as const },
  { title: "Claims Support", text: "Get assistance throughout the claims process — including coordination with the insurer and surveyor.", icon: "handshake" as const },
];

export function Claims({ showCta = true }: { showCta?: boolean }) {
  return (
    <section className="section claims" id="claims" aria-labelledby="claims-title">
      <div className="container claims__grid">
        <div className="claims__intro">
          <p className="eyebrow" data-reveal>
            Claims Assistance
          </p>
          <SplitText id="claims-title" className="h2" parts={["When It Matters Most,", { text: "We're Here.", className: "text-teal" }]} />
          <p className="lead" data-reveal>
            Insurance is about more than having a policy. It&apos;s about having the right support when you need it.
          </p>

          <div className="claims__media" data-reveal="scale" aria-hidden="true">
            <Image src="/images/photos/claims-docs.webp" alt="" fill sizes="(max-width: 900px) 100vw, 520px" />
          </div>

          <div className="claims__contact" data-reveal>
            <a href={site.contact.phoneHref} className="contact-tile">
              <Icon name="phone" />
              <span>
                <small>Call the claims desk</small>
                <strong>{site.contact.phoneDisplay}</strong>
              </span>
            </a>
            <a href={`mailto:${site.contact.email}?subject=${encodeURIComponent("Claims assistance")}`} className="contact-tile">
              <Icon name="mail" />
              <span>
                <small>Email us</small>
                <strong>{site.contact.email}</strong>
              </span>
            </a>
          </div>
        </div>

        <div className="claims__steps">
          <ol className="steps">
            {claimSteps.map((s, i) => (
              <li key={s.title} className="step" data-reveal style={{ "--reveal-delay": i * 160 } as React.CSSProperties}>
                <span className="step__marker" aria-hidden="true">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                </span>
                <div className="step__card">
                  <span className="step__icon" aria-hidden="true">
                    <Icon name={s.icon} />
                  </span>
                  <h3 className="step__title">{s.title}</h3>
                  <p className="step__text">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          {showCta ? (
            <div className="claims__cta" data-reveal>
              <ButtonLink href="/claims-assistance/" variant="coral">
                Get Claims Assistance
              </ButtonLink>
              <ButtonLink href={site.contact.whatsappHref} variant="ghost" icon="whatsapp">
                WhatsApp Us
              </ButtonLink>
            </div>
          ) : null}
          <p className="claims__note" data-reveal>
            Claim admissibility and settlement are decided by the insurer in accordance with the policy terms and conditions. Pearl provides assistance and guidance throughout the process.
          </p>
        </div>
      </div>
    </section>
  );
}
