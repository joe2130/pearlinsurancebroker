"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";

export interface HeroSlide {
  key: string;
  eyebrow: string;
  /** Title parts; an object part may carry an accent class */
  title: (string | { text: string; className: string })[];
  text: string;
  image: string;
  /** CSS object-position for the photo, e.g. "60% 40%" */
  focus?: string;
  cta: { label: string; href: string };
  secondary?: { label: string; href: string; icon?: IconName; ariaLabel?: string };
}

const INTERVAL = 7000; // ms per slide — matches the progress fill animation
const CLONES = 2; // clones each side so neighbouring "peek" slides are always present

/**
 * Hero banner carousel.
 * - Sliding track with looping clones; neighbouring slides peek on wide screens.
 * - Autoplay is driven by the active dot's progress animation (animationend → next),
 *   so the visible timer and the slide change can never drift apart.
 * - Pauses on hover, keyboard focus, hidden tab, when scrolled out of view, or via
 *   the pause button (WCAG 2.2.2). Never autoplays under prefers-reduced-motion.
 * - Swipeable on touch; arrow keys work while focus is on the controls.
 */
export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const n = slides.length;
  const [pos, setPos] = useState(CLONES); // track position incl. leading clones
  const [animate, setAnimate] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const [reduced, setReduced] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; dx: number; active: boolean; moved: boolean; id: number } | null>(null);
  const moving = useRef(false);
  const [tick, setTick] = useState(0); // increments on every user/auto slide change (not on clone jumps)

  const active = (((pos - CLONES) % n) + n) % n;
  const paused = userPaused || hover || focusWithin || offscreen || reduced;

  // Ordered list including clones: [..last CLONES, ...slides, ..first CLONES]
  const items = [
    ...slides.slice(n - CLONES).map((s) => ({ s, clone: true })),
    ...slides.map((s) => ({ s, clone: false })),
    ...slides.slice(0, CLONES).map((s) => ({ s, clone: true })),
  ];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);

    const onVis = () => setOffscreen((o) => (document.hidden ? true : o));
    document.addEventListener("visibilitychange", onVis);

    const io = new IntersectionObserver(([e]) => setOffscreen(!e.isIntersecting || document.hidden), { threshold: 0.25 });
    if (rootRef.current) io.observe(rootRef.current);
    return () => {
      mq.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
    };
  }, []);

  const go = useCallback(
    (next: number) => {
      if (moving.current) return;
      moving.current = true;
      setAnimate(true);
      setTick((t) => t + 1);
      setPos(next);
    },
    []
  );
  const next = useCallback(() => go(pos + 1), [go, pos]);
  const prev = useCallback(() => go(pos - 1), [go, pos]);
  const goTo = (i: number) => {
    if (i === active) return;
    go(i + CLONES);
  };

  // After sliding onto a clone, jump (without animation) to the real slide.
  const onTrackTransitionEnd = (e: React.TransitionEvent) => {
    if (e.target !== trackRef.current || e.propertyName !== "transform") return;
    moving.current = false;
    if (pos >= n + CLONES || pos < CLONES) {
      setAnimate(false);
      setPos(pos >= n + CLONES ? pos - n : pos + n);
    }
  };
  useEffect(() => {
    if (animate) return;
    // Re-enable transitions on the frame after the instant jump is painted
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    return () => cancelAnimationFrame(id);
  }, [animate]);
  // Safety: if a transition never fires (e.g. reduced motion → 0.001ms, or tab hidden), unlock.
  useEffect(() => {
    const t = setTimeout(() => {
      moving.current = false;
      if (pos >= n + CLONES || pos < CLONES) {
        setAnimate(false);
        setPos(pos >= n + CLONES ? pos - n : pos + n);
      }
    }, 1200);
    return () => clearTimeout(t);
  }, [pos, n]);

  // ── Swipe (touch / pen; mouse drags are ignored so text stays selectable)
  const setDrag = (px: number) => trackRef.current?.style.setProperty("--drag", `${px}px`);
  const onPointerDown = (e: ReactPointerEvent) => {
    if (e.pointerType === "mouse" || moving.current) return;
    drag.current = { x: e.clientX, y: e.clientY, dx: 0, active: false, moved: false, id: e.pointerId };
  };
  const onPointerMove = (e: ReactPointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.active) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        drag.current = null; // vertical scroll wins
        return;
      }
      d.active = true;
      d.moved = true;
      trackRef.current?.classList.add("is-dragging");
    }
    d.dx = dx;
    setDrag(dx);
  };
  const endDrag = () => {
    const d = drag.current;
    drag.current = null;
    trackRef.current?.classList.remove("is-dragging");
    setDrag(0);
    if (!d?.active) return;
    const track = trackRef.current;
    if (track) {
      track.dataset.justDragged = "1";
      setTimeout(() => delete track.dataset.justDragged, 0);
    }
    const w = rootRef.current?.offsetWidth ?? 1;
    if (Math.abs(d.dx) > Math.min(80, w * 0.18)) (d.dx < 0 ? next : prev)();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  return (
    <div
      ref={rootRef}
      className={`hero-carousel${paused ? " is-paused" : ""}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="Pearl Insurance Broker highlights"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocusWithin(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocusWithin(false);
      }}
    >
      <div
        className="hero-carousel__viewport"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(e) => {
          // Swallow the click that ends a swipe so CTAs aren't triggered accidentally
          if (trackRef.current?.dataset.justDragged) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
      >
        <div
          ref={trackRef}
          className={`hero-carousel__track${animate ? "" : " no-anim"}`}
          style={{ "--pos": pos } as CSSProperties}
          onTransitionEnd={onTrackTransitionEnd}
          aria-live={paused ? "polite" : "off"}
        >
          {items.map(({ s, clone }, i) => {
            const realIndex = (i - CLONES + n) % n;
            const isActive = i === pos;
            const HeadingTag = clone ? "p" : realIndex === 0 ? "h1" : "h2";
            return (
              <div
                key={`${s.key}-${i}`}
                className={`hero-slide hero-slide--${s.key}${isActive ? " is-active" : ""}`}
                {...(clone
                  ? { "aria-hidden": true, inert: true }
                  : { role: "group", "aria-roledescription": "slide", "aria-label": `${realIndex + 1} of ${n}` })}
              >
                <div className="hero-slide__media" aria-hidden="true">
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(max-width: 1100px) 100vw, 1280px"
                    preload={!clone && realIndex === 0}
                    loading={!clone && realIndex === 0 ? undefined : "lazy"}
                    style={{ objectPosition: s.focus ?? "center" }}
                    className="hero-slide__img"
                  />
                </div>
                <div className="hero-slide__copy">
                  <p className="eyebrow hero-slide__eyebrow">{s.eyebrow}</p>
                  <HeadingTag className="hero-slide__title" id={!clone && realIndex === 0 ? "hero-title" : undefined}>
                    {s.title.map((part, pi) => (
                      <span key={pi}>
                        {pi > 0 ? " " : null}
                        {typeof part === "string" ? part : <span className={part.className}>{part.text}</span>}
                      </span>
                    ))}
                  </HeadingTag>
                  <p className="hero-slide__text">{s.text}</p>
                  <div className="hero-slide__ctas">
                    <ButtonLink href={s.cta.href} variant="coral" tabIndex={isActive ? undefined : -1}>
                      {s.cta.label}
                    </ButtonLink>
                    {s.secondary ? (
                      <ButtonLink
                        href={s.secondary.href}
                        variant="outline-light"
                        icon={s.secondary.icon ?? "arrow-right"}
                        ariaLabel={s.secondary.ariaLabel}
                        tabIndex={isActive ? undefined : -1}
                        className="hero-slide__secondary"
                      >
                        {s.secondary.label}
                      </ButtonLink>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="hero-carousel__controls" onKeyDown={onKeyDown}>
        <button type="button" className="hero-carousel__arrow" onClick={prev} aria-label="Previous slide">
          <Icon name="arrow-left" />
        </button>
        <div className="hero-carousel__dots" role="group" aria-label="Choose slide">
          {slides.map((s, i) => (
            <button
              key={s.key}
              type="button"
              className={`hero-carousel__dot${i === active ? " is-active" : ""}`}
              aria-label={`Slide ${i + 1}: ${s.eyebrow}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => goTo(i)}
            >
              <span
                className="hero-carousel__fill"
                key={i === active ? `on-${tick}` : "off"}
                style={{ animationDuration: `${INTERVAL}ms` }}
                onAnimationEnd={() => {
                  if (i === active && !paused && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) next();
                }}
              />
            </button>
          ))}
        </div>
        <button type="button" className="hero-carousel__arrow" onClick={next} aria-label="Next slide">
          <Icon name="arrow-right" />
        </button>
        <button
          type="button"
          className="hero-carousel__toggle"
          onClick={() => setUserPaused((p) => !p)}
          aria-label={userPaused || reduced ? "Play slideshow" : "Pause slideshow"}
          aria-pressed={userPaused}
          hidden={reduced}
        >
          <Icon name={userPaused ? "play" : "pause"} />
        </button>
      </div>
    </div>
  );
}
