"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { insightCategories, insights, type Insight } from "@/lib/content";

function InsightCard({ item, featured }: { item: Insight; featured?: boolean }) {
  const isPlaceholder = item.status === "placeholder";
  return (
    <article className={`insight ${featured ? "insight--featured" : ""}`}>
      <div className="insight__media">
        <Image src={item.image} alt="" fill sizes={featured ? "(max-width: 900px) 100vw, 640px" : "(max-width: 900px) 100vw, 400px"} />
        <span className="insight__cat">{item.category}</span>
      </div>
      <div className="insight__body">
        {isPlaceholder ? <span className="tag-placeholder">Placeholder content</span> : null}
        <h3 className="insight__title">
          {item.href && !isPlaceholder ? <Link href={item.href}>{item.title}</Link> : item.title}
        </h3>
        <p className="insight__excerpt">{item.excerpt}</p>
        {isPlaceholder ? (
          <span className="insight__more is-disabled">Coming soon</span>
        ) : (
          <span className="insight__more">
            Read More <Icon name="arrow-right" />
          </span>
        )}
      </div>
    </article>
  );
}

export function Insights({ limit = 3, showFilters = true, headingLevel = "h2" }: { limit?: number; showFilters?: boolean; headingLevel?: "h1" | "h2" }) {
  const [cat, setCat] = useState<string>("All");
  const list = insights.filter((i) => cat === "All" || i.category === cat).slice(0, limit);
  const Heading = headingLevel;
  return (
    <section className="section insights" aria-labelledby="insights-title">
      <div className="container">
        <div className="section-head section-head--split">
          <div data-reveal>
            <p className="eyebrow">Knowledge Centre</p>
            <Heading id="insights-title" className="h2">
              Knowledge that helps you stay protected.
            </Heading>
          </div>
          <div data-reveal style={{ "--reveal-delay": 120 } as React.CSSProperties}>
            <p className="lead">Practical guidance on insurance, risk management and claims — written by the Pearl team.</p>
          </div>
        </div>

        {showFilters ? (
          <div className="chips" role="group" aria-label="Filter by topic" data-reveal>
            {["All", ...insightCategories].map((c) => (
              <button key={c} type="button" className={`chip ${cat === c ? "is-active" : ""}`} aria-pressed={cat === c} onClick={() => setCat(c)}>
                {c}
              </button>
            ))}
          </div>
        ) : null}

        <div className="insights__grid">
          {list.length ? (
            list.map((item, i) => <InsightCard key={item.title} item={item} featured={i === 0 && limit <= 3} />)
          ) : (
            <p className="muted">Articles on this topic are coming soon.</p>
          )}
        </div>

        {limit <= 3 ? (
          <div className="insights__foot" data-reveal>
            <Link href="/insights/" className="link">
              Visit the Knowledge Centre <Icon name="arrow-right" />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
