# Pearl Insurance Broker — Website

The redesigned corporate website for **Pearl Insurance Broker**, built with Next.js (App Router), React and TypeScript. Plain CSS design tokens handle styling, with no UI framework.

- 53 statically prerendered pages, plus one server route for enquiries
- All 34 product pages keep their existing URLs (`/services/<slug>/`)
- The legacy WordPress category URLs redirect permanently (308) to the new structure

---

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in SMTP details (see below)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

Requires Node.js 20 or newer.

---

## Enquiry form: required configuration ⚠

Every enquiry form posts to `POST /api/enquiry/` (`app/api/enquiry/route.ts`). The route validates the data on the server and delivers it by email, by webhook, or both. **No credentials ever reach the browser.**

If nothing is configured, the form shows the visitor an honest *"temporarily unavailable"* message with the phone number and email address. It never fakes a success.

Set these in `.env.local` locally, or in your hosting provider's environment settings in production:

| Variable | Purpose |
|---|---|
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | SMTP account that sends the enquiry email. Use an **app password**. |
| `ENQUIRY_TO` | Recipient(s), comma-separated. Default: `enquiry@pearlinsurancebroker.com` |
| `ENQUIRY_FROM` | Sender, e.g. `"Pearl Website <no-reply@pearlinsurancebroker.com>"`. Must be permitted by the SMTP provider and covered by the domain's SPF and DKIM records. |
| `ENQUIRY_SEND_ACKNOWLEDGEMENT` | `true` sends the visitor a short "we've received your enquiry" email. |
| `ENQUIRY_WEBHOOK_URL`, `ENQUIRY_WEBHOOK_SECRET` | Optional. Also POST each enquiry as JSON to a CRM or automation tool (Zoho, HubSpot, Zapier, Make…). |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Optional. Enables Cloudflare Turnstile verification. |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL, used for SEO tags and the sitemap. |

Each enquiry email arrives with **Reply-To set to the visitor**, so staff can reply directly. All user input is HTML-escaped and stripped of line breaks in headers.

**Spam protection** is always active:
- a honeypot field
- a minimum fill time
- a same-origin check
- a per-IP rate limit (5 per 10 minutes)

Turnstile is added on top when its keys are set. The rate limiter is in memory and applies per server instance. On multi-instance or serverless hosting, swap in a shared store such as Upstash Redis (`lib/server/spam.ts`).

> **Hosting note:** because of the enquiry API, the site needs a Node.js host (Vercel, Netlify, a VPS with `npm start`, Hostinger Node hosting, etc.). It cannot be deployed as a purely static export.

---

## Editing content

| What | Where |
|---|---|
| Phone, emails, offices, **statistics**, social links, regulatory details | `lib/site.ts` |
| Product catalogue (names, groups, short descriptions, icons, enquiry mapping) | `lib/products.ts` |
| Long-form product page copy (migrated from the existing site) | `content/product-pages.json` |
| Home banner slides (eyebrow, headline, text, photo, CTA) | `components/home/Hero.tsx` → `slides` |
| Testimonials, industries, FAQ, Why Pearl pillars, leadership, Knowledge Centre | `lib/content.ts` |
| Design tokens (colours, type scale, spacing, motion) | `styles/tokens.css` |

The statistics (15,000+ clients, 50+ awards, 2,000+ claims) are a single array in `lib/site.ts`. Change `value` and every count-up updates.

To publish a Knowledge Centre article, change its entry in `lib/content.ts` to `status: "published"` and add `href` and `date`.

---

## Before launch: items Pearl must supply or verify

These items were **not** on the existing website and were deliberately not invented:

1. **IRDAI licence number, category confirmation and validity date**, plus the **CIN** (`lib/site.ts` → `regulatory`). IRDAI requires brokers to display these. A visible placeholder currently shows in the footer and on `/disclaimer/`.
2. **Full registered company name** (`legalName`).
3. **Statistics:** confirm 15,000+ / 50+ / 2,000+ are current.
4. **Legal pages:** Privacy Policy, Terms and Disclaimer are clearly marked **drafts**. They need review by legal or compliance, including DPDP Act 2023 and grievance-officer details.
5. **Knowledge Centre:** the six cards are labelled placeholders. Supply real articles.
6. **Leadership portraits:** monograms are shown until photos are supplied.
7. **Claims on product pages** migrated verbatim from the old site, e.g. *"24/7 customer service"* on some pages and *"extensive network of authorized garages"* on Motor. Confirm these are still accurate or edit `content/product-pages.json`.
8. **Third social icon:** the old site had a social icon linking nowhere. Only the verified Facebook and Instagram accounts are linked.
9. **Photography:** the site uses licensed Unsplash photographs (free for commercial use), optimised to WebP in `public/images/photos/`. Replace them with Pearl's own office and team photography where possible.
10. **Email addresses:** the old site showed `enquiry@` but its mailto link used `pearl@`, and the contact page also listed `info@`. Confirm which inbox should receive website enquiries (`ENQUIRY_TO`).

---

## Project structure

```
app/                       Routes (App Router)
  page.tsx                 Home
  services/[slug]/         Product detail template (34 pages, legacy URLs)
  insurance-solutions/     Hub, /corporate/, /retail/
  about-us/ our-team/ industries/ claims-assistance/ insights/ contact-us/
  privacy-policy/ terms-and-conditions/ disclaimer/
  api/enquiry/route.ts     Enquiry endpoint
  sitemap.ts robots.ts     SEO
components/
  layout/                  Header (mega menu, mobile drawer), Footer, MobileCta
  home/                    Home sections (Hero, Stats, Solutions, About, …)
  sections/                Reusable page sections (PageHero, Faq, FinalCta, ProductCard)
  forms/EnquiryForm.tsx    Validated, accessible enquiry form
  ui/                      Icon set, Button, SplitText, Tilt, CountUp, RevealObserver
lib/                       Content, validation, SEO helpers, server-only delivery
styles/                    tokens → base → components → home → pages
public/images/             Brand assets and optimised photography
```

## Motion and accessibility

- Animations use only `transform` and `opacity`. One shared `IntersectionObserver` drives all scroll reveals.
- Hero parallax and card tilt switch off on touch devices. All motion is disabled under `prefers-reduced-motion`.
- Content stays visible without JavaScript: reveal styles only apply once JS has loaded.
- The mega menu, drawer, tabs, carousel and accordion are keyboard-operable with correct ARIA.

## SEO

- Per-page titles and descriptions, canonical URLs, Open Graph and Twitter cards
- `sitemap.xml` and `robots.txt`
- Structured data:
  - `InsuranceAgency`, with both offices
  - `BreadcrumbList`
  - `Service` on each product page
  - `FAQPage` on the home page
- No ratings, awards or credentials are added to structured data.
