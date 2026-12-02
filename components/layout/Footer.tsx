import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { corporateGroups, groupHref, productHref } from "@/lib/products";
import { site } from "@/lib/site";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Leadership", href: "/our-team/" },
  { label: "Insurance Solutions", href: "/insurance-solutions/" },
  { label: "Industries", href: "/industries/" },
  { label: "Claims Assistance", href: "/claims-assistance/" },
  { label: "Insights", href: "/insights/" },
  { label: "Contact", href: "/contact-us/" },
];

const retailLinks = [
  { label: "Health Insurance", slug: "floater-individual-health-insurance" },
  { label: "Life Insurance", slug: "individual-term-life-insurance" },
  { label: "Motor Insurance", slug: "motor-insurance" },
  { label: "Travel Insurance", slug: "travel-insurance" },
  { label: "Home Insurance", slug: "home-insurance" },
];

export function Footer() {
  const { regulatory: reg } = site;
  return (
    <footer className="site-footer">
      <div className="footer-wordmark" aria-hidden="true">pearl</div>
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Image src="/images/brand/pearl-logo-light.png" alt="Pearl Insurance Broker" width={720} height={259} sizes="160px" />
            <p>
              A direct insurance broker providing General and Life insurance services and risk management solutions to corporate and retail clients since {site.foundingYear}.
            </p>
            <div className="footer-social">
              {site.social.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Pearl Insurance Broker on ${s.label}`}>
                  <Icon name={s.label.toLowerCase() as "facebook" | "instagram"} />
                </a>
              ))}
            </div>
          </div>

          <nav className="footer-col" aria-labelledby="f-quick">
            <h2 id="f-quick">Quick Links</h2>
            <ul>
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-col" aria-labelledby="f-corp">
            <h2 id="f-corp">Corporate Insurance</h2>
            <ul>
              {corporateGroups.map((g) => (
                <li key={g.id}>
                  <Link href={groupHref(g.id)}>{g.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-col" aria-labelledby="f-retail">
            <h2 id="f-retail">Retail Insurance</h2>
            <ul>
              {retailLinks.map((l) => (
                <li key={l.slug}>
                  <Link href={productHref(l.slug)}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col footer-col--contact">
            <h2>Contact</h2>
            <div className="footer-contact">
              <a href={site.contact.phoneHref}>
                <Icon name="phone" />
                <span>
                  <strong>Call us</strong>
                  {site.contact.phoneDisplay}
                </span>
              </a>
              <a href={`mailto:${site.contact.email}`}>
                <Icon name="mail" />
                <span>
                  <strong>Email</strong>
                  {site.contact.email}
                </span>
              </a>
              {site.offices.map((o) => (
                <address key={o.label}>
                  <Icon name="pin" />
                  <span>
                    <strong>{o.label}</strong>
                    {o.lines.join(", ")}
                  </span>
                </address>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-reg">
          <p>
            <strong>{site.legalName}</strong> · {reg.licenceCategory} ·{" "}
            {reg.irdaiLicenceNo ? (
              <>IRDAI Licence No. {reg.irdaiLicenceNo}{reg.licenceValidTill ? `, valid till ${reg.licenceValidTill}` : ""}</>
            ) : (
              <span className="placeholder-flag">IRDAI licence number &amp; validity — to be provided by Pearl</span>
            )}
            {reg.cin ? <> · CIN {reg.cin}</> : null} · Principal Officer: {reg.principalOfficer}
          </p>
          <p>Insurance is the subject matter of solicitation. Coverage is subject to the terms, conditions and exclusions of the policy issued by the insurer.</p>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <ul>
            <li><Link href="/privacy-policy/">Privacy Policy</Link></li>
            <li><Link href="/terms-and-conditions/">Terms &amp; Conditions</Link></li>
            <li><Link href="/disclaimer/">Disclaimer</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
