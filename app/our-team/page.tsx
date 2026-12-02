import { PageHero } from "@/components/sections/PageHero";
import { FinalCta } from "@/components/sections/FinalCta";
import { leaders } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Leadership",
  description:
    "Meet the leadership of Pearl Insurance Broker — professionals with decades of experience across underwriting, claims management, loss adjusting, liability insurance and financial advisory.",
  path: "/our-team/",
});

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Leaders"
        title="Experience that"
        accent="protects your interests."
        lead="Our leadership brings together decades of experience across general insurance underwriting, claims management, loss adjusting, liability insurance and financial advisory."
        crumbs={[{ label: "About Us", href: "/about-us/" }, { label: "Leadership" }]}
        image="/images/photos/about-advisors.webp"
        focus="60% 35%"
      />
      <section className="section leaders">
        <div className="container">
          <ol className="leader-list">
            {leaders.map((l, i) => (
              <li key={l.name} id={l.name.toLowerCase().replace(/\s+/g, "-")} className="leader" data-reveal>
                <div className="leader__aside">
                  <span className="leader__num">{String(i + 1).padStart(2, "0")}</span>
                  {/* TODO(verify): replace monogram with a professional portrait when supplied */}
                  <span className="monogram monogram--lg" aria-hidden="true">
                    {l.name
                      .split(" ")
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                </div>
                <div className="leader__head">
                  <h2 className="leader__name">{l.name}</h2>
                  <p className="leader__role">{l.role}</p>
                  <p className="leader__highlight">{l.highlight}</p>
                </div>
                <div className="leader__bio">
                  {l.bio.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
