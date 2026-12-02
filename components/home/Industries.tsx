"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { industries } from "@/lib/content";

export function Industries() {
  const track = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? el.scrollLeft / max : 0;
      setProgress(p);
      setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 });
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 20 : 340;
    el.scrollBy({ left: dir * step * 2, behavior: "smooth" });
  };

  return (
    <section className="section section--pearl industries" aria-labelledby="industries-title">
      <div className="container">
        <div className="section-head section-head--split">
          <div data-reveal>
            <p className="eyebrow">Industries We Serve</p>
            <h2 id="industries-title" className="h2">
              Sector knowledge that shapes better protection.
            </h2>
          </div>
          <div className="industries__aside" data-reveal style={{ "--reveal-delay": 120 } as React.CSSProperties}>
            <p className="lead">
              Every industry carries its own risk profile. We work with businesses across fifteen sectors to understand their exposures before recommending cover.
            </p>
            <div className="industries__controls">
              <button type="button" className="round-btn" onClick={() => scrollBy(-1)} disabled={edges.start} aria-label="Previous industries">
                <Icon name="arrow-left" />
              </button>
              <button type="button" className="round-btn" onClick={() => scrollBy(1)} disabled={edges.end} aria-label="Next industries">
                <Icon name="arrow-right" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <ul className="ind-track" ref={track} aria-label="Industries" tabIndex={0}>
        {industries.map((ind, i) => (
          <li key={ind.name} className="ind-card" data-reveal style={{ "--reveal-delay": Math.min(i, 4) * 90 } as React.CSSProperties}>
            <Image src={`/images/photos/${ind.image}.webp`} alt="" fill sizes="(max-width: 700px) 78vw, 340px" className="ind-card__img" />
            <div className="ind-card__shade" />
            <span className="ind-card__num">{String(i + 1).padStart(2, "0")}</span>
            <div className="ind-card__body">
              <h3 className="ind-card__title">{ind.name}</h3>
              <p className="ind-card__text">{ind.text}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="container industries__foot">
        <div className="industries__progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.max(0.08, progress)})` }} />
        </div>
        <Link className="link" href="/industries/">
          All industries <Icon name="arrow-right" />
        </Link>
      </div>
    </section>
  );
}
