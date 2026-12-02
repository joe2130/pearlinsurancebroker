import type { ReactNode } from "react";
import { PageHero } from "@/components/sections/PageHero";

/**
 * Shared layout for legal pages. Content is a DRAFT structure and must be
 * reviewed and approved by Pearl's legal / compliance team before launch.
 */
export function LegalPage({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <>
      <PageHero title={title} lead={lead} crumbs={[{ label: title }]} image="/images/photos/hero-towers.webp" focus="50% 40%" />
      <section className="section legal">
        <div className="container legal__inner">
          <p className="legal__draft" role="note">
            <strong>Draft for review.</strong> This page is a placeholder structure and must be reviewed, completed and approved by Pearl Insurance Broker&apos;s
            legal and compliance team before the website goes live.
          </p>
          <div className="prose">{children}</div>
        </div>
      </section>
    </>
  );
}
