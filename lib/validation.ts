import { requirementOptions, type Requirement } from "./products";

/**
 * Shared enquiry validation — used by the browser form for instant feedback
 * and by the API route as the authoritative check.
 */

export interface EnquiryInput {
  fullName: string;
  companyName?: string;
  phone: string;
  email: string;
  requirement: Requirement | "";
  message?: string;
  /** Page the enquiry was sent from (for context in the email) */
  source?: string;
  /** Product the visitor was viewing, if any */
  product?: string;
}

export type EnquiryErrors = Partial<Record<"fullName" | "companyName" | "phone" | "email" | "requirement" | "message", string>>;

export const LIMITS = { name: 80, company: 120, email: 160, message: 1500 } as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Normalise a phone number: strip spaces, dashes, dots and brackets. */
export const normalisePhone = (v: string) => v.replace(/[\s\-().]/g, "");

/**
 * Accepts:
 *  - Indian mobiles: 9876543210, 09876543210, +919876543210, 919876543210
 *  - Indian landlines with STD code: 01141234567
 *  - International numbers in E.164 form: +4420… (8–15 digits)
 */
export function isValidPhone(raw: string): boolean {
  const v = normalisePhone(raw);
  if (/^(?:\+?91|0)?[6-9]\d{9}$/.test(v)) return true;
  if (/^0[1-9]\d{8,9}$/.test(v)) return true;
  if (/^\+(?!91)[1-9]\d{7,14}$/.test(v)) return true;
  return false;
}

export function validateField(name: keyof EnquiryErrors, value: string): string | undefined {
  const v = value.trim();
  switch (name) {
    case "fullName":
      if (!v) return "Please enter your full name.";
      if (v.length < 2) return "Name looks too short.";
      if (v.length > LIMITS.name) return `Please keep your name under ${LIMITS.name} characters.`;
      if (/[<>{}]|https?:\/\//i.test(v)) return "Please enter a valid name.";
      return;
    case "companyName":
      if (v.length > LIMITS.company) return `Please keep this under ${LIMITS.company} characters.`;
      return;
    case "phone":
      if (!v) return "Please enter your phone number.";
      if (!isValidPhone(v)) return "Enter a valid phone number, e.g. 98765 43210 or +91 98765 43210.";
      return;
    case "email":
      if (!v) return "Please enter your email address.";
      if (v.length > LIMITS.email || !EMAIL_RE.test(v)) return "Enter a valid email address, e.g. name@company.com.";
      return;
    case "requirement":
      if (!v) return "Please select an insurance requirement.";
      if (!(requirementOptions as readonly string[]).includes(v)) return "Please select a valid option.";
      return;
    case "message":
      if (v.length > LIMITS.message) return `Please keep your message under ${LIMITS.message} characters.`;
      return;
  }
}

export function validateEnquiry(input: Partial<Record<keyof EnquiryErrors, unknown>>): EnquiryErrors {
  const errors: EnquiryErrors = {};
  (["fullName", "companyName", "phone", "email", "requirement", "message"] as const).forEach((k) => {
    const raw = input[k];
    const err = validateField(k, typeof raw === "string" ? raw : "");
    if (err) errors[k] = err;
  });
  return errors;
}
