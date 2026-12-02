"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Tilt } from "@/components/ui/Tilt";
import { TextLink } from "@/components/ui/Button";
import {
  getGroup,
  groupHref,
  productHref,
  productsInGroup,
  products,
  retailImages,
  type ProductGroupId,
} from "@/lib/products";

const enquire = (req: string) => `/contact-us/?requirement=${encodeURIComponent(req)}#enquire`;

function GroupCard({ id, variant, requirement }: { id: ProductGroupId; variant: "feature" | "dark" | "soft"; requirement: string }) {
  const g = getGroup(id);
  const items = productsInGroup(id);
  return (
    <Tilt as="article" className={`sol-card sol-card--${variant}`} max={variant === "feature" ? 3 : 5}>
      {variant === "feature" ? (
        <div className="sol-card__media">
          <Image src={g.image} alt="" fill sizes="(max-width: 900px) 100vw, 680px" />
          <span className="sol-card__count">{items.length} covers</span>
        </div>
      ) : null}
      <div className="sol-card__body">
        <span className="sol-card__icon" aria-hidden="true">
          <Icon name={g.icon} />
        </span>
        <h3 className="sol-card__title">{g.name}</h3>
        <p className="sol-card__text">{g.summary}</p>
        <ul className={`sol-card__list ${items.length > 8 ? "is-multi" : ""}`}>
          {items.map((p) => (
            <li key={p.slug}>
              <Link href={productHref(p.slug)}>
                <span>{p.name}</span>
                <Icon name="arrow-up-right" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="sol-card__foot">
          <TextLink href={groupHref(id)} tone={variant === "dark" ? "light" : undefined}>
            Learn more
          </TextLink>
          <Link href={enquire(requirement)} className="sol-card__enquire">
            Enquire Now
          </Link>
        </div>
      </div>
    </Tilt>
  );
}

export function Solutions() {
  const [tab, setTab] = useState<"corporate" | "retail">("corporate");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const retail = productsInGroup("retail");
  const corporateCount = products.length - retail.length;
  const order = ["corporate", "retail"] as const;

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + order.length) % order.length;
    setTab(order[next]);
    tabs.current[next]?.focus();
  };

  return (
    <section className="section solutions" id="solutions" aria-labelledby="solutions-title">
      <div className="container">
        <div className="section-head section-head--split">
          <div className="solutions__head" data-reveal>
            <p className="eyebrow">Insurance Solutions</p>
            <h2 id="solutions-title" className="h2">
              Cover for every risk your business — and your family — faces.
            </h2>
          </div>
          <div className="solutions__aside" data-reveal style={{ "--reveal-delay": 120 } as React.CSSProperties}>
            <p className="lead">
              From fire and marine to directors&apos; liability and group health — explore our corporate and retail solutions, each backed by advice on the risks behind them.
            </p>
            <div className="seg" role="tablist" aria-label="Insurance segment" data-active={tab}>
              {order.map((t, i) => (
                <button
                  key={t}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  type="button"
                  id={`tab-${t}`}
                  aria-selected={tab === t}
                  aria-controls={`panel-${t}`}
                  tabIndex={tab === t ? 0 : -1}
                  onClick={() => setTab(t)}
                  onKeyDown={(e) => onKey(e, i)}
                  className="seg__btn"
                >
                  <Icon name={t === "corporate" ? "building" : "home"} />
                  {t === "corporate" ? "Corporate" : "Retail"}
                  <span className="seg__count">{t === "corporate" ? corporateCount : retail.length}</span>
                </button>
              ))}
              <span className="seg__thumb" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div id="panel-corporate" role="tabpanel" aria-labelledby="tab-corporate" hidden={tab !== "corporate"} className="sol-panel">
          <div className="sol-bento">
            <GroupCard id="general-insurance" variant="feature" requirement="Corporate Insurance" />
            <GroupCard id="liability-specialty-insurance" variant="dark" requirement="Liability Insurance" />
            <GroupCard id="employee-benefits" variant="soft" requirement="Employee Benefits" />
            <GroupCard id="life-insurance" variant="soft" requirement="Life Insurance" />
          </div>
        </div>

        <div id="panel-retail" role="tabpanel" aria-labelledby="tab-retail" hidden={tab !== "retail"} className="sol-panel">
          <div className="retail-grid">
            {retail.map((p, i) => {
              const img = retailImages[p.slug];
              return (
                <Tilt as="article" key={p.slug} className={`r-card ${img ? "r-card--photo" : ""} r-card--${i}`} max={5}>
                  {img ? (
                    <div className="r-card__media">
                      <Image src={img} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 600px" />
                    </div>
                  ) : null}
                  <div className="r-card__body">
                    <span className="r-card__icon" aria-hidden="true">
                      <Icon name={p.icon} />
                    </span>
                    <h3 className="r-card__title">
                      <Link href={productHref(p.slug)} className="r-card__link">
                        {p.name}
                      </Link>
                    </h3>
                    <p className="r-card__text">{p.short}</p>
                    <div className="r-card__foot">
                      <span className="link" aria-hidden="true">
                        Learn more <Icon name="arrow-right" />
                      </span>
                      <Link href={enquire(p.requirement)} className="r-card__enquire">
                        Enquire Now
                      </Link>
                    </div>
                  </div>
                </Tilt>
              );
            })}
            <div className="r-card r-card--cta">
              <p className="eyebrow">Personal advice</p>
              <h3>Not sure which cover suits your family?</h3>
              <p>Tell us what you&apos;d like to protect and we&apos;ll recommend the right combination of covers.</p>
              <Link href="/contact-us/?requirement=Health%20Insurance#enquire" className="btn btn--coral btn--sm">
                <span>Talk to an Advisor</span>
                <span className="btn__icon" aria-hidden="true">
                  <Icon name="arrow-right" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
