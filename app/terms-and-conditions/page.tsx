import { LegalPage } from "@/components/legal/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Terms & Conditions", description: "Terms and conditions for using the Pearl Insurance Broker website.", path: "/terms-and-conditions/" });

export default function Terms() {
  return (
    <LegalPage title="Terms & Conditions" lead="The terms that apply to your use of this website.">
      <h2 className="prose__h2">Use of this website</h2>
      <p>[To be supplied by Pearl&apos;s legal team.]</p>
      <h2 className="prose__h2">Information on this website</h2>
      <p>
        Product information on this website is a general summary and does not constitute an offer of insurance. Coverage is subject to the terms, conditions and
        exclusions of the policy issued by the insurer.
      </p>
      <h2 className="prose__h2">Governing law</h2>
      <p>[To be supplied by Pearl&apos;s legal team.]</p>
    </LegalPage>
  );
}
