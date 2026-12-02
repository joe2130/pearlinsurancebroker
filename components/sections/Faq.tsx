"use client";

import { useId, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/site";

export interface FaqItem {
  q: string;
  a: string;
}

export function Faq({ items, title = "Frequently asked questions", eyebrow = "FAQ" }: { items: readonly FaqItem[]; title?: string; eyebrow?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();
  return (
    <section className="section faq" aria-labelledby={`${uid}-title`}>
      <div className="container faq__grid">
        <div className="faq__intro" data-reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={`${uid}-title`} className="h2">
            {title}
          </h2>
          <div className="faq__help">
            <p>Can&apos;t find what you&apos;re looking for?</p>
            <a href={site.contact.phoneHref} className="link link--ink">
              <Icon name="phone" /> {site.contact.phoneDisplay}
            </a>
            <a href={`mailto:${site.contact.email}`} className="link link--ink">
              <Icon name="mail" /> {site.contact.email}
            </a>
          </div>
        </div>
        <div className="accordion" data-reveal style={{ "--reveal-delay": 120 } as React.CSSProperties}>
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={it.q} className={`acc ${isOpen ? "is-open" : ""}`}>
                <h3 className="acc__h">
                  <button
                    type="button"
                    className="acc__btn"
                    aria-expanded={isOpen}
                    aria-controls={`${uid}-p${i}`}
                    id={`${uid}-b${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span>{it.q}</span>
                    <span className="acc__icon" aria-hidden="true">
                      <Icon name="plus" />
                    </span>
                  </button>
                </h3>
                <div className="acc__panel" id={`${uid}-p${i}`} role="region" aria-labelledby={`${uid}-b${i}`} inert={!isOpen}>
                  <div>
                    <p>{it.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
