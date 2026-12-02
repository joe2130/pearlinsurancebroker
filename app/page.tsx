import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { Solutions } from "@/components/home/Solutions";
import { About } from "@/components/home/About";
import { Industries } from "@/components/home/Industries";
import { WhyPearl } from "@/components/home/WhyPearl";
import { Claims } from "@/components/home/Claims";
import { Testimonials } from "@/components/home/Testimonials";
import { Insights } from "@/components/home/Insights";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqs } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Solutions />
      <About />
      <Industries />
      <WhyPearl />
      <Claims />
      <Testimonials />
      <Insights />
      <Faq items={faqs} title="Answers to common questions." />
      <FinalCta />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}
