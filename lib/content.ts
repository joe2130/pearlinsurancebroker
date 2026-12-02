import type { IconName } from "@/components/ui/Icon";

/* ───────────────────────── Navigation ───────────────────────── */

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Insurance Solutions", href: "/insurance-solutions/", mega: true },
  { label: "Industries", href: "/industries/" },
  { label: "Claims Assistance", href: "/claims-assistance/" },
  { label: "Insights", href: "/insights/" },
  { label: "Contact", href: "/contact-us/" },
] as const;

/* ───────────────────────── Industries ─────────────────────────
 * List taken from the existing website ("Industries We Cater").
 * Descriptions are general risk context, not claims about Pearl.
 */
export const industries = [
  { name: "Manufacturing", image: "ind-manufacturing", text: "Plant, machinery, stock and workforce exposures across the production cycle." },
  { name: "Hospitality", image: "ind-hospitality", text: "Property, guest liability and business-interruption risks for hotels and resorts." },
  { name: "Software & Technology", image: "ind-software-office", text: "Cyber, professional indemnity and employee-benefit needs of technology businesses." },
  { name: "Energy / Power", image: "ind-energy", text: "High-value assets and complex project risks across generation and distribution." },
  { name: "Housing Society", image: "ind-housing", text: "Building, common-area and liability cover for residential communities." },
  { name: "Pharmaceutical", image: "ind-pharma", text: "Product liability, stock, transit and hazardous-substance exposures." },
  { name: "Construction & Infrastructure", image: "ind-construction", text: "Contractor and erection risks, plant, machinery and third-party liability on site." },
  { name: "Automobile", image: "ind-automobile", text: "Manufacturing, dealership, fleet and transit risks across the automotive value chain." },
  { name: "Education Institutes", image: "ind-education", text: "Campus property, student and staff welfare, and institutional liability." },
  { name: "Agriculture", image: "ind-agriculture", text: "Weather-sensitive assets, equipment and storage exposures in agri-businesses." },
  { name: "Food & Beverage", image: "ind-food", text: "Product, contamination, stock and supply-chain risks for F&B businesses." },
  { name: "Industrial Engineering", image: "ind-engineering", text: "Machinery breakdown, erection and operational risks in engineering operations." },
  { name: "Shipping", image: "ind-shipping", text: "Cargo, transit and marine exposures between origin and destination." },
  { name: "Textile", image: "ind-textile", text: "Fire, stock, machinery and export-credit exposures for textile businesses." },
  { name: "Sports", image: "ind-sports", text: "Event, venue, equipment and personal-accident risks for sporting organisations." },
] as const;

/* ───────────────────────── Testimonials ─────────────────────────
 * Sourced from the existing website ("How We Earn Trust").
 * Only grammar has been lightly corrected; meaning is preserved.
 */
export const testimonials = [
  {
    company: "Mai Labs Private Limited",
    topic: "Corporate health insurance",
    quote:
      "We sincerely appreciate the excellent support provided by the Pearl Insurance team over the past 3+ years for our corporate health insurance needs, including GHI and GPA policies. Their professionalism, prompt response and clarity — especially in claim settlements and early approvals — have made the entire process smooth and hassle-free.",
  },
  {
    company: "Presto Solutions",
    topic: "Cashless hospitalisation",
    quote:
      "I am writing to express my heartfelt gratitude for your invaluable support in facilitating the cashless insurance transaction during our recent hospital visit. Your prompt assistance and guidance made the entire process smooth and stress-free.",
  },
  {
    company: "Delhi Golf Club",
    topic: "Property claim",
    quote:
      "I would like to thank the property team at Pearl Insurance Broker for settling my claim so efficiently! The process was smooth and hassle-free. Great work!",
  },
  {
    company: "Lifestyle Food",
    topic: "Employee training",
    quote:
      "We wanted to extend our heartfelt thanks for the exceptional training session on Mediclaim and health insurance. Your expertise and engaging presentation style made complex topics easy to understand and truly enjoyable. We appreciate the effort you put into preparing the materials and addressing all our questions.",
  },
  {
    company: "Praxis",
    topic: "Hospitalisation support",
    quote:
      "During my recent hospitalisation, I received timely help and guidance from your side, which made the whole process far less stressful. I felt supported at every step, and this gave me peace of mind at a difficult time. I am grateful to both Ms. Verma and the wider team for standing by me throughout.",
  },
  {
    company: "Silverglades Infrastructure Private Limited",
    topic: "Hospital admission & discharge",
    quote:
      "From the moment I reached the hospital, you showed exceptional professionalism and empathy, promptly handling all the necessary arrangements and ensuring a smooth admission process. Thanks to your efforts, I was able to receive the medical attention I needed without unnecessary delays or complications.",
  },
  {
    company: "Star Dental Private Limited",
    topic: "Property claim",
    quote: "I would like to thank the property claims team for handling my claim process so smoothly!",
  },
  {
    company: "Aesthetic International",
    topic: "Client service",
    quote: "We are very happy with your services.",
  },
] as const;

