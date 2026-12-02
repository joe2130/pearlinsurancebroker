import pages from "@/content/product-pages.json";
import type { IconName } from "@/components/ui/Icon";

/**
 * Product catalogue.
 * URLs preserve the existing WordPress structure: /services/<slug>/
 * Long-form page content lives in /content/product-pages.json and was
 * migrated from the existing website.
 */

export type Segment = "corporate" | "retail";

export type ProductGroupId =
  | "general-insurance"
  | "life-insurance"
  | "employee-benefits"
  | "liability-specialty-insurance"
  | "retail";

export interface Product {
  slug: string;
  name: string;
  short: string;
  group: ProductGroupId;
  icon: IconName;
  /** Requirement value pre-selected in the enquiry form */
  requirement: Requirement;
}

export interface ProductGroup {
  id: ProductGroupId;
  segment: Segment;
  name: string;
  summary: string;
  image: string;
  icon: IconName;
}

export const requirementOptions = [
  "Corporate Insurance",
  "Employee Benefits",
  "Health Insurance",
  "Life Insurance",
  "Motor Insurance",
  "Property Insurance",
  "Liability Insurance",
  "Marine Insurance",
  "Travel Insurance",
  "Other",
] as const;
export type Requirement = (typeof requirementOptions)[number];

export const productGroups: ProductGroup[] = [
  {
    id: "general-insurance",
    segment: "corporate",
    name: "General Insurance",
    summary:
      "Property, engineering, marine and operational covers that protect the physical assets and day-to-day operations of your business.",
    image: "/images/photos/corp-general.webp",
    icon: "building",
  },
  {
    id: "liability-specialty-insurance",
    segment: "corporate",
    name: "Liability & Specialty Insurance",
    summary:
      "Protection for directors, professionals and the business itself against third-party claims, cyber incidents, crime and credit risk.",
    image: "/images/photos/corp-liability.webp",
    icon: "scale",
  },
  {
    id: "employee-benefits",
    segment: "corporate",
    name: "Employee Benefits",
    summary: "Group health and accident programmes that look after your people — and help you attract and retain them.",
    image: "/images/photos/corp-benefits-team.webp",
    icon: "people",
  },
  {
    id: "life-insurance",
    segment: "corporate",
    name: "Life Insurance",
    summary: "Group term life and gratuity solutions that provide financial security for employees and their families.",
    image: "/images/photos/corp-life-team.webp",
    icon: "heart-shield",
  },
  {
    id: "retail",
    segment: "retail",
    name: "Retail Insurance",
    summary: "Personal protection for you, your family, your home and your journeys.",
    image: "/images/photos/retail-health.webp",
    icon: "home",
  },
];

