"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { testimonials } from "@/lib/content";

const INTERVAL = 9000;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const total = testimonials.length;
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const root = useRef<HTMLElement>(null);

  const go = useCallback((i: number) => setIndex(((i % total) + total) % total), [total]);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Autoplay only while in view, not paused, and motion allowed
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || reduced || !inView) return;
    timer.current = setTimeout(() => go(index + 1), INTERVAL);
    return () => clearTimeout(timer.current);
  }, [index, paused, reduced, inView, go]);

  const t = testimonials[index];
  const long = t.quote.length > 260;

  return (
    <section
      ref={root}
      className="section section--pearl testimonials"
      aria-labelledby="testimonials-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="container testimonials__grid">
        <div className="testimonials__intro" data-reveal>
          <p className="eyebrow">Client Testimonials</p>
          <h2 id="testimonials-title" className="h2">
            How we earn trust.
          </h2>
          <p className="lead">In the words of the organisations and individuals we support.</p>

          <div className="t-nav">
            <button type="button" className="round-btn" onClick={() => go(index - 1)} aria-label="Previous testimonial">
              <Icon name="arrow-left" />
            </button>
            <button type="button" className="round-btn" onClick={() => go(index + 1)} aria-label="Next testimonial">
              <Icon name="arrow-right" />
            </button>
            <p className="t-count" aria-hidden="true">
              <strong>{String(index + 1).padStart(2, "0")}</strong> / {String(total).padStart(2, "0")}
            </p>
          </div>
        </div>

        <div className="t-stage" data-reveal style={{ "--reveal-delay": 150 } as React.CSSProperties}>
          <span className="t-mark" aria-hidden="true">
            “
          </span>
          <div className="t-slides" aria-roledescription="carousel" aria-label="Client testimonials">
            <figure key={index} className="t-slide" aria-roledescription="slide" aria-label={`${index + 1} of ${total}`} aria-live={paused ? "polite" : "off"}>
              <blockquote className={`t-quote ${long ? "t-quote--long" : ""}`}>
                <p>{t.quote}</p>
              </blockquote>
              <figcaption className="t-cite">
                <span className="t-avatar" aria-hidden="true">
                  {t.company
                    .split(" ")
                    .filter((w) => /^[A-Z]/.test(w))
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join("")}
                </span>
                <span>
                  <strong>{t.company}</strong>
                  <small>{t.topic}</small>
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="t-dots" role="group" aria-label="Choose testimonial">
            {testimonials.map((x, i) => (
              <button
                key={x.company}
                type="button"
                className={`t-dot ${i === index ? "is-active" : ""}`}
                aria-label={`Testimonial ${i + 1}: ${x.company}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => go(i)}
                style={{ "--dur": `${INTERVAL}ms` } as React.CSSProperties}
                data-playing={!paused && !reduced && inView ? "true" : "false"}
              >
                <span />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