/* ───────────────────────── Why Pearl ───────────────────────── */

export const pillars: { title: string; text: string; icon: IconName }[] = [
  {
    title: "Tailored Insurance Solutions",
    text: "Recommendations shaped around the specific risks of each individual and business — not off-the-shelf packages.",
    icon: "target",
  },
  {
    title: "A Risk Management Approach",
    text: "We look beyond the premium — from risk identification and assessment to risk-improvement strategies.",
    icon: "compass",
  },
  {
    title: "Dedicated Expert Guidance",
    text: "Personalised support at every stage, from choosing coverage to policy decisions and renewals.",
    icon: "headset",
  },
  {
    title: "Claims Assistance",
    text: "Guidance with documentation and coordination throughout the claims process, when it matters most.",
    icon: "clipboard",
  },
  {
    title: "Technology-Driven Approach",
    text: "We leverage technology to deliver solutions consistently and keep our clients ahead in managing risk.",
    icon: "cpu",
  },
  {
    title: "Long-Term Relationships",
    text: "Strong, lasting relationships with clients and insurers, built on consistent service and support.",
    icon: "link",
  },
];

/* ───────────────────────── FAQ ───────────────────────── */

export const faqs = [
  {
    q: "What does an insurance broker do?",
    a: "An insurance broker works on behalf of the client rather than a single insurer. A broker helps you understand your risks, explains coverage options available in the market, assists with placing the policy and supports you during the life of the policy — including at the time of a claim.",
  },
  {
    q: "How does Pearl help businesses manage their insurance requirements?",
    a: "We begin with understanding your business and its risk exposures. From there we support risk identification, risk assessment and risk-improvement strategies, recommend appropriate and comprehensive coverage, work towards competitive terms and premium optimisation, and stay involved for policy servicing and claims.",
  },
  {
    q: "What is the difference between corporate and retail insurance?",
    a: "Corporate insurance protects organisations — their property, operations, liabilities and employees — through covers such as fire, marine, liability and group health. Retail insurance protects individuals and families through covers such as health, term life, motor, travel and home insurance.",
  },
  {
    q: "How can I request an insurance consultation?",
    a: "Fill in the enquiry form on this website, call us on +91 81781 57638, or email enquiry@pearlinsurancebroker.com. A member of our team will get in touch to understand your requirements.",
  },
  {
    q: "Can Pearl assist during the claims process?",
    a: "Yes. Our team assists clients with claim intimation, documentation and coordination with the insurer and surveyor through the claims process. Claim decisions and settlement are made by the insurer according to the policy terms and conditions.",
  },
  {
    q: "What information is required to get an insurance quote?",
    a: "It depends on the cover. Typically we need basic details about you or your business, the assets or people to be insured and their values, existing policy details if any, and claims history. For corporate covers we may also request proposal forms, asset registers or employee data.",
  },
  {
    q: "How can I contact Pearl Insurance Broker?",
    a: "Call +91 81781 57638, email enquiry@pearlinsurancebroker.com, or visit our offices in New Delhi (DLF South Court, Saket) or Jaipur (Ganpati Plaza, M.I. Road).",
  },
] as const;

/* ───────────────────────── Leadership ─────────────────────────
 * From the existing "Our Leaders" page, lightly edited for readability.
 */
