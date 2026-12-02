"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/site";

/** Thumb-reachable action bar on small screens, shown after the first screen. */
export function MobileCta() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const nearBottom = window.innerHeight + window.scrollY > document.body.scrollHeight - 520;
      setVisible(window.scrollY > window.innerHeight * 0.9 && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className={`mobile-cta ${visible ? "is-visible" : ""}`} aria-hidden={!visible} inert={!visible}>
      <a className="mobile-cta__icon" href={site.contact.phoneHref} aria-label={`Call ${site.contact.phoneDisplay}`}>
        <Icon name="phone" />
      </a>
      <a className="mobile-cta__icon" href={site.contact.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <Icon name="whatsapp" />
      </a>
      <Link href="/contact-us/#enquire" className="btn btn--coral">
        <span>Get a Quote</span>
        <span className="btn__icon" aria-hidden="true"><Icon name="arrow-right" /></span>
      </Link>
    </div>
  );
}
