import { PageHero } from "@/components/sections/PageHero";
import { Insights } from "@/components/home/Insights";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Insights — Knowledge Centre",
  description: "Insurance insights, risk management guidance, health and employee benefits explainers and claims guidance from Pearl Insurance Broker.",
  path: "/insights/",
});

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Knowledge Centre"
        title="Clear thinking on"
        accent="insurance and risk."
        lead="Practical guidance to help individuals and businesses make better-informed insurance decisions. New articles are on the way."
        crumbs={[{ label: "Insights" }]}
        image="/images/photos/claims-docs.webp"
      />
      <Insights limit={99} />
      <FinalCta title={["Have a question", "we haven't covered?"]} text="Our advisors are happy to help. Get in touch and we'll walk you through it." />
    </>
  );
}
