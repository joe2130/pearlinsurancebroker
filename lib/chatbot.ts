/**
 * Rule-based assistant for the website chat widget.
 *
 * No AI, no network calls: questions are matched against keywords and answered
 * with content that already appears on the website (lib/site, lib/content,
 * lib/products). Anything detailed or unmatched is handed off to WhatsApp.
 *
 * To add an answer: add an entry to `topics` (keywords + reply). To teach the
 * bot another way people name a product, add it to `productAliases`.
 */

import { faqs } from "@/lib/content";
import { corporateGroups, getGroup, groupHref, productHref, products, productsInGroup, type ProductGroupId } from "@/lib/products";
import { site, yearsSinceFounding } from "@/lib/site";

export interface BotLink {
  label: string;
  href: string;
}

export interface BotReply {
  /** Paragraphs */
  text: string[];
  bullets?: string[];
  links?: BotLink[];
  /** Pre-filled WhatsApp message; when set, a "Continue on WhatsApp" button is shown */
  whatsapp?: string;
  /** Suggested follow-up questions, shown as tappable chips */
  chips?: string[];
}

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;

const WA_GENERAL = "Hello Pearl Insurance Broker, I have a question.";

export const starterChips = ["Our services", "Get a quote", "Claims help", "Office locations", "Contact details"];

export const greeting: BotReply = {
  text: [
    "Hello! I'm Pearl's virtual assistant.",
    "I can answer general questions about our insurance services, claims support and how to reach us. For advice on your specific needs, our team is available on WhatsApp.",
  ],
  chips: starterChips,
};

const faq = (startsWith: string) => faqs.find((f) => f.q.startsWith(startsWith))?.a ?? "";

/* ───────────────────────── Topics ───────────────────────── */

/** Order matters: on equal scores the later topic wins, so broad topics come first. */
interface Topic {
  id: string;
  keywords: string[];
  reply: () => BotReply;
}

const groupReply = (id: ProductGroupId): BotReply => {
  const g = getGroup(id);
  const items = productsInGroup(id);
  return {
    text: [`${g.name}: ${g.summary}`, "Covers we arrange include:"],
    bullets: items.map((p) => p.name),
    links: [{ label: `View ${g.name}`, href: groupHref(id) }],
    whatsapp: `Hello Pearl, I'd like to know more about ${g.name}.`,
  };
};

