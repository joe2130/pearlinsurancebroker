"use client";

import { useRef, type ReactNode, type ElementType } from "react";

/**
 * Subtle 3D tilt that follows the pointer. Disabled on touch devices and for
 * users who prefer reduced motion. Uses transforms only, batched with rAF.
 */
export function Tilt({
  children,
  className = "",
  max = 6,
  as: Tag = "div",
  glare = true,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  as?: ElementType;
  glare?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const frame = useRef(0);

  const enabled = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onMove = (e: React.PointerEvent) => {
    if (!ref.current || !enabled()) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--rx", `${(-y * max).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(x * max).toFixed(2)}deg`);
      el.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
      el.classList.add("is-tilting");
    });
  };

  const onLeave = () => {
    if (!ref.current) return;
    cancelAnimationFrame(frame.current);
    const el = ref.current;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.classList.remove("is-tilting");
  };

  return (
    <Tag ref={ref} className={`tilt ${glare ? "tilt--glare" : ""} ${className}`.trim()} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </Tag>
  );
}
