import { PageHero } from "@/components/sections/PageHero";
import { Claims } from "@/components/home/Claims";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Claims Assistance",
  description:
    "When it matters most, we're here. Pearl Insurance Broker assists clients with claim intimation, documentation and coordination with insurers and surveyors throughout the claims process.",
  path: "/claims-assistance/",
});

const keepReady = [
  "Your policy number or a copy of the policy schedule",
  "Date, time, location and a short description of the incident",
  "Photographs or videos of the loss or damage, where possible",
  "Bills, invoices, repair estimates or asset registers relevant to the loss",
  "Medical records, prescriptions and hospital bills for health claims",
  "A police report (FIR) where the incident involves theft, burglary or a road accident",
];

const claimFaqs = [
  {
    q: "When should I inform Pearl about a claim?",
    a: "As soon as possible after the incident. Most policies require prompt intimation to the insurer, and early contact lets our team guide you on the immediate steps and documents needed.",
  },
  {
    q: "Does Pearl decide whether my claim is approved?",
    a: "No. Claim admissibility and settlement are decided by the insurer in accordance with the policy terms and conditions. Pearl assists you with intimation, documentation and coordination with the insurer and surveyor throughout the process.",
  },
  {
    q: "Can Pearl help with cashless hospitalisation?",
    a: "Yes, our team can guide you and coordinate on the cashless process for health policies placed through us, subject to the insurer's and network hospital's procedures.",
  },
  {
    q: "What if my policy was not placed through Pearl?",
    a: "Please contact us. We will let you know how we can help, depending on your policy and circumstances.",
  },
];

export default function ClaimsPage() {
  return (
    <>
      <PageHero
        eyebrow="Claims Assistance"
        title="When it matters most,"
        accent="we're here."
        lead="Insurance is about more than having a policy. It's about having the right support when you need it — from the first call to the final settlement."
        crumbs={[{ label: "Claims Assistance" }]}
        image="/images/photos/banner-claims.webp"
        focus="45% 50%"
      >
        <ButtonLink href={site.contact.phoneHref} variant="coral" icon="phone">
          Call {site.contact.phoneDisplay}
        </ButtonLink>
        <ButtonLink href={site.contact.whatsappHref} variant="ghost" icon="whatsapp">
          WhatsApp Us
        </ButtonLink>
      </PageHero>

      <Claims showCta={false} />

      <section className="section section--pearl" aria-labelledby="ready-title">
        <div className="container ready">
          <div data-reveal>
            <p className="eyebrow">Be prepared</p>
            <h2 id="ready-title" className="h2">
              What to keep ready.
            </h2>
            <p className="lead">
              Requirements vary by policy and insurer, but having these details at hand usually helps the process move smoothly. Our team will confirm exactly what is needed for your claim.
            </p>
          </div>
          <ul className="check-list check-list--cards" data-reveal>
            {keepReady.map((k) => (
              <li key={k}>
                <Icon name="check" />
                <span>{k}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faq items={claimFaqs} title="Claims questions, answered." eyebrow="Claims FAQ" />
      <FinalCta title={["Need help with", "a claim right now?"]} text={`Call our team on ${site.contact.phoneDisplay} or email ${site.contact.email} and we'll guide you through the next steps.`} />
    </>
  );
}