const topics: Topic[] = [
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "hii", "namaste", "good morning", "good afternoon", "good evening"],
    reply: () => greeting,
  },
  {
    id: "thanks",
    keywords: ["thanks", "thank you", "thank", "great", "ok", "okay", "cool", "bye"],
    reply: () => ({
      text: ["You're welcome. If you'd like to speak with an advisor, we're a message away on WhatsApp."],
      whatsapp: WA_GENERAL,
    }),
  },
  {
    id: "contact",
    keywords: ["contact", "phone", "call", "number", "mobile", "email", "mail", "reach", "whatsapp", "talk", "speak", "human", "advisor", "adviser", "expert", "agent", "call back", "callback", "support", "help"],
    reply: () => ({
      text: ["You can reach our team on:"],
      bullets: [`Phone: ${site.contact.phoneDisplay}`, `Email: ${site.contact.email}`, "WhatsApp: use the button below"],
      links: [{ label: "Contact page", href: "/contact-us/" }],
      whatsapp: WA_GENERAL,
    }),
  },
  {
    id: "about",
    keywords: ["about", "who are you", "about pearl", "company", "experience", "since", "history", "background", "pearl insurance"],
    reply: () => ({
      text: [
        `${site.name} is a direct insurance broker for General and Life insurance, serving corporate and retail clients since ${site.foundingYear} (over ${yearsSinceFounding()} years).`,
        "We focus on understanding your risks and recommending comprehensive cover, rather than being price-centric alone. We have offices in New Delhi and Jaipur.",
      ],
      links: [{ label: "About Pearl", href: "/about-us/" }],
      chips: ["Our services", "Leadership team"],
    }),
  },
  {
    id: "broker",
    keywords: ["broker", "what is a broker", "why broker", "what does a broker do", "agent vs broker"],
    reply: () => ({ text: [faq("What does an insurance broker do")], chips: ["Our services", "Get a quote"] }),
  },
  {
    id: "services",
    keywords: ["service", "services", "product", "products", "offer", "what do you do", "insurance type", "types of insurance", "cover", "coverage", "solution", "solutions", "policies"],
    reply: () => ({
      text: ["We arrange corporate and retail insurance:"],
      bullets: [...corporateGroups.map((g) => `${g.name} (corporate)`), "Health, life, motor, travel and home (retail)"],
      links: [{ label: "All insurance solutions", href: "/insurance-solutions/" }],
      chips: ["Corporate insurance", "Retail insurance", "Employee benefits"],
    }),
  },
  {
    id: "corporate",
    keywords: ["corporate", "business", "company insurance", "commercial", "sme", "msme", "enterprise", "firm", "organisation", "organization"],
    reply: () => ({
      text: [faq("What is the difference between corporate").split(". ")[0] + ".", "Our corporate solutions are grouped into:"],
      bullets: corporateGroups.map((g) => g.name),
      links: [{ label: "Corporate insurance", href: "/insurance-solutions/corporate/" }],
      whatsapp: "Hello Pearl, I'd like to discuss corporate insurance for my business.",
      chips: ["General insurance", "Liability insurance", "Employee benefits"],
    }),
  },
  { id: "general", keywords: ["general insurance", "property", "asset", "assets", "factory", "plant", "warehouse", "stock", "engineering"], reply: () => groupReply("general-insurance") },
  { id: "liability", keywords: ["liability", "liability insurance", "specialty", "speciality"], reply: () => groupReply("liability-specialty-insurance") },
  { id: "benefits", keywords: ["employee benefit", "employee benefits", "employee", "employees", "staff", "group insurance", "group policy", "group cover"], reply: () => groupReply("employee-benefits") },
  {
    id: "life",
    keywords: ["life", "life insurance", "life cover"],
    reply: () => ({
      text: ["We arrange life insurance for individuals and for employers:"],
      bullets: ["Individual Term / Life Insurance", "Group Term Life Insurance (for employees)", "Group Gratuity Insurance"],
      links: [
        { label: "Individual term / life", href: productHref("individual-term-life-insurance") },
        { label: "Group life solutions", href: groupHref("life-insurance") },
      ],
      whatsapp: "Hello Pearl, I'd like to know more about life insurance.",
    }),
  },
  {
    id: "retail",
    keywords: ["retail", "personal", "individual", "family", "myself", "my family", "parents"],
    reply: () => ({
      ...groupReply("retail"),
      text: [`Retail insurance: ${getGroup("retail").summary}`, "Covers we arrange include:"],
    }),
  },
  {
    id: "claims",
    keywords: ["claim", "claims", "settlement", "settle", "intimation", "surveyor", "reimbursement", "cashless", "rejected", "repudiated"],
    reply: () => ({
      text: [
        faq("Can Pearl assist during the claims process"),
        "If you have a claim in progress, message our team on WhatsApp with your policy number so we can help.",
      ],
      links: [{ label: "Claims assistance", href: "/claims-assistance/" }],
      whatsapp: "Hello Pearl, I need help with an insurance claim.",
    }),
  },
  {
    id: "quote",
    keywords: ["quote", "quotation", "price", "pricing", "premium", "cost", "how much", "rate", "rates", "buy", "purchase", "apply", "estimate"],
    reply: () => ({
      text: [
        "Premiums depend on what is being insured, so we prepare each quote individually.",
        faq("What information is required to get an insurance quote"),
      ],
      links: [{ label: "Request a quote online", href: "/contact-us/#enquire" }],
      whatsapp: "Hello Pearl, I'd like an insurance quote.",
    }),
  },
  {
    id: "renewal",
    keywords: ["renew", "renewal", "existing policy", "my policy", "endorsement", "policy copy", "expired", "expiring", "port", "portability"],
    reply: () => ({
      text: [
        "We support clients through the life of their policy, including renewals and servicing.",
        "For anything about a specific policy, please message our team on WhatsApp with your policy details.",
      ],
      whatsapp: "Hello Pearl, I need help with my existing policy.",
    }),
  },
  {
    id: "location",
    keywords: ["address", "office", "offices", "location", "located", "where", "visit", "branch", "delhi", "new delhi", "saket", "jaipur", "rajasthan", "map", "directions"],
    reply: () => ({
      text: ["We have two offices:"],
      bullets: site.offices.map((o) => `${o.label}, ${o.city}: ${o.lines.join(", ")}`),
      links: [{ label: "Contact & directions", href: "/contact-us/" }],
      chips: ["Contact details"],
    }),
  },
  {
    id: "industries",
    keywords: ["industry", "industries", "sector", "sectors", "manufacturing", "pharma", "construction", "hospitality", "education", "textile", "shipping", "agriculture", "automobile", "software", "it company", "energy", "food"],
    reply: () => ({
      text: ["We work with businesses across fifteen industries, understanding their operations and exposures before recommending cover."],
      links: [{ label: "Industries we serve", href: "/industries/" }],
      whatsapp: "Hello Pearl, I'd like to discuss insurance for my industry.",
    }),
  },
  {
    id: "team",
    keywords: ["team", "leadership", "leaders", "founder", "director", "principal officer", "management", "people behind"],
    reply: () => ({
      text: [`Our leadership brings decades of experience across underwriting, claims, loss adjusting, liability and financial advisory. Our Principal Officer is ${site.regulatory.principalOfficer}.`],
      links: [{ label: "Meet our leaders", href: "/our-team/" }],
    }),
  },
  {
    id: "licence",
    keywords: ["irdai", "licence", "license", "registered", "registration", "certified", "authorised", "authorized", "legit", "genuine"],
    reply: () => ({
      text: [`${site.name} is a ${site.regulatory.licenceCategory}. For licence details, please ask our team.`],
      whatsapp: "Hello Pearl, could you share your IRDAI licence details?",
    }),
  },
];

