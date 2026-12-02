import { PageHero } from "@/components/sections/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Us",
  description:
    "Contact Pearl Insurance Broker — call +91 81781 57638, email enquiry@pearlinsurancebroker.com, or visit our offices in Saket, New Delhi and M.I. Road, Jaipur.",
  path: "/contact-us/",
});

const mapsHref = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's talk about"
        accent="your protection."
        lead="Have a question or need assistance? We're committed to providing you with the best service — contact us for personalised insurance advice."
        crumbs={[{ label: "Contact" }]}
        image="/images/photos/banner-handshake.webp"
        focus="60% 30%"
      />
      <section className="section contact">
        <div className="container contact__grid">
          <div className="contact__form" data-reveal>
            <EnquiryForm id="enquire" readQuery title="Request a Consultation" subtitle="Tell us about your requirement and a Pearl advisor will get in touch." />
          </div>
          <div className="contact__info">
            <div className="contact__channels" data-reveal>
              <a href={site.contact.phoneHref} className="contact-tile">
                <Icon name="phone" />
                <span>
                  <small>Call us</small>
                  <strong>{site.contact.phoneDisplay}</strong>
                </span>
              </a>
              <a href={site.contact.whatsappHref} className="contact-tile" target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" />
                <span>
                  <small>WhatsApp</small>
                  <strong>Chat with our team</strong>
                </span>
              </a>
              <a href={`mailto:${site.contact.email}`} className="contact-tile">
                <Icon name="mail" />
                <span>
                  <small>Enquiries</small>
                  <strong>{site.contact.email}</strong>
                </span>
              </a>
              <a href={`mailto:${site.contact.secondaryEmail}`} className="contact-tile">
                <Icon name="mail" />
                <span>
                  <small>General</small>
                  <strong>{site.contact.secondaryEmail}</strong>
                </span>
              </a>
            </div>
            {site.offices.map((o, i) => (
              <article key={o.label} className="office" data-reveal style={{ "--reveal-delay": 100 + i * 100 } as React.CSSProperties}>
                <p className="eyebrow">{o.label}</p>
                <h2 className="office__city">{o.city}</h2>
                <address>
                  {o.lines.map((l) => (
                    <span key={l}>{l}</span>
                  ))}
                </address>
                <a className="link" href={mapsHref(`${o.lines.join(", ")}`)} target="_blank" rel="noopener noreferrer">
                  Get directions <Icon name="arrow-up-right" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
