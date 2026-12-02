import { LegalPage } from "@/components/legal/LegalPage";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = { ...pageMeta({ title: "Privacy Policy", description: "How Pearl Insurance Broker collects, uses and protects personal information shared through this website.", path: "/privacy-policy/" }) };

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" lead="How we collect, use and protect the information you share with us through this website.">
      <h2 className="prose__h2">Information we collect</h2>
      <p>
        When you submit an enquiry, we collect the details you provide: your name, company name (optional), phone number, email address, insurance requirement
        and any message you choose to include. We may also record the page from which the enquiry was sent.
      </p>
      <h2 className="prose__h2">How we use it</h2>
      <p>
        We use this information to respond to your enquiry, understand your insurance requirements and contact you about them. [To be completed by Pearl — e.g.
        retention period, sharing with insurers for quotation purposes, marketing preferences.]
      </p>
      <h2 className="prose__h2">Your choices</h2>
      <p>
        You may ask us to access, correct or delete your personal information by writing to <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>. [To
        be completed by Pearl in line with the Digital Personal Data Protection Act, 2023 and IRDAI requirements — including Grievance Officer details.]
      </p>
      <h2 className="prose__h2">Cookies and analytics</h2>
      <p>[To be completed by Pearl if analytics or marketing tools are added to the website.]</p>
    </LegalPage>
  );
}
