"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { Rings } from "@/components/ui/Rings";
import { mainNav } from "@/lib/content";
import { corporateGroups, groupHref, productHref, productsInGroup } from "@/lib/products";
import { site } from "@/lib/site";

const retail = productsInGroup("retail");

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerSub, setDrawerSub] = useState(false);
  const megaBtn = useRef<HTMLButtonElement>(null);
  const megaRef = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMegaOpen(false);
    setDrawerOpen(false);
  }, [pathname]);

  // Lock scroll while drawer is open
  useEffect(() => {
    document.documentElement.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [drawerOpen]);

  const closeMega = useCallback((returnFocus = false) => {
    setMegaOpen(false);
    if (returnFocus) megaBtn.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (megaOpen) closeMega(true);
      if (drawerOpen) {
        setDrawerOpen(false);
        menuBtn.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!megaOpen) return;
      const t = e.target as Node;
      if (!megaRef.current?.contains(t) && !megaBtn.current?.contains(t)) setMegaOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [megaOpen, drawerOpen, closeMega]);

  // Hover intent for fine pointers only
  const hoverOpen = () => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setMegaOpen(true), 90);
  };
  const hoverClose = () => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setMegaOpen(false), 220);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href) || (href === "/insurance-solutions/" && pathname.startsWith("/services/")));

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${drawerOpen || megaOpen ? "is-open" : ""}`}>
        <div className="container site-header__bar">
          <Link href="/" className="brand" aria-label="Pearl Insurance Broker — home">
            <Image src="/images/brand/pearl-logo.png" alt="Pearl Insurance Broker" width={720} height={259} preload sizes="140px" />
          </Link>

          <nav className="primary-nav" aria-label="Primary">
            <ul>
              {mainNav.map((item) =>
                "mega" in item ? (
                  <li key={item.href} onMouseEnter={hoverOpen} onMouseLeave={hoverClose}>
                    <button
                      ref={megaBtn}
                      type="button"
                      className="nav-link"
                      aria-expanded={megaOpen}
                      aria-controls="mega-solutions"
                      aria-current={isActive(item.href) ? "page" : undefined}
                      onClick={() => setMegaOpen((o) => !o)}
                      onKeyDown={(e) => {
                        if (e.key === "ArrowDown") {
                          e.preventDefault();
                          setMegaOpen(true);
                          requestAnimationFrame(() => megaRef.current?.querySelector<HTMLElement>("a")?.focus());
                        }
                      }}
                    >
                      {item.label}
                      <Icon name="chevron-down" />
                    </button>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link href={item.href} className="nav-link" aria-current={isActive(item.href) ? "page" : undefined}>
                      {item.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className="header-actions">
            <a className="header-phone" href={site.contact.phoneHref}>
              <Icon name="phone" />
              {site.contact.phoneDisplay}
            </a>
            <ButtonLink href="/contact-us/#enquire" variant="coral" size="sm">
              Get a Quote
            </ButtonLink>
            <button
              ref={menuBtn}
              type="button"
              className="menu-toggle"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              onClick={() => setDrawerOpen((o) => !o)}
            >
              <Icon name={drawerOpen ? "close" : "menu"} />
            </button>
          </div>
        </div>

        {/* ── Mega menu ── */}
        <div
          id="mega-solutions"
          ref={megaRef}
          className={`mega ${megaOpen ? "is-open" : ""}`}
          onMouseEnter={hoverOpen}
          onMouseLeave={hoverClose}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node) && e.relatedTarget !== megaBtn.current) setMegaOpen(false);
          }}
          aria-label="Insurance Solutions"
          role="region"
        >
          <div className="container">
            <div className="mega__panel">
              <div className="mega__col">
                <p className="mega__label">
                  Corporate Insurance
                  <Link className="link" href="/insurance-solutions/corporate/" tabIndex={megaOpen ? 0 : -1}>
                    View all
                  </Link>
                </p>
                {corporateGroups.map((g) => (
                  <Link key={g.id} href={groupHref(g.id)} className="mega-item" tabIndex={megaOpen ? 0 : -1}>
                    <span className="mega-item__icon" aria-hidden="true">
                      <Icon name={g.icon} />
                    </span>
                    <span className="mega-item__title">
                      {g.name}
                      <Icon name="arrow-right" />
                    </span>
                    <span className="mega-item__desc">{g.summary.split(/(?<=\.)\s/)[0].replace(/ — .*$/, ".")}</span>
                  </Link>
                ))}
              </div>
              <div className="mega__col">
                <p className="mega__label">
                  Retail Insurance
                  <Link className="link" href="/insurance-solutions/retail/" tabIndex={megaOpen ? 0 : -1}>
                    View all
                  </Link>
                </p>
                <ul className="mega__list">
                  {retail.map((p) => (
                    <li key={p.slug}>
                      <Link href={productHref(p.slug)} tabIndex={megaOpen ? 0 : -1}>
                        <Icon name={p.icon} />
                        {p.name.replace(" Insurance", "").replace("Floater & Individual Health", "Health").replace("Individual Term / Life", "Term / Life")}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mega__col mega__promo on-dark">
                <Rings className="" count={7} />
                <span className="eyebrow">Expert guidance</span>
                <h3>Not sure which cover you need?</h3>
                <p>Talk to a Pearl advisor. We&apos;ll help you identify your risks and the right protection.</p>
                <ButtonLink href="/contact-us/#enquire" variant="coral" size="sm">
                  Talk to an Expert
                </ButtonLink>
                <a className="mega__promo-phone" href={site.contact.phoneHref} tabIndex={megaOpen ? 0 : -1}>
                  <Icon name="phone" />
                  {site.contact.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile drawer ── */}
      <div id="mobile-drawer" className={`drawer ${drawerOpen ? "is-open" : ""}`} aria-hidden={!drawerOpen} inert={!drawerOpen}>
        <div className="drawer__inner">
          <nav className="drawer__nav" aria-label="Mobile">
            <ul>
              {mainNav.map((item) =>
                "mega" in item ? (
                  <li key={item.href}>
                    <button type="button" className="drawer__link" aria-expanded={drawerSub} aria-controls="drawer-solutions" onClick={() => setDrawerSub((o) => !o)}>
                      {item.label}
                      <Icon name="plus" />
                    </button>
                    <div id="drawer-solutions" className={`drawer__sub ${drawerSub ? "is-open" : ""}`}>
                      <div>
                        <div className="drawer__sub-group">
                          <p>Corporate</p>
                          <ul>
                            {corporateGroups.map((g) => (
                              <li key={g.id}>
                                <Link href={groupHref(g.id)} onClick={() => setDrawerOpen(false)}>
                                  {g.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <p>Retail</p>
                          <ul>
                            {retail.map((p) => (
                              <li key={p.slug}>
                                <Link href={productHref(p.slug)}>{p.name}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link href={item.href} className="drawer__link" aria-current={isActive(item.href) ? "page" : undefined}>
                      {item.label}
                      <Icon name="arrow-right" />
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>
          <div className="drawer__foot">
            <ButtonLink href="/contact-us/#enquire" variant="coral" className="btn--block">
              Get a Quote
            </ButtonLink>
            <div className="drawer__contact">
              <a href={site.contact.phoneHref}>
                <Icon name="phone" /> {site.contact.phoneDisplay}
              </a>
              <a href={`mailto:${site.contact.email}`}>
                <Icon name="mail" /> {site.contact.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
