import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Icon } from "@/components/ui/Icon";
import { HeroCarousel, type HeroSlide } from "./HeroCarousel";
import { groupHref } from "@/lib/products";
import { site } from "@/lib/site";

/**
 * Banner slides. Copy is drawn from Pearl's existing website content —
 * no new claims. Edit freely; the first slide carries the page's <h1>.
 */
const slides: HeroSlide[] = [
  {
    key: "brand",
    eyebrow: `Insurance broking & risk management · Since ${site.foundingYear}`,
    title: ["Protection That Goes", { text: "Beyond", className: "hero-slide__accent" }, "Insurance."],
    text: "At Pearl Insurance Broker, we go beyond policies to deliver comprehensive insurance solutions and risk management strategies tailored to your needs.",
    image: "/images/photos/banner-handshake.webp",
    focus: "60% 30%",
    cta: { label: "Explore Our Solutions", href: "#solutions" },
    secondary: {
      label: "Talk to an Expert",
      href: site.contact.phoneHref,
      icon: "phone",
      ariaLabel: `Talk to an expert — call ${site.contact.phoneDisplay}`,
    },
  },
  {
    key: "corporate",
    eyebrow: "Corporate insurance",
    title: ["Cover that keeps your", { text: "business", className: "hero-slide__accent" }, "running."],
    text: "Property, engineering, marine and operational covers that protect the physical assets and day-to-day operations of your business.",
    image: "/images/photos/banner-corporate.webp",
    focus: "50% 50%",
    cta: { label: "Explore Corporate Cover", href: "/insurance-solutions/corporate/" },
  },
  {
    key: "benefits",
    eyebrow: "Employee benefits",
    title: ["Look after the", { text: "people", className: "hero-slide__accent" }, "who power your business."],
    text: "Group health and accident programmes that look after your people — and help you attract and retain them.",
    image: "/images/photos/banner-benefits.webp",
    focus: "62% 40%",
    cta: { label: "View Employee Benefits", href: groupHref("employee-benefits") },
  },
  {
    key: "retail",
    eyebrow: "Health, life & motor insurance",
    title: ["Protection for", { text: "your family,", className: "hero-slide__accent" }, "home and journeys."],
    text: "Personal protection for you, your family, your home and your journeys.",
    image: "/images/photos/banner-family-india.webp",
    focus: "50% 40%",
    cta: { label: "Explore Retail Insurance", href: "/insurance-solutions/retail/" },
  },
  {
    key: "claims",
    eyebrow: "Claims assistance",
    title: ["When it matters most,", { text: "we're here.", className: "hero-slide__accent" }],
    text: "Insurance is about more than having a policy. It's about having the right support when you need it.",
    image: "/images/photos/banner-claims.webp",
    focus: "45% 50%",
    cta: { label: "How We Help With Claims", href: "/claims-assistance/" },
  },
];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__frame">
        <HeroCarousel slides={slides} />

        <div className="hero__form">
          <EnquiryForm id="enquire" />
        </div>
      </div>

      <div className="container">
        <ul className="hero__trust" aria-label="Why clients choose Pearl">
          <li>
            <Icon name="shield" />
            <span>
              <strong>Direct broker</strong> General &amp; Life insurance
            </span>
          </li>
          <li>
            <Icon name="people" />
            <span>
              <strong>
                {site.stats[0].value.toLocaleString("en-IN")}
                {site.stats[0].suffix}
              </strong>{" "}
              {site.stats[0].label.toLowerCase()}
            </span>
          </li>
          <li>
            <Icon name="pin" />
            <span>
              <strong>New Delhi &amp; Jaipur</strong> offices
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
