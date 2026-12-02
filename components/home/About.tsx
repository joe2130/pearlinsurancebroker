import Image from "next/image";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { Icon } from "@/components/ui/Icon";
import { Rings } from "@/components/ui/Rings";
import { SplitText } from "@/components/ui/SplitText";
import { site, yearsSinceFounding } from "@/lib/site";

const d = (ms: number) => ({ "--reveal-delay": ms }) as React.CSSProperties;

export function About() {
  return (
    <section className="section about" aria-labelledby="about-title">
      <div className="container">
        {/* ── Heading row */}
        <div className="about__head">
          <div>
            <p className="eyebrow" data-reveal>
              About Pearl
            </p>
            <SplitText
              id="about-title"
              className="h2 about__title"
              parts={["Beyond insurance.", { text: "Into better risk management.", className: "text-teal" }]}
            />
          </div>
          <div className="about__intro" data-reveal style={d(120)}>
            <p className="about__lede">
              We recommend comprehensive solutions and diverse risk management strategies, rather than being solely price-centric.
            </p>
            <p>
              Pearl Insurance Broker is a direct insurance broking entity providing General and Life insurance and risk management solutions to corporate and
              retail clients across North India.
            </p>
            <div className="about__actions">
              <ButtonLink href="/about-us/" variant="teal">
                Discover Pearl
              </ButtonLink>
              <TextLink href="/our-team/">Meet our leadership</TextLink>
            </div>
          </div>
        </div>

        {/* ── Bento */}
        <div className="about__bento">
          <figure className="about-card about-card--photo" data-reveal="scale">
            <Image src="/images/photos/about-advisors.webp" alt="" fill sizes="(max-width: 900px) 100vw, 560px" />
            <figcaption className="about-card__badge">
              <span className="about-card__dot" aria-hidden="true" />
              Advising clients since {site.foundingYear}
            </figcaption>
          </figure>

          <blockquote className="about-card about-card--quote on-dark" data-reveal style={d(100)}>
            <Rings className="about-card__rings" count={6} />
            <span className="about-card__mark" aria-hidden="true">
              <Icon name="quote" />
            </span>
            <p>
              We advise clients on the value at risk, and make sure it is properly insured and protected in the event of a claim.
            </p>
            <footer>Our approach</footer>
          </blockquote>

          <div className="about-card about-card--years" data-reveal style={d(160)}>
            <strong>
              <CountUp value={yearsSinceFounding()} suffix="+" />
            </strong>
            <span>Years of insurance broking experience</span>
          </div>

          <div className="about-card about-card--fact" data-reveal style={d(220)}>
            <span className="about-card__icon" aria-hidden="true">
              <Icon name="shield" />
            </span>
            <strong>Direct broker</strong>
            <span>General &amp; Life insurance</span>
          </div>

          <div className="about-card about-card--fact" data-reveal style={d(280)}>
            <span className="about-card__icon" aria-hidden="true">
              <Icon name="pin" />
            </span>
            <strong>Jaipur &amp; New Delhi</strong>
            <span>Head office and branch</span>
          </div>
        </div>
      </div>
    </section>
  );
}
