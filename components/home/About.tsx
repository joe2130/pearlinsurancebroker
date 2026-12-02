import Image from "next/image";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { Rings } from "@/components/ui/Rings";
import { SplitText } from "@/components/ui/SplitText";
import { site } from "@/lib/site";

export function About() {
  return (
    <section className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__visual" aria-hidden="true">
          <Rings className="about__rings" count={7} />
          <div className="about__img about__img--main" data-reveal="scale">
            <Image src="/images/photos/about-consult.webp" alt="" fill sizes="(max-width: 900px) 90vw, 460px" />
          </div>
          <div className="about__img about__img--sub" data-reveal style={{ "--reveal-delay": 200 } as React.CSSProperties}>
            <Image src="/images/photos/about-blueprint.webp" alt="" fill sizes="(max-width: 900px) 50vw, 280px" />
          </div>
          <div className="about__since" data-reveal style={{ "--reveal-delay": 350 } as React.CSSProperties}>
            <span>Since</span>
            <strong>{site.foundingYear}</strong>
          </div>
        </div>

        <div className="about__content">
          <p className="eyebrow" data-reveal>
            About Pearl
          </p>
          <SplitText
            id="about-title"
            className="h2 about__title"
            parts={["Beyond Insurance.", { text: "Into Better Risk Management.", className: "text-teal" }]}
          />
          <div className="about__body" data-reveal>
            <p className="about__lede">
              We believe in providing comprehensive solutions and recommending diverse risk management strategies — rather than being solely price-centric.
            </p>
            <p>
              Incorporated in {site.foundingYear}, Pearl Insurance Broker is a direct insurance broking entity providing General and Life insurance services and risk management solutions to clients in the corporate and retail segments. Headquartered in Jaipur with a branch office in New Delhi, we are predominantly present across North India.
            </p>
            <p>
              We empower our clients by accelerating change and leveraging technology to deliver superior solutions consistently — so they stay ahead in managing risk effectively.
            </p>
          </div>

          <blockquote className="about__quote" data-reveal>
            <p>
              “We distinguish ourselves by not only offering insurance coverage, but by advising clients on the value at risk — and making sure it is properly insured and protected in the event of a claim.”
            </p>
          </blockquote>

          <div className="btn-row" data-reveal>
            <ButtonLink href="/about-us/" variant="teal">
              Discover Pearl
            </ButtonLink>
            <TextLink href="/our-team/">Meet our leadership</TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
