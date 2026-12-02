"use client";

import { useEffect, useRef, useState } from "react";

const fmt = new Intl.NumberFormat("en-IN");

/** Counts up to `value` once visible. Renders the final value on the server
 *  (good for SEO / no-JS) and reserves width to prevent layout shift. */
export function CountUp({ value, suffix = "", duration = 1800 }: { value: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(fmt.format(value));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setDisplay("0");
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 4);
          setDisplay(fmt.format(Math.round(value * eased)));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  const final = fmt.format(value) + suffix;
  return (
    <span className="countup" ref={ref} aria-label={final}>
      <span aria-hidden="true" style={{ display: "inline-grid" }}>
        <span style={{ gridArea: "1/1", visibility: "hidden" }}>{final}</span>
        <span style={{ gridArea: "1/1" }}>
          {display}
          {suffix}
        </span>
      </span>
    </span>
  );
}
