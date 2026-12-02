import { LegalPage } from "@/components/legal/LegalPage";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Disclaimer", description: "Regulatory disclosures and disclaimer for Pearl Insurance Broker.", path: "/disclaimer/" });

export default function Disclaimer() {
  const r = site.regulatory;
  return (
    <LegalPage title="Disclaimer" lead="Regulatory disclosures and important information about our services.">
      <h2 className="prose__h2">Regulatory information</h2>
      <p>
        {site.legalName} · {r.licenceCategory} · IRDAI Licence No.: {r.irdaiLicenceNo || "[to be provided by Pearl]"} · Valid till:{" "}
        {r.licenceValidTill || "[to be provided by Pearl]"} · CIN: {r.cin || "[to be provided by Pearl]"} · Principal Officer: {r.principalOfficer}
      </p>
      <h2 className="prose__h2">Insurance is the subject matter of solicitation</h2>
      <p>
        Insurance is the subject matter of solicitation. For more details on risk factors, terms, conditions and exclusions, please read the sales brochure and
        policy wording carefully before concluding a sale. Claim admissibility and settlement are decided by the insurer as per the policy terms and conditions.
      </p>
      <h2 className="prose__h2">Statistics</h2>
      <p>Figures shown on this website (clients, awards and claims) are as reported by Pearl Insurance Broker. [To be verified by Pearl before launch.]</p>
    </LegalPage>
  );
}
