import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Stats } from "@/components/home/Stats";
import { WhyPearl } from "@/components/home/WhyPearl";
import { FinalCta } from "@/components/sections/FinalCta";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { leaders } from "@/lib/content";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Us",
  description:
    "Incorporated in 2003 and headquartered in Jaipur with a branch in New Delhi, Pearl Insurance Broker is a direct broker providing General and Life insurance and risk management solutions.",
  path: "/about-us/",
});

const facts: { icon: IconName; label: string; value: string }[] = [
  { icon: "clock", label: "Incorporated", value: String(site.foundingYear) },
  { icon: "pin", label: "Headquarters", value: "Jaipur, Rajasthan" },
  { icon: "building", label: "Branch office", value: "Saket, New Delhi" },
  { icon: "shield", label: "Licence category", value: "Direct Broker — General & Life" },
];

const purpose: { icon: IconName; title: string; text: string }[] = [
  { icon: "compass", title: "Simplify insurance", text: "Make it easier to access, understand and manage insurance solutions." },
  { icon: "document", title: "Inform clearly", text: "Provide comprehensive information on a range of insurance products and add-on covers." },
  { icon: "handshake", title: "Hand-hold in a crisis", text: "Facilitate easier claims processes and stand by clients at the time of a crisis." },
  { icon: "heart-shield", title: "Build confidence", text: "Create a seamless, client-centric experience so clients feel supported, cared for and confident in their choices." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Pearl"
        title="Beyond insurance."
        accent="Into better risk management."
        lead="We believe in providing comprehensive solutions and recommending diverse risk management strategies — rather than being solely price-centric."
        crumbs={[{ label: "About Us" }]}
        image="/images/photos/hero-towers.webp"
        focus="50% 40%"
      />

      <section className="section story" aria-labelledby="story-title">
        <div className="container story__grid">
          <div className="story__content">
            <p className="eyebrow" data-reveal>
              Who we are
            </p>
            <h2 id="story-title" className="h2 story__title" data-reveal>
              Two decades of adding value to <span className="text-teal">every risk exposure.</span>
            </h2>
            <p className="story__lede" data-reveal>
              A direct insurance broker providing General and Life insurance and risk management solutions to corporate and retail clients across North India.
            </p>
            <div className="story__body" data-reveal>
              <p>
                Incorporated in {site.foundingYear} and headquartered in Jaipur with a branch office in New Delhi, Pearl has grown from strength to strength,
                building a prominent name in the insurance industry.
              </p>
              <p>
                We empower clients by accelerating change and leveraging technology to deliver superior solutions consistently, so they stay ahead in managing
                risk effectively.
              </p>
            </div>
            <ul className="story__points" data-reveal>
              <li>
                <Icon name="check" /> Advice on the value at risk, not just the premium
              </li>
              <li>
                <Icon name="check" /> Corporate and retail clients across North India
              </li>
              <li>
                <Icon name="check" /> Support from placement through to claims
              </li>
            </ul>
          </div>

          <div className="story__media">
            <div className="story__img" data-reveal="scale">
              <Image src="/images/photos/about-team.webp" alt="" fill sizes="(max-width: 900px) 100vw, 600px" />
              <span className="story__since" aria-hidden="true">
                <small>Since</small>
                {site.foundingYear}
              </span>
            </div>
            <dl className="story__facts" data-reveal style={{ "--reveal-delay": 200 } as React.CSSProperties}>
              {facts.map((f) => (
                <div key={f.label}>
                  <span className="story__fact-icon" aria-hidden="true">
                    <Icon name={f.icon} />
                  </span>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <Stats />

      <section className="section section--pearl" id="purpose" aria-labelledby="purpose-title">
        <div className="container">
          <div className="section-head section-head--split">
            <div data-reveal>
              <p className="eyebrow">Our Purpose</p>
              <h2 id="purpose-title" className="h2">
                Insurance that feels clear, supported and certain.
              </h2>
            </div>
            <p className="lead" data-reveal>
              Our aim is to simplify the process of accessing, understanding and managing insurance — and to be there when it matters most.
            </p>
          </div>
          <ol className="purpose-grid">
            {purpose.map((p, i) => (
              <li key={p.title} data-reveal style={{ "--reveal-delay": i * 100 } as React.CSSProperties}>
                <span className="purpose-grid__icon" aria-hidden="true">
                  <Icon name={p.icon} />
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <WhyPearl />

      <section className="section leaders-teaser" aria-labelledby="leaders-title">
        <div className="container">
          <div className="section-head section-head--split">
            <div data-reveal>
              <p className="eyebrow">Leadership</p>
              <h2 id="leaders-title" className="h2">
                Led by decades of underwriting, claims and advisory experience.
              </h2>
            </div>
            <div data-reveal>
              <ButtonLink href="/our-team/" variant="ghost">
                Meet our leadership
              </ButtonLink>
            </div>
          </div>
          <ul className="leader-mini">
            {leaders.map((l, i) => (
              <li key={l.name} data-reveal style={{ "--reveal-delay": i * 90 } as React.CSSProperties}>
                <Link href={`/our-team/#${l.name.toLowerCase().replace(/\s+/g, "-")}`}>
                  <span className="monogram" aria-hidden="true">
                    {l.name
                      .split(" ")
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <strong>{l.name}</strong>
                  <span>{l.role}</span>
                  <small>{l.highlight}</small>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
