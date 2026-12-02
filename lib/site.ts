/**
 * Central business information.
 *
 * Everything here is taken from the existing pearlinsurancebroker.com website.
 * Update values in this single file — they flow through the entire site,
 * structured data and emails.
 *
 * ⚠ ITEMS REQUIRING CLIENT VERIFICATION are marked `TODO(verify)`.
 */

export const site = {
  name: "Pearl Insurance Broker",
  legalName: "Pearl Insurance Broker", // TODO(verify): full registered company name (e.g. "… Private Limited")
  tagline: "Risk Management & Beyond!",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.pearlinsurancebroker.com").replace(/\/$/, ""),
  description:
    "Pearl Insurance Broker is a direct insurance broking entity providing General and Life insurance services and risk management solutions to corporate and retail clients across North India.",
  foundingYear: 2003,

  contact: {
    phoneDisplay: "+91 81781 57638",
    phoneHref: "tel:+918178157638",
    /** WhatsApp number in international format, digits only (used for wa.me links) */
    whatsappNumber: "918178157638",
    whatsappHref:
      "https://wa.me/918178157638?text=" +
      encodeURIComponent("Hello Pearl Insurance Broker, I would like to enquire about your insurance services."),
    email: "enquiry@pearlinsurancebroker.com",
    secondaryEmail: "pearl@pearlinsurancebroker.com",
    infoEmail: "info@pearlinsurancebroker.com",
  },

  offices: [
    {
      label: "Corporate Branch Office",
      city: "New Delhi",
      lines: ["DSC-226, DLF South Court", "Saket, New Delhi 110017"],
      street: "DSC-226, DLF South Court, Saket",
      locality: "New Delhi",
      region: "Delhi",
      postalCode: "110017",
    },
    {
      label: "Registered Office",
      city: "Jaipur",
      lines: ["207, 222, Ganpati Plaza, Mirza Ismail Road", "Sindhi Camp, Jaipur, Rajasthan 302001"],
      street: "207, 222, Ganpati Plaza, Mirza Ismail Road, Sindhi Camp",
      locality: "Jaipur",
      region: "Rajasthan",
      postalCode: "302001",
    },
  ],

  /**
   * Headline statistics shown on the existing website.
   * TODO(verify): confirm these figures with Pearl before launch. Edit `value` only.
   */
  stats: [
    { value: 15000, suffix: "+", label: "Happy Clients", note: "Corporate and retail clients served" },
    { value: 50, suffix: "+", label: "Awards Won", note: "Recognition across the industry" },
    { value: 2000, suffix: "+", label: "Claims Settled", note: "Claims supported through to settlement" },
  ],

  /** Only verified accounts linked from the current website. */
  social: [
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61565338617952" },
    { label: "Instagram", href: "https://www.instagram.com/pearl_insurance_broker/" },
  ],

  /**
   * Regulatory disclosure. IRDAI broker licence details are legally required
   * to be displayed by insurance brokers in India. They were not published on
   * the previous website and MUST be supplied by Pearl — never guessed.
   */
  regulatory: {
    irdaiLicenceNo: "", // TODO(verify): IRDAI Licence / Registration No.
    licenceCategory: "Direct Broker (General & Life)", // as described on the existing About page
    licenceValidTill: "", // TODO(verify)
    cin: "", // TODO(verify): Corporate Identification Number
    principalOfficer: "RC Patnaik",
  },
} as const;

export type Site = typeof site;

export const yearsSinceFounding = () => new Date().getFullYear() - site.foundingYear;