/* ───────────────────────── Products ───────────────────────── */

/** Extra ways people name each product (the product name itself is always matched). */
const productAliases: Record<string, string[]> = {
  "fire-insurance": ["fire", "sfsp"],
  "industrial-all-risk": ["iar", "industrial all risk"],
  "burglary-insurance": ["burglary", "theft"],
  "machinery-breakdown": ["machinery", "breakdown"],
  "electronic-equipments": ["electronic", "electronic equipment", "computers"],
  "all-risk-insurance": ["all risk"],
  "money-insurance": ["money", "cash in transit", "cash"],
  "marine-insurance": ["marine", "cargo", "transit", "shipment", "import", "export"],
  "contractor-all-risk": ["contractor", "contractors", "construction project"],
  "erection-all-risk": ["erection", "installation"],
  "fidelity-insurance": ["fidelity", "employee fraud", "employee dishonesty"],
  "motor-fleet-insurance": ["fleet", "motor fleet", "commercial vehicle", "commercial vehicles", "trucks"],
  "workmen-compensation": ["workmen", "workmen compensation", "workmen's compensation", "wc", "worker", "workers", "labour"],
  "group-term-life-insurance": ["group term", "group life", "gtl", "edli"],
  "group-gratuity-insurance": ["gratuity"],
  "group-health-insurance": ["group health", "gmc", "group mediclaim", "employee health", "corporate health"],
  "group-personal-accident": ["gpa", "group accident", "group personal accident"],
  "group-health-insurance-with-opd-benefits": ["opd", "outpatient"],
  "directors-and-officers-insurance": ["d&o", "d and o", "directors and officers", "directors liability", "management liability"],
  "commercial-general-liability-insurance": ["cgl", "general liability", "product liability", "third party liability"],
  "public-liability-act-1991": ["public liability", "pla", "hazardous"],
  "professional-indemnity": ["professional indemnity", "indemnity", "pi"],
  "crime-insurance": ["crime"],
  "cyber-insurance": ["cyber", "data breach", "ransomware", "hacking", "hack"],
  "credit-insurance": ["credit", "trade credit", "receivables"],
  "errors-ommission": ["e&o", "errors", "omissions", "errors and omissions"],
  "individual-term-life-insurance": ["term", "term insurance", "term plan", "term life"],
  "floater-individual-health-insurance": ["health", "health insurance", "mediclaim", "floater", "family floater", "medical", "hospital", "hospitalisation", "hospitalization"],
  "top-up-insurance": ["top up", "topup", "top-up", "super top up"],
  "critical-illness-insurance": ["critical illness", "cancer", "heart attack"],
  "personal-accident-insurance": ["personal accident", "accident cover"],
  "travel-insurance": ["travel", "trip", "abroad", "overseas", "visa", "international travel"],
  "home-insurance": ["home", "house", "flat", "apartment", "household"],
  "motor-insurance": ["motor", "car", "bike", "two wheeler", "scooter", "vehicle"],
};

