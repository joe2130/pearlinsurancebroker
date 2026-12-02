import { PageHero } from "@/components/sections/PageHero";
import { Solutions } from "@/components/home/Solutions";
import { Claims } from "@/components/home/Claims";
import { FinalCta } from "@/components/sections/FinalCta";
import { ButtonLink } from "@/components/ui/Button";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Insurance Solutions — Corporate & Retail",
  description:
    "Explore Pearl's corporate insurance (General, Life, Employee Benefits, Liability & Specialty) and retail insurance (Health, Life, Motor, Travel, Home and more).",
  path: "/insurance-solutions/",
});

export default function SolutionsHub() {
  return (
    <>
      <PageHero
        eyebrow="Insurance Solutions"
        title="Protection for every"
        accent="part of your world."
        lead="Comprehensive corporate and retail insurance solutions — recommended with a clear view of your risks, not just the premium."
        crumbs={[{ label: "Insurance Solutions" }]}
        image="/images/photos/banner-benefits.webp"
        focus="62% 40%"
      >
        <ButtonLink href="/insurance-solutions/corporate/" variant="ink">
          Corporate Insurance
        </ButtonLink>
        <ButtonLink href="/insurance-solutions/retail/" variant="ghost">
          Retail Insurance
        </ButtonLink>
      </PageHero>
      <Solutions />
      <Claims />
      <FinalCta />
    </>
  );
}
