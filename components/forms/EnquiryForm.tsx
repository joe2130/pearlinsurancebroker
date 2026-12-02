"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import Script from "next/script";
import { Icon } from "@/components/ui/Icon";
import { requirementOptions, type Requirement } from "@/lib/products";
import { validateField, validateEnquiry, LIMITS, type EnquiryErrors } from "@/lib/validation";
import { site } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error";
type FieldName = keyof EnquiryErrors;

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
    };
  }
}

interface Props {
  title?: string;
  subtitle?: string;
  defaultRequirement?: Requirement;
  /** Product name for context in the email (product pages) */
  product?: string;
  /** Read ?requirement= from the URL (contact page) */
  readQuery?: boolean;
  compact?: boolean;
  id?: string;
  className?: string;
}

export function EnquiryForm({
  title = "Let's Find the Right Protection for You",
  subtitle = "Share a few details and a Pearl advisor will get in touch.",
  defaultRequirement,
  product,
  readQuery = false,
  compact = false,
  id = "enquire",
  className = "",
}: Props) {
  const uid = useId();
  const f = (n: string) => `${uid}-${n}`;
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const startedAt = useRef<number>(0);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const turnstileId = useRef<string | undefined>(undefined);

  const [values, setValues] = useState({
    fullName: "",
    companyName: "",
    phone: "",
    email: "",
    requirement: (defaultRequirement ?? "") as string,
    message: product ? `I'd like to know more about ${product}.` : "",
  });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string>("");
  const [turnstileToken, setTurnstileToken] = useState("");

  useEffect(() => {
    startedAt.current = Date.now();
    if (readQuery) {
      const q = new URLSearchParams(window.location.search).get("requirement");
      if (q && (requirementOptions as readonly string[]).includes(q)) setValues((v) => ({ ...v, requirement: q }));
    }
  }, [readQuery]);

  const renderTurnstile = () => {
    if (!TURNSTILE_SITE_KEY || !window.turnstile || !turnstileRef.current || turnstileId.current) return;
    turnstileId.current = window.turnstile.render(turnstileRef.current, {
      sitekey: TURNSTILE_SITE_KEY,
      callback: (t: string) => setTurnstileToken(t),
      "expired-callback": () => setTurnstileToken(""),
      appearance: "interaction-only",
    });
  };

  const update = (name: FieldName, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (touched[name]) setErrors((e) => ({ ...e, [name]: validateField(name, value) }));
  };
  const blur = (name: FieldName) => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((e) => ({ ...e, [name]: validateField(name, values[name]) }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setServerError("");

    const errs = validateEnquiry(values);
    setErrors(errs);
    setTouched({ fullName: true, companyName: true, phone: true, email: true, requirement: true, message: true });
    const firstInvalid = (Object.keys(errs) as FieldName[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setServerError("Please complete the security check below.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    const fd = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/enquiry/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          product,
          source: typeof window !== "undefined" ? window.location.pathname : "",
          website: fd.get("website") || "",
          startedAt: startedAt.current,
          turnstileToken,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: EnquiryErrors };
      if (res.ok && data.ok) {
        setStatus("success");
        requestAnimationFrame(() => statusRef.current?.focus());
        return;
      }
      if (data.fields) setErrors(data.fields);
      setServerError(data.error || "Something went wrong.");
      setStatus("error");
      if (turnstileId.current) window.turnstile?.reset(turnstileId.current);
    } catch {
      setServerError("We couldn't reach our server. Please check your connection and try again.");
      setStatus("error");
    }
  }

  const reset = () => {
    setValues({ fullName: "", companyName: "", phone: "", email: "", requirement: defaultRequirement ?? "", message: "" });
    setErrors({});
    setTouched({});
    setStatus("idle");
    startedAt.current = Date.now();
  };

  const err = (name: FieldName) =>
    errors[name] ? (
      <p className="field__error" id={f(`${name}-err`)}>
        <Icon name="alert" />
        {errors[name]}
      </p>
    ) : null;

  const fieldProps = (name: FieldName) => ({
    id: f(name),
    name,
    value: values[name],
    onBlur: () => blur(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? f(`${name}-err`) : undefined,
    className: "field__control",
  });

  return (
    <div className={`enquiry ${compact ? "enquiry--compact" : ""} ${className}`.trim()} id={id}>
      {TURNSTILE_SITE_KEY ? (
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="lazyOnload" onReady={renderTurnstile} />
      ) : null}

      {status === "success" ? (
        <div className="enquiry__success" role="status" tabIndex={-1} ref={statusRef}>
          <span className="enquiry__success-mark" aria-hidden="true">
            <Icon name="check" strokeWidth={2} />
          </span>
          <h3>Thank you{values.fullName ? `, ${values.fullName.split(" ")[0]}` : ""}.</h3>
          <p>
            Your enquiry has been received. A member of the Pearl team will contact you shortly on the details you shared.
          </p>
          <p>
            Need help sooner? Call <a className="link" href={site.contact.phoneHref}>{site.contact.phoneDisplay}</a>
          </p>
          <button type="button" className="btn btn--ghost btn--sm btn--plain" onClick={reset}>
            Send another enquiry
          </button>
        </div>
      ) : (
        <form ref={formRef} noValidate onSubmit={onSubmit} aria-labelledby={f("title")}>
          <div className="enquiry__head">
            <h2 className="enquiry__title" id={f("title")}>
              {title}
            </h2>
            {subtitle ? <p className="enquiry__sub">{subtitle}</p> : null}
          </div>

          <div className="enquiry__grid">
            <div className={`field ${errors.fullName ? "has-error" : ""}`}>
              <label className="field__label" htmlFor={f("fullName")}>
                Full Name
              </label>
              <input {...fieldProps("fullName")} type="text" autoComplete="name" required maxLength={LIMITS.name}
                onChange={(e) => update("fullName", e.target.value)} placeholder="Your name" />
              {err("fullName")}
            </div>

            <div className={`field ${errors.companyName ? "has-error" : ""}`}>
              <label className="field__label" htmlFor={f("companyName")}>
                <span>Company Name</span> <span className="opt">Optional</span>
              </label>
              <input {...fieldProps("companyName")} type="text" autoComplete="organization" maxLength={LIMITS.company}
                onChange={(e) => update("companyName", e.target.value)} placeholder="Organisation" />
              {err("companyName")}
            </div>

            <div className={`field ${errors.phone ? "has-error" : ""}`}>
              <label className="field__label" htmlFor={f("phone")}>
                Phone Number
              </label>
              <input {...fieldProps("phone")} type="tel" inputMode="tel" autoComplete="tel" required maxLength={20}
                onChange={(e) => update("phone", e.target.value)} placeholder="+91 98765 43210" />
              {err("phone")}
            </div>

            <div className={`field ${errors.email ? "has-error" : ""}`}>
              <label className="field__label" htmlFor={f("email")}>
                Email Address
              </label>
              <input {...fieldProps("email")} type="email" inputMode="email" autoComplete="email" required maxLength={LIMITS.email}
                onChange={(e) => update("email", e.target.value)} placeholder="you@email.com" />
              {err("email")}
            </div>

            <div className={`field span-2 ${errors.requirement ? "has-error" : ""}`}>
              <label className="field__label" htmlFor={f("requirement")}>
                Insurance Requirement
              </label>
              <select {...fieldProps("requirement")} required
                className={`field__control ${values.requirement ? "" : "is-placeholder"}`}
                onChange={(e) => {
                  update("requirement", e.target.value);
                  setErrors((er) => ({ ...er, requirement: validateField("requirement", e.target.value) }));
                }}>
                <option value="" disabled>
                  Select your requirement
                </option>
                {requirementOptions.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
              {err("requirement")}
            </div>

            {!compact || product ? (
              <div className={`field span-2 ${errors.message ? "has-error" : ""}`}>
                <label className="field__label" htmlFor={f("message")}>
                  <span>Brief Message</span> <span className="opt">Optional</span>
                </label>
                <textarea {...fieldProps("message")} rows={2} maxLength={LIMITS.message}
                  onChange={(e) => update("message", e.target.value)} placeholder="Tell us briefly what you'd like to protect" />
                {err("message")}
              </div>
            ) : null}

            {/* Honeypot — hidden from people and assistive tech */}
            <div className="hp" aria-hidden="true">
              <label htmlFor={f("website")}>Leave this field empty</label>
              <input id={f("website")} name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
            </div>
          </div>

          {TURNSTILE_SITE_KEY ? <div className="turnstile" ref={turnstileRef} /> : null}

          <div className="enquiry__foot">
            <div aria-live="assertive">
              {status === "error" && serverError ? (
                <div className="alert" role="alert">
                  <Icon name="alert" />
                  <p>
                    {serverError} You can also reach us at{" "}
                    <a href={site.contact.phoneHref}>{site.contact.phoneDisplay}</a> or{" "}
                    <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
                  </p>
                </div>
              ) : null}
            </div>
            <button type="submit" className="btn btn--coral btn--block" disabled={status === "submitting"} aria-busy={status === "submitting"}>
              <span>{status === "submitting" ? "Sending your request…" : "Request a Consultation"}</span>
              <span className="btn__icon" aria-hidden="true">
                {status === "submitting" ? <span className="spinner" /> : <Icon name="arrow-right" />}
              </span>
            </button>
            <p className="enquiry__fine">
              By submitting, you agree to be contacted by Pearl Insurance Broker about your enquiry. Read our{" "}
              <Link href="/privacy-policy/">Privacy Policy</Link>.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