export const leaders = [
  {
    name: "RC Patnaik",
    role: "Principal Officer",
    highlight: "38+ years with National Insurance Company Ltd.",
    bio: [
      "The Principal Officer of the company, with over 38 years of experience at National Insurance Company Ltd. (a Government of India undertaking) across multifarious responsibilities. He has also worked as a consultant with one of the senior-most (Category A) surveyors in India.",
      "He brings intrinsic knowledge of the general insurance industry, with vast experience in underwriting and claims management — including underwriting of power projects, civil construction projects, fire, marine, engineering and miscellaneous policies, including the aviation sector.",
    ],
  },
  {
    name: "Pawan Puri",
    role: "Chief Technical Officer",
    highlight: "30+ years across insurance and loss adjusting",
    bio: [
      "An Economics (Hons) graduate of Shri Ram College of Commerce, an Associate of the Insurance Institute and an Associate of the Institute of Surveyors & Adjusters, he has a deep understanding of the various aspects of insurance.",
      "He worked as an insurance loss adjuster from 1987 to 1991 with Mehta & Padamsey Surveyors, gaining insights into claim settlement that have helped settle large claims for clients. Over more than 30 years he has worked with groups including Hero Group, Modi Group, Steel Strips Group and Sandhar Group, and on assignments for multinational companies.",
    ],
  },
  {
    name: "Vinod Kumar Singhal",
    role: "Director",
    highlight: "Chartered Accountant · two decades of advisory experience",
    bio: [
      "A fellow member of the Institute of Chartered Accountants of India, a commerce postgraduate and LL.B graduate, he has also pursued a course in Insurance & Risk Management from ICAI.",
      "Over two decades he has gained rich experience across taxation, company law, auditing, corporate finance and exchange-control regulations, with core expertise in financial and industrial consultancy.",
    ],
  },
  {
    name: "Pranay Puri",
    role: "Director",
    highlight: "Masters in Insurance & Risk Management (MIRM, Trieste)",
    bio: [
      "A Business Management graduate with a Masters in Insurance & Risk Management from MIRM Trieste, Italy, which provided a global perspective on insurance.",
      "He specialises in liability insurance — Directors & Officers, Commercial General Liability and Professional Indemnity — and was instrumental in setting up the liability channel for a broking company in Dubai. He has worked with brokers in India and overseas, and with Puri & Crawford, specialising in liability claims.",
    ],
  },
] as const;

/* ───────────────────────── Knowledge Centre ─────────────────────────
 * The existing website has no published articles. These are PLACEHOLDER
 * topics only — they are rendered with a visible "Coming soon" status and
 * are not linked or indexed. Replace with real articles when available by
 * setting `status: "published"`, `href` and `date`.
 */
export type Insight = {
  category: string;
  title: string;
  excerpt: string;
  image: string;
  status: "placeholder" | "published";
  href?: string;
  date?: string;
};

export const insightCategories = [
  "Insurance Insights",
  "Risk Management",
  "Health Insurance",
  "Corporate Insurance",
  "Employee Benefits",
  "Claims Guidance",
] as const;

export const insights: Insight[] = [
  {
    category: "Risk Management",
    title: "[Placeholder] Why the lowest premium isn't always the best cover",
    excerpt: "Article to be supplied by Pearl. Suggested angle: comparing coverage value, exclusions and claims experience — not price alone.",
    image: "/images/photos/insight-2.webp",
    status: "placeholder",
  },
  {
    category: "Employee Benefits",
    title: "[Placeholder] Designing a group health programme your team will value",
    excerpt: "Article to be supplied by Pearl. Suggested angle: sum insured, family definitions, OPD and wellness benefits.",
    image: "/images/photos/insight-office-1.webp",
    status: "placeholder",
  },
  {
    category: "Claims Guidance",
    title: "[Placeholder] What to do in the first 24 hours after a property loss",
    excerpt: "Article to be supplied by Pearl. Suggested angle: intimation, documentation and working with the surveyor.",
    image: "/images/photos/insight-1.webp",
    status: "placeholder",
  },
  {
    category: "Corporate Insurance",
    title: "[Placeholder] Cyber insurance: questions every board should ask",
    excerpt: "Article to be supplied by Pearl. Suggested angle: first-party vs third-party cover and incident response.",
    image: "/images/photos/insight-3.webp",
    status: "placeholder",
  },
  {
    category: "Health Insurance",
    title: "[Placeholder] Floater or individual health cover — which suits your family?",
    excerpt: "Article to be supplied by Pearl. Suggested angle: family size, ages, top-up options and critical illness cover.",
    image: "/images/photos/insight-6.webp",
    status: "placeholder",
  },
  {
    category: "Insurance Insights",
    title: "[Placeholder] Understanding your policy schedule, line by line",
    excerpt: "Article to be supplied by Pearl. Suggested angle: sum insured, deductibles, endorsements and exclusions explained.",
    image: "/images/photos/insight-office-2.webp",
    status: "placeholder",
  },
];
