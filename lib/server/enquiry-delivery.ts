import "server-only";
import { createTransport, type Transporter } from "nodemailer";
import { site } from "@/lib/site";
import type { EnquiryInput } from "@/lib/validation";

/**
 * Server-only enquiry delivery. Credentials are read from environment
 * variables at runtime and are never bundled into client code.
 *
 * Delivery channels (either or both):
 *  1. SMTP email  — SMTP_HOST, SMTP_USER, SMTP_PASS, ENQUIRY_TO, ENQUIRY_FROM
 *  2. JSON webhook — ENQUIRY_WEBHOOK_URL (+ optional ENQUIRY_WEBHOOK_SECRET)
 */

export class DeliveryNotConfiguredError extends Error {}

const env = (k: string) => process.env[k]?.trim() || "";

export const smtpConfigured = () => Boolean(env("SMTP_HOST") && env("SMTP_USER") && env("SMTP_PASS"));
export const webhookConfigured = () => Boolean(env("ENQUIRY_WEBHOOK_URL"));

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Strip CR/LF so user input can never inject email headers. */
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

let transporter: Transporter | null = null;
function getTransporter() {
  if (!transporter) {
    const port = Number(env("SMTP_PORT") || 587);
    transporter = createTransport({
      host: env("SMTP_HOST"),
      port,
      secure: env("SMTP_SECURE") ? env("SMTP_SECURE") === "true" : port === 465,
      auth: { user: env("SMTP_USER"), pass: env("SMTP_PASS") },
    });
  }
  return transporter;
}

export interface EnquiryMeta {
  receivedAt: Date;
  ip?: string;
  userAgent?: string;
}

function renderEmail(e: EnquiryInput, meta: EnquiryMeta) {
  const rows: [string, string][] = [
    ["Full name", e.fullName],
    ["Company", e.companyName || "—"],
    ["Phone", e.phone],
    ["Email", e.email],
    ["Requirement", e.requirement],
    ...(e.product ? ([["Product viewed", e.product]] as [string, string][]) : []),
    ["Message", e.message || "—"],
    ["Submitted from", e.source || "—"],
    ["Received", meta.receivedAt.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST"],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<!doctype html><html><body style="margin:0;background:#f3f7f8;font-family:Arial,Helvetica,sans-serif;color:#202b30">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px"><tr><td align="center">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #dfe8ea;border-radius:14px;overflow:hidden">
    <tr><td style="background:#12a1b2;padding:20px 28px;color:#fff;font-size:18px;font-weight:bold">New website enquiry — ${escapeHtml(e.requirement)}</td></tr>
    <tr><td style="padding:24px 28px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;line-height:1.5">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:8px 0;border-bottom:1px solid #eef3f4;color:#64747a;width:150px;vertical-align:top">${escapeHtml(k)}</td><td style="padding:8px 0;border-bottom:1px solid #eef3f4;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`
        )
        .join("")}
      </table>
      <p style="margin:20px 0 0;font-size:13px;color:#64747a">Reply directly to this email to respond to ${escapeHtml(e.fullName)}.</p>
    </td></tr>
  </table></td></tr></table></body></html>`;
  return { text, html };
}

async function sendEmail(e: EnquiryInput, meta: EnquiryMeta) {
  const to = env("ENQUIRY_TO") || site.contact.email;
  const from = env("ENQUIRY_FROM") || env("SMTP_USER");
  const { text, html } = renderEmail(e, meta);
  const t = getTransporter();

  await t.sendMail({
    from,
    to,
    replyTo: { name: oneLine(e.fullName), address: oneLine(e.email) },
    subject: oneLine(`Website enquiry: ${e.requirement} — ${e.fullName}${e.companyName ? ` (${e.companyName})` : ""}`).slice(0, 180),
    text,
    html,
  });

  if (env("ENQUIRY_SEND_ACKNOWLEDGEMENT") === "true") {
    // Acknowledgement failures must not fail the enquiry itself.
    t.sendMail({
      from,
      to: { name: oneLine(e.fullName), address: oneLine(e.email) },
      replyTo: site.contact.email,
      subject: "We've received your enquiry — Pearl Insurance Broker",
      text: `Dear ${oneLine(e.fullName)},\n\nThank you for contacting Pearl Insurance Broker regarding ${e.requirement}. A member of our team will get in touch with you shortly.\n\nIf your requirement is urgent, please call us on ${site.contact.phoneDisplay}.\n\nWarm regards,\nPearl Insurance Broker\n${site.url}`,
    }).catch((err: Error) => console.error("[enquiry] acknowledgement email failed", err?.message));
  }
}

async function sendWebhook(e: EnquiryInput, meta: EnquiryMeta) {
  const res = await fetch(env("ENQUIRY_WEBHOOK_URL"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(env("ENQUIRY_WEBHOOK_SECRET") ? { Authorization: `Bearer ${env("ENQUIRY_WEBHOOK_SECRET")}` } : {}),
    },
    body: JSON.stringify({ ...e, receivedAt: meta.receivedAt.toISOString(), site: site.url }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
}

/**
 * Delivers the enquiry through every configured channel.
 * Succeeds if at least one channel succeeds; throws otherwise.
 */
export async function deliverEnquiry(e: EnquiryInput, meta: EnquiryMeta) {
  const channels: Promise<void>[] = [];
  if (smtpConfigured()) channels.push(sendEmail(e, meta));
  if (webhookConfigured()) channels.push(sendWebhook(e, meta));
  if (!channels.length) throw new DeliveryNotConfiguredError("No enquiry delivery channel configured");

  const results = await Promise.allSettled(channels);
  const failures = results.filter((r): r is PromiseRejectedResult => r.status === "rejected");
  failures.forEach((f) => console.error("[enquiry] delivery channel failed:", f.reason?.message || f.reason));
  if (failures.length === results.length) throw new Error("All delivery channels failed");
}