export const products: Product[] = [
  // ── General Insurance
  { slug: "fire-insurance", name: "Fire Insurance", group: "general-insurance", icon: "flame", requirement: "Property Insurance",
    short: "Cover against loss or damage from fire, storm, flood, inundation and allied perils." },
  { slug: "industrial-all-risk", name: "Industrial All Risk", group: "general-insurance", icon: "factory", requirement: "Property Insurance",
    short: "Comprehensive protection for industrial and commercial enterprises against a wide range of perils." },
  { slug: "burglary-insurance", name: "Burglary Insurance", group: "general-insurance", icon: "lock", requirement: "Property Insurance",
    short: "Protects property against loss or damage caused by burglary, theft or attempted theft." },
  { slug: "machinery-breakdown", name: "Machinery Breakdown", group: "general-insurance", icon: "gear", requirement: "Property Insurance",
    short: "Covers sudden and unforeseen physical damage or breakdown of machinery and equipment." },
  { slug: "electronic-equipments", name: "Electronic Equipment Insurance", group: "general-insurance", icon: "chip", requirement: "Property Insurance",
    short: "Covers sudden and unforeseen material damage to electronic equipment not specifically excluded." },
  { slug: "all-risk-insurance", name: "All Risk Insurance", group: "general-insurance", icon: "layers", requirement: "Property Insurance",
    short: "Protection against all risks except those specifically excluded — ideal for valuable assets." },
  { slug: "money-insurance", name: "Money Insurance", group: "general-insurance", icon: "coins", requirement: "Corporate Insurance",
    short: "Protects businesses against loss of money due to theft, burglary, robbery and other specified risks." },
  { slug: "marine-insurance", name: "Marine Insurance", group: "general-insurance", icon: "ship", requirement: "Marine Insurance",
    short: "Covers loss or damage to cargo, vessels and goods in transit between origin and destination." },
  { slug: "contractor-all-risk", name: "Contractor All Risk", group: "general-insurance", icon: "crane", requirement: "Corporate Insurance",
    short: "Comprehensive cover for contractors against risks arising during construction projects." },
  { slug: "erection-all-risk", name: "Erection All Risk", group: "general-insurance", icon: "crane", requirement: "Corporate Insurance",
    short: "Covers erection, installation and commissioning of machinery, plant and steel structures." },
  { slug: "fidelity-insurance", name: "Fidelity Insurance", group: "general-insurance", icon: "id", requirement: "Corporate Insurance",
    short: "Protects against financial loss from fraudulent or dishonest acts committed by employees." },
  { slug: "motor-fleet-insurance", name: "Motor Fleet Insurance", group: "general-insurance", icon: "truck", requirement: "Motor Insurance",
    short: "Covers multiple business vehicles — cars, vans and trucks — under a single policy." },
  { slug: "workmen-compensation", name: "Workmen Compensation", group: "general-insurance", icon: "helmet", requirement: "Corporate Insurance",
    short: "Coverage for employees who suffer work-related injuries or illnesses, protecting employer and employee." },

  // ── Life Insurance (Corporate)
  { slug: "group-term-life-insurance", name: "Group Term Life Insurance", group: "life-insurance", icon: "heart-shield", requirement: "Life Insurance",
    short: "A cost-effective safety net that provides financial security to employees' families." },
  { slug: "group-gratuity-insurance", name: "Group Gratuity Insurance", group: "life-insurance", icon: "coins", requirement: "Life Insurance",
    short: "Helps you manage and fund your organisation's gratuity liabilities." },

  // ── Employee Benefits
  { slug: "group-health-insurance", name: "Group Health Insurance", group: "employee-benefits", icon: "pulse", requirement: "Employee Benefits",
    short: "A single policy covering hospitalisation and medical care for employees and, often, their dependants." },
  { slug: "group-personal-accident", name: "Group Personal Accident", group: "employee-benefits", icon: "bandage", requirement: "Employee Benefits",
    short: "Financial protection for employees against accidental death, disability and injury." },
  { slug: "group-health-insurance-with-opd-benefits", name: "Group Health Insurance with OPD Benefits", group: "employee-benefits", icon: "stethoscope", requirement: "Employee Benefits",
    short: "Healthcare coverage that goes beyond hospitalisation, with out-patient and wellness benefits." },

  // ── Liability & Specialty
  { slug: "directors-and-officers-insurance", name: "Directors & Officers Insurance", group: "liability-specialty-insurance", icon: "briefcase", requirement: "Liability Insurance",
    short: "Protects directors and officers against claims arising from decisions taken while managing the business." },
  { slug: "commercial-general-liability-insurance", name: "Commercial General Liability", group: "liability-specialty-insurance", icon: "scale", requirement: "Liability Insurance",
    short: "Protection from third-party claims for bodily injury, property damage and advertising injury." },
  { slug: "public-liability-act-1991", name: "Public Liability Act Insurance", group: "liability-specialty-insurance", icon: "flask", requirement: "Liability Insurance",
    short: "Mandatory cover under the Public Liability Insurance Act, 1991 for businesses handling hazardous substances." },
  { slug: "professional-indemnity", name: "Professional Indemnity", group: "liability-specialty-insurance", icon: "document", requirement: "Liability Insurance",
    short: "Protects professionals from claims arising from errors, omissions, negligence or breach of duty." },
  { slug: "crime-insurance", name: "Crime Insurance", group: "liability-specialty-insurance", icon: "eye", requirement: "Liability Insurance",
    short: "Protects businesses from losses due to employee theft, fraud, forgery and similar criminal acts." },
  { slug: "cyber-insurance", name: "Cyber Insurance", group: "liability-specialty-insurance", icon: "shield-code", requirement: "Liability Insurance",
    short: "Protection from the financial and reputational damage of cyber attacks and data breaches." },
  { slug: "credit-insurance", name: "Credit Insurance", group: "liability-specialty-insurance", icon: "chart", requirement: "Corporate Insurance",
    short: "Protects businesses against non-payment of commercial debt by customers." },
  { slug: "errors-ommission", name: "Errors & Omissions Insurance", group: "liability-specialty-insurance", icon: "check-doc", requirement: "Liability Insurance",
    short: "Protects businesses from claims of negligence, mistakes or inadequate work causing financial loss." },

  // ── Retail
  { slug: "individual-term-life-insurance", name: "Individual Term / Life Insurance", group: "retail", icon: "heart-shield", requirement: "Life Insurance",
    short: "Reliable protection that secures your family's financial future." },
  { slug: "floater-individual-health-insurance", name: "Floater & Individual Health Insurance", group: "retail", icon: "pulse", requirement: "Health Insurance",
    short: "Comprehensive medical coverage for you and your loved ones, on one plan or individually." },
  { slug: "top-up-insurance", name: "Top-up Insurance", group: "retail", icon: "plus-stack", requirement: "Health Insurance",
    short: "An affordable way to boost your existing health cover against large medical expenses." },
  { slug: "critical-illness-insurance", name: "Critical Illness Insurance", group: "retail", icon: "stethoscope", requirement: "Health Insurance",
    short: "A lump-sum payout on diagnosis of a covered critical illness." },
  { slug: "personal-accident-insurance", name: "Personal Accident Insurance", group: "retail", icon: "bandage", requirement: "Health Insurance",
    short: "Financial protection in case of accidental injury, disability or death." },
  { slug: "travel-insurance", name: "Travel Insurance", group: "retail", icon: "plane", requirement: "Travel Insurance",
    short: "Explore with confidence, protected against unforeseen events that disrupt your plans." },
  { slug: "home-insurance", name: "Home Insurance", group: "retail", icon: "home", requirement: "Property Insurance",
    short: "Protects your home and belongings against unexpected events." },
  { slug: "motor-insurance", name: "Motor Insurance", group: "retail", icon: "car", requirement: "Motor Insurance",
    short: "Comprehensive protection for you and your car, motorcycle or commercial vehicle." },
];

/** Imagery for retail products (used on feature cards) */
export const retailImages: Partial<Record<string, string>> = {
  "floater-individual-health-insurance": "/images/photos/retail-health.webp",
  "motor-insurance": "/images/photos/retail-motor.webp",
  "travel-insurance": "/images/photos/retail-travel.webp",
  "home-insurance": "/images/photos/retail-home.webp",
  "individual-term-life-insurance": "/images/photos/retail-life-advisor.webp",
};

export const productHref = (slug: string) => `/services/${slug}/`;
export const groupHref = (id: ProductGroupId) =>
  id === "retail" ? "/insurance-solutions/retail/" : `/insurance-solutions/corporate/#${id}`;

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getGroup = (id: ProductGroupId) => productGroups.find((g) => g.id === id)!;
export const productsInGroup = (id: ProductGroupId) => products.filter((p) => p.group === id);
export const corporateGroups = productGroups.filter((g) => g.segment === "corporate");

export type ContentBlock =
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "item"; text: string; label?: string };

export interface ProductPage {
  tagline?: string;
  intro?: string;
  blocks: ContentBlock[];
}

export const getProductPage = (slug: string): ProductPage | undefined =>
  (pages as Record<string, ProductPage>)[slug];