const productReply = (slug: string): BotReply => {
  const p = products.find((x) => x.slug === slug)!;
  return {
    text: [`${p.name}: ${p.short}`, "For a quote or to check what suits you, our team can help on WhatsApp."],
    links: [{ label: `About ${p.name}`, href: productHref(p.slug) }],
    whatsapp: `Hello Pearl, I'd like a quote for ${p.name}.`,
  };
};

/* ───────────────────────── Matching ───────────────────────── */

const normalise = (s: string) =>
  ` ${s
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9&'\s-]/g, " ")
    .replace(/-/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;

/** Strips a plural "s" so "claims" matches "claim" */
const singular = (s: string) => s.replace(/\b([a-z]{4,})s\b/g, "$1");

/** Score = word count of the longest keyword found (more specific wins); 0 = no match */
function score(text: string, keywords: string[]): number {
  let best = 0;
  for (const k of keywords) {
    const kw = normalise(k);
    if (text.includes(kw) || singular(text).includes(singular(kw))) best = Math.max(best, kw.trim().split(" ").length);
  }
  return best;
}

const fallback = (question: string): BotReply => ({
  text: [
    "I can help with general questions about Pearl and our insurance services.",
    "For this one, our team can give you a proper answer on WhatsApp.",
  ],
  whatsapp: `Hello Pearl, ${question.trim().slice(0, 300)}`,
  chips: starterChips,
});

export function answer(question: string): BotReply {
  const text = normalise(question);

  // Products: name or alias
  let product: { slug: string; s: number } | null = null;
  for (const p of products) {
    const s = score(text, [p.name, ...(productAliases[p.slug] ?? [])]);
    if (s > (product?.s ?? 0)) product = { slug: p.slug, s };
  }

  // Topics
  let topic: { t: Topic; s: number } | null = null;
  for (const t of topics) {
    const s = score(text, t.keywords);
    if (s > 0 && s >= (topic?.s ?? 0)) topic = { t, s }; // on a tie the later (more specific) topic wins
  }

  // A claim, renewal or quote question about a product: the action matters most, but carry the product into WhatsApp
  const action = topics.filter((t) => ["claims", "renewal", "quote"].includes(t.id)).find((t) => score(text, t.keywords) > 0);
  if (action) {
    const reply = action.reply();
    if (product) {
      const name = products.find((p) => p.slug === product.slug)!.name;
      if (action.id === "quote") return productReply(product.slug);
      reply.whatsapp = `${reply.whatsapp?.replace(/\.$/, "")} (${name}).`;
    }
    return reply;
  }

  // Greetings/thanks only win when nothing more specific was asked
  const weak = topic && ["greeting", "thanks"].includes(topic.t.id);
  if (product && (!topic || weak || product.s >= topic.s)) return productReply(product.slug);
  if (topic) return topic.t.reply();
  return fallback(question);
}
