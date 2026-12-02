"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * One IntersectionObserver for the whole document. Adds `.is-in` to any
 * element with [data-reveal] or [data-reveal-split] as it enters the viewport.
 * Cheaper than one observer per component and keeps markup server-rendered.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const selector = "[data-reveal]:not(.is-in), [data-reveal-split]:not(.is-in)";

    if (reduce || !("IntersectionObserver" in window)) {
      document.querySelectorAll(selector).forEach((el) => el.classList.add("is-in"));
      return;
    }

    // Above-the-fold headline: reveal on next frame
    requestAnimationFrame(() => {
      document.querySelectorAll('[data-reveal-split="immediate"]').forEach((el) => el.classList.add("is-in"));
    });

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    const observeAll = () => document.querySelectorAll(selector).forEach((el) => io.observe(el));
    observeAll();

    // Catch content added later (client components, carousels)
    const mo = new MutationObserver(() => observeAll());
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
