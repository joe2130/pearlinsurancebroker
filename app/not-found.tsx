import { ButtonLink } from "@/components/ui/Button";
import { Rings } from "@/components/ui/Rings";

export default function NotFound() {
  return (
    <section className="page-hero not-found">
      <Rings className="rings--spin" count={8} />
      <div className="container">
        <div className="page-hero__inner">
          <p className="eyebrow">Error 404</p>
          <h1 className="h1">This page has moved — or never existed.</h1>
          <p className="lead">The link may be out of date. Let&apos;s get you back to protection that goes beyond insurance.</p>
          <div className="btn-row">
            <ButtonLink href="/" variant="ink">
              Back to Home
            </ButtonLink>
            <ButtonLink href="/insurance-solutions/" variant="ghost">
              Insurance Solutions
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
