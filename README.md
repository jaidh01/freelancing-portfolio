# Jai Dhingra — Portfolio & Development Studio

A production-oriented portfolio and development-services website for **Jai Dhingra**, positioned as a **Digital Product Developer & Technology Partner**. The site leads with development — websites, custom software, web applications and AI products — with SEO, digital marketing and social support presented as secondary services.

The visual direction is warm, editorial and restrained: warm white surfaces, near-black type, Instrument Serif accents, a small amount of cobalt and clay, generous whitespace and subtle motion.

---

## Contents

- [Documentation](#documentation)
- [Stack](#stack)
- [Local development](#local-development)
- [Environment variables](#environment-variables)
- [Contact form and email delivery](#contact-form-and-email-delivery)
- [Content updates](#content-updates)
- [SEO and metadata](#seo-and-metadata)
- [Analytics and conversion tracking](#analytics-and-conversion-tracking)
- [Deployment](#deployment)
- [Post-deploy checklist](#post-deploy-checklist)
- [Verification performed](#verification-performed)
- [Known limitations and owner actions](#known-limitations-and-owner-actions)
- [Project structure](#project-structure)

## Documentation

- [Content system](./docs/CONTENT.md) — adding services, projects and insights; metadata rules; validation
- [SEO and organic discovery](./docs/SEO.md) — requirement map, Google Search Console setup, audit commands and launch checklist

---

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15.5 (App Router) |
| UI | React 19.1, TypeScript |
| Styling | Tailwind CSS 3.4 with custom tokens and CSS utilities |
| Fonts | Local Fontsource files — Manrope Variable and Instrument Serif |
| Icons | Lucide React |
| Email | Resend via a Next.js Route Handler |
| Analytics | Optional, consent-gated Plausible-compatible script |
| Animation | CSS transitions/keyframes; no animation library |

The site is primarily server-rendered/static. `/work` reads a `category` query parameter for filtering, and the two API routes are server-rendered on demand.

---

## Local development

Requires **Node.js 20 or newer** (Next.js 15 also supports Node 18.18+, but 20+ is recommended) and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

On PowerShell, use:

```powershell
Copy-Item .env.example .env.local
```

Open `http://localhost:3000`.

### Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build and type validation |
| `npm run start` | Start the production server (after a build) |
| `npm run typecheck` | Run `tsc --noEmit` without producing files |
| `npm run validate:content` | Validate services, projects, insights, metadata and internal references |
| `npm run seo:check` | Audit a running production server: sitemap, canonicals, titles, H1s, JSON-LD, alt text, internal links, robots and 404 handling |
| `npm run lint` | Next.js lint command; ESLint is not currently configured, so use typecheck/build as the gate |

A production build can be verified locally with:

```bash
npm run build
npm run start
```

---

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values you need. Never commit `.env.local` or real API keys.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | **Yes for production** | Canonical origin used by metadata, sitemap, robots and structured data. No trailing slash. |
| `RESEND_API_KEY` | For form delivery | Resend API key. Without it the contact API returns **503** rather than pretending to send. |
| `CONTACT_FROM_EMAIL` | For form delivery | Sender address on a domain verified in Resend, e.g. `Jai Dhingra <enquiries@yourdomain.com>`. |
| `CONTACT_TO_EMAIL` | Optional | Inbox that receives enquiries. Falls back to the site email in `lib/site.ts`. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional | Google Search Console HTML verification token. |
| `NEXT_PUBLIC_ANALYTICS_SCRIPT_URL` | Optional | Analytics script URL, e.g. `https://plausible.io/js/script.js`. |
| `NEXT_PUBLIC_ANALYTICS_DOMAIN` | Optional | Analytics site domain. The consent prompt only appears when both analytics variables are set. |

### Important: set the real production domain

`lib/site.ts` currently falls back to:

```text
https://jaidhingra.netlify.app
```

That hostname is an **older, unrelated site**. It is only a placeholder. Before a production deploy, set `NEXT_PUBLIC_SITE_URL` to the final domain (for example `https://jaidhingra.com`) and redeploy so canonicals, Open Graph URLs, sitemap entries, robots output and JSON-LD all point to the correct origin.

`NEXT_PUBLIC_*` values are inlined into the client build. Change them in the hosting environment and rebuild/redeploy; changing them only at runtime is not enough for browser-side values.

---

## Contact form and email delivery

The form posts JSON to `POST /api/contact`. It asks for:

- Name (required)
- Email (required)
- Company or project name (optional)
- Project type (required, fixed list)
- Budget range (optional, fixed list)
- Project description (required, 20–5,000 characters)
- A hidden honeypot field and a submission timestamp

Validation runs on both the client and the server. The server never trusts the client and returns field-level errors. The front end moves focus to the first invalid field and exposes errors with `aria-invalid` and `aria-describedby`.

### Spam controls

- **Honeypot** — a hidden `website` field. If filled, the API returns a quiet `200` without sending anything.
- **Minimum completion time** — submissions with a `startedAt` newer than 2.5 seconds are rejected with `400`.
- **Rate limit** — 3 submissions per 10 minutes per IP address (`X-Forwarded-For` first hop, or `X-Real-IP`). The limit is in memory, per server instance.
- **Input sanitation and length limits** — all values are trimmed and capped before validation and email rendering.
- **HTML escaping** — enquiry content is escaped before being inserted into the notification email.

The in-memory rate limit is intentionally lightweight. It resets on restart and is **not shared across serverless instances or regions**. For a high-traffic production launch, add a durable limiter such as Upstash Redis, Cloudflare Turnstile or a platform WAF.

### Resend setup

1. Create a [Resend](https://resend.com) account and API key.
2. Add and verify the sending domain in Resend (SPF and DKIM DNS records).
3. Set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` in the hosting environment. The `from` address must use the verified domain.
4. Optionally set `CONTACT_TO_EMAIL`. If omitted, enquiries go to `jaidhingra402@gmail.com`.
5. Rebuild/redeploy and send a real test enquiry. Confirm it arrives and that replying goes to the enquirer (`replyTo` is set to their address).

### API responses

| Status | When it happens |
| --- | --- |
| `200` | Sent successfully, or honeypot triggered |
| `400` | Malformed JSON, or submitted faster than the 2.5 s threshold |
| `405` | A non-POST request |
| `422` | Field validation failed; response contains `errors` |
| `429` | More than 3 submissions from the same IP in 10 minutes; includes `Retry-After` |
| `502` | Resend rejected the message or the delivery request failed |
| `503` | `RESEND_API_KEY` or `CONTACT_FROM_EMAIL` is missing |

The form shows the API's real message for `502`/`503` and keeps the entered values so the visitor can retry or email directly. It never displays a fake success state.

---

## Content updates

Content is data-driven so pages, sitemap entries and structured data stay in sync.

| File | What it controls |
| --- | --- |
| `lib/site.ts` | Name, description, URL, email, phone, WhatsApp, LinkedIn, GitHub, location, navigation and social links |
| `lib/services.ts` | Service pages, summaries, scope, ideal-fit lists, process, FAQs and related content |
| `lib/projects.ts` | Work index, filters, case-study copy, technologies, links and cover variant |
| `lib/insights.ts` | Insight index, article sections, dates, topics and related content |
| `lib/contact.ts` | Project-type and budget option lists shared by the form and server validation |
| `public/images/` | Portrait and project imagery |
| `app/globals.css` | Design tokens, typography utilities, inputs, motion and shared component styles |
| `tailwind.config.ts` | Colors, fonts, breakpoints and easing tokens |

### Add a service

Add an object to `services` in `lib/services.ts` with a unique `slug`. The page at `/services/<slug>`, its metadata, FAQ structured data, sitemap entry and related links are generated automatically. Set `primary` only for the services that should be emphasised as core development offers.

### Add a project

Add an object to `projects` in `lib/projects.ts`. Choose a `cover.variant`:

- `yoje` — uses the yoga sample image at `public/images/projects/yoje-sample.webp`
- `algo`, `call`, `dance`, `portfolio` — rendered interface-study covers

The cover is a decorative composition with an accessible `aria-label`; it is not presented as a live screenshot. For real screenshots, add the files to `public/images/projects/` and extend `components/project-cover.tsx`.

The project's `filters` array controls which work-page filters include it. A project can appear in more than one filter. The `work` page counts are derived from these arrays.

### Add an insight

Add an object to `insights` in `lib/insights.ts` with a unique `slug`, ISO `date`, display date, reading time and `sections`. The article page, related links, sitemap entry and `Article` structured data are generated from the data.

### Honesty of project content

The case studies distinguish **implemented functionality**, **proofs of concept**, **interface studies** and **explorations**. Where real screenshots are unavailable, the cover is explicitly labelled “Interface study” and is not represented as a product screenshot. Results are limited to what was built and tested; no client names, logos, testimonials or performance metrics have been invented.

Before publishing, review the experience section in `app/about/page.tsx` for currency: confirm dates, the Humanli.AI end date and any resume-sourced numbers remain accurate.

### Images

- `public/images/jai-dhingra.jpg` — portrait used on the homepage and about page.
- `public/images/projects/yoje-sample.webp` — the real yoga frame used for the Yoje cover.
- Covers for the other projects are CSS/SVG interface studies.

Next.js Image optimisation is enabled for AVIF and WebP. Prefer replacing the current small portrait/Yoje source images with higher-resolution originals if better assets become available; the layout will pick them up automatically.

---

## SEO and metadata

### Implemented

- Unique `<title>` and meta description for every indexable page, via `createPageMetadata` in `lib/metadata.ts`.
- Canonical URLs generated from `NEXT_PUBLIC_SITE_URL`.
- Descriptive, static URLs for services, projects and insights.
- One `H1` per page and ordered headings; breadcrumbs on detail and legal pages.
- Open Graph and Twitter/X cards with a dynamic 1200×630 image from `GET /api/og`.
- `app/sitemap.ts` generating all public routes (23 URLs at the time of writing) with priorities and date-based `lastModified` where applicable.
- `app/robots.ts` serving `robots.txt`, allowing public pages, disallowing `/api/`, and declaring the sitemap and host.
- JSON-LD structured data:
  - `Person` and `ProfessionalService` site-wide
  - `WebSite`
  - `Service` and `FAQPage` on service pages
  - `CreativeWork` on case studies
  - `Article` on insights
  - `BreadcrumbList` on detail and legal pages
- A 404 page with its own title, `noindex` robots directive and no inherited canonical.
- `/projects` and `/projects/:slug*` permanently redirect to `/work` and `/work/:slug*` (`308`).
- Canonical fallback handling when `NEXT_PUBLIC_SITE_URL` is absent.
- Security headers in `next.config.ts`: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` and HSTS. `X-Powered-By` is disabled.
- `manifest.webmanifest`, an SVG favicon, theme colour and viewport metadata.
- Accessible focus states, skip link, mobile-menu focus trap, reduced-motion support and ARIA labelling for decorative covers.

### Dynamic social images

`app/api/og/route.tsx` renders a 1200×630 PNG using Satori. It accepts `title` and `eyebrow` query parameters. All page metadata calls it through `absoluteUrl`, so the image URL uses the configured production origin.

After deployment, check a sample URL in the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) or a similar OG debugger and refresh the cache if an old image is shown.

### Google Search Console

Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` to the HTML tag token, rebuild, and confirm the meta tag appears on the homepage. Then verify the property, submit `/sitemap.xml`, and request indexing for the homepage and main service pages. URL-prefix or Domain properties can also be verified through DNS instead. Full steps and monitoring guidance are in [docs/SEO.md](./docs/SEO.md).

### Automated SEO audit

Run the check against a production build, not the dev server:

```bash
npm run build
npm run start
npm run seo:check
```

Against a deployed site, set `SITE_URL` and `EXPECTED_ORIGIN`:

```bash
SITE_URL=https://jaidhingra.com EXPECTED_ORIGIN=https://jaidhingra.com npm run seo:check
```

`seo:check` verifies all sitemap URLs return `200`, canonicals match the page path, titles and descriptions exist and are unique, each page has exactly one `H1`, JSON-LD parses, images have alt attributes, internal links resolve, `robots.txt` allows crawling, and missing pages return `404` with `noindex` and no canonical.

### SEO launch checklist

- [ ] Set `NEXT_PUBLIC_SITE_URL` to the exact final origin (https, no trailing slash).
- [ ] Run `npm run validate:content`, `npm run typecheck`, `npm run build` and `npm run seo:check`.
- [ ] Decide on `www` vs non-`www` and add the other as a permanent redirect at the host/domain level.
- [ ] Confirm all canonical tags use the final domain.
- [ ] Submit the sitemap in Google Search Console and Bing Webmaster Tools.
- [ ] Check `robots.txt` does not block the site and references the final sitemap URL.
- [ ] Validate one service, project and insight URL in a structured-data validator.
- [ ] Re-check Open Graph images after the domain change.
- [ ] Test the 404 page and `/projects` redirects in production.
- [ ] Confirm analytics consent defaults to no script and that declining leaves no analytics request.
- [ ] Submit a real contact enquiry and confirm delivery and reply-to behaviour.

---

## Analytics and conversion tracking

Analytics is optional and **off by default**. It only loads when both `NEXT_PUBLIC_ANALYTICS_SCRIPT_URL` and `NEXT_PUBLIC_ANALYTICS_DOMAIN` are set, and only after the visitor chooses **Accept** in the consent banner.

- Consent is stored in `localStorage` under `jd-analytics-consent` (`accepted` or `declined`).
- No analytics script is loaded before consent.
- Declining suppresses the script; the site continues to work normally.
- The privacy page explains the choice and how to clear it.

When a contact submission succeeds, `trackEnquiryConversion()` fires:

- Plausible event: `Enquiry submitted` with `source: "contact_form"`
- `dataLayer` event: `enquiry_submitted`

Both are gated on analytics consent. The event fires **only after** the API returns a successful `{ ok: true }` response; it is not fired on validation errors, delivery failures or the unconfigured `503` path.

If you later add Google Tag Manager or another tag manager, keep the same consent gate and configure the `enquiry_submitted` trigger there. The repository does not ship GTM.

---

## Deployment

### Vercel (recommended for Next.js)

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import it into Vercel; the framework preset should detect Next.js.
3. Add the environment variables from `.env.example` (at minimum `NEXT_PUBLIC_SITE_URL`; add Resend values for a working form).
4. Deploy.
5. Add the production domain in Vercel and configure DNS.
6. Set the preferred `www`/apex redirect.
7. Redeploy after any `NEXT_PUBLIC_*` change.
8. Run the post-deploy checklist above.

### Other Node hosts

The site can run on any platform that supports Next.js 15 with a Node runtime:

```bash
npm ci
npm run build
npm run start
```

The server listens on `PORT` when provided by the platform. Keep the `/api/contact` and `/api/og` routes on the Node runtime; the contact route explicitly sets `export const runtime = "nodejs"`.

### Resend DNS

Verify the sending domain in Resend before expecting form delivery. A `from` address on an unverified domain will fail with a `502`. Gmail or other consumer addresses generally cannot be used as the `from` address unless the domain is verified with the provider.

### Domain and canonical warning

Do not launch while `NEXT_PUBLIC_SITE_URL` still points to the placeholder. The current fallback (`https://jaidhingra.netlify.app`) belongs to an older site with different content. Shipping with it would publish canonical and sitemap URLs for the wrong site.

---

## Verification performed

The following was checked against a local production build (`npm run build && npm run start`) on 2 December 2026:

### Build and types

- `npm run typecheck` — passes.
- `npm run validate:content` — passes (7 services, 5 projects, 3 insights, 23 sitemap routes).
- `npm run build` — passes; 32 routes generated; shared First Load JS 103 kB.
- All 23 sitemap URLs return `200` when requested locally.
- `npm run seo:check` — passes against the final production build.

### Accessibility

- axe-core checks on **48 page loads** — all sitemap routes plus the 404 page, at 1440 px and 390 px — reported **0 violations** for WCAG 2.0/2.1 A/AA and axe best-practice rules.
- Mobile menu: opens with focus on the close button, traps Tab and Shift+Tab, locks body scroll, closes on Escape, returns focus to the trigger, and closes on navigation.
- Skip link: first Tab stop, moves focus to `<main id="main">`.
- Contact form: first invalid field receives focus; errors use `aria-invalid`/`aria-describedby`; success heading receives focus; “Send another message” returns focus to the name field; the `503` alert is announced with `role="alert"`.
- No horizontal overflow across all 23 sitemap pages plus the 404 page at 320, 390, 768 or 1440 px (96 page loads). The only console error was the expected `404` document request on the 404 page.

### Lighthouse (local lab)

| Page | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Home, mobile | 98 | 100 | 100 | 100 |
| Home, desktop | 100 | 100 | 100 | 100 |
| Contact, mobile | 99 | 100 | 100 | 100 |
| Web development service, mobile | 98 | 100 | 100 | 100 |

Mobile lab metrics were roughly: FCP 1.4 s, LCP 2.0–2.4 s, TBT 20–40 ms and CLS ≤0.001. Desktop: FCP 0.4 s, LCP 0.6 s, TBT 0 ms.

These are local Lighthouse 12 lab results against the production build, not field data. Field Core Web Vitals can only be collected after deployment. A Lighthouse contrast finding during the audit was fixed by removing opacity from the scroll-reveal animation; form label sizes were raised to 12 px and the logo link's accessible name was aligned with its visible text.

### Contact API

Verified with direct requests:

- malformed JSON → `400`
- empty required fields → `422` with field errors
- honeypot filled → `200`, no delivery
- submitted faster than 2.5 s → `400`
- invalid budget value → `422`
- valid payload without Resend environment → `503`
- 4th valid request from one IP within 10 minutes → `429` with `Retry-After: 600`
- fake Resend credentials → `502` delivery-failure path
- `GET` → `405`

### SEO checks

- `npm run seo:check` passes against the final build: 23 sitemap URLs, 23 unique titles, 23 unique descriptions, one `H1` per page, parseable JSON-LD and no broken internal links.
- Canonical, robots, Open Graph, Twitter card and JSON-LD tags present and parseable.
- JSON-LD blocks parse without errors.
- 404 page: status `404`, title `Page not found — Jai Dhingra`, `noindex`, no canonical.
- `/projects` → `308 /work`; `/projects/yoje` → `308 /work/yoje`.
- `robots.txt` and `sitemap.xml` served correctly.
- Dynamic OG endpoint returns `200 image/png` at 1200×630; long titles wrap without clipping.
- Security headers present on page responses; `X-Powered-By` absent.

### Not verified here

- **Real Resend delivery** — no Resend API key or verified sending domain is configured in this workspace. The success UI was tested with a mocked `200` response; live delivery still needs a real key.
- **Live analytics** — no analytics domain/script is configured. Consent logic and conversion gating were verified in code, not against a live Plausible account.
- **Google Search Console** — requires owner account/domain access.
- **Production domain/DNS** — requires the final domain.
- **Field Core Web Vitals** — local Lighthouse lab scores are recorded above, but field data can only be collected after deployment.
- **Search rankings or traffic** — the site is technically indexable, but no ranking, traffic or conversion outcome is claimed.

---

## Known limitations and owner actions

1. **Set the production domain before launch.** See the canonical warning above.
2. **Configure Resend and test a real enquiry.** This is the only way to confirm end-to-end delivery.
3. **Verify the site in Google Search Console** and submit the sitemap.
4. **Optionally enable analytics** by setting both analytics variables, then test Accept/Decline and the `Enquiry submitted` event.
5. **Replace interface studies with real screenshots** when they are available. The algo trading, call assistant, dance and portfolio covers are intentionally labelled studies, not product screenshots.
6. **Consider a durable rate limiter** if the contact endpoint is targeted. The current limiter is in memory and per instance.
7. **Review content currency.** Confirm experience dates and resume-derived numbers in the About page before publishing.
8. **No browser/unit test suite is committed.** Content validation and the SEO audit are committed scripts (`npm run validate:content`, `npm run seo:check`). The accessibility, interaction and API checks recorded below were run with axe-core and scripted browser/API requests. Add Playwright/Vitest for ongoing regression coverage if needed.
9. **No CMS.** Content is edited in TypeScript data files. This keeps the site fast and simple, but non-technical editors would need a Git-based workflow or a future CMS integration. See [docs/CONTENT.md](./docs/CONTENT.md).

---

## Project structure

```text
app/
  api/contact/route.ts       Contact validation, spam controls, Resend delivery
  api/og/route.tsx           Dynamic 1200×630 Open Graph image
  services/[slug]/page.tsx   Generated service pages
  work/[slug]/page.tsx       Generated case studies
  insights/[slug]/page.tsx   Generated articles
  about/, contact/, privacy/, terms/
  layout.tsx                 Fonts, header/footer, site metadata, JSON-LD, consent
  sitemap.ts, robots.ts, manifest.ts
components/
  site-header.tsx            Desktop nav + mobile menu with focus trap
  site-footer.tsx
  contact-form.tsx           Client form state, validation and focus management
  project-cover.tsx          Yoje image cover and CSS/SVG interface studies
  project-card.tsx
  structured-data.tsx        JSON-LD builders
  analytics-consent.tsx      Consent banner and conversion event
  ...
lib/
  site.ts                    Identity, contact details, URL helpers
  services.ts                Service content
  projects.ts                Case-study content
  insights.ts                Article content
  contact.ts                 Shared form options and validation
  metadata.ts                Page metadata and OG image URLs
public/
  images/                    Portrait and project images
scripts/
  validate-content.ts        Content and internal-reference validation
  seo-check.mjs              Post-build SEO, indexing and link audit
docs/
  CONTENT.md                 Content publishing and validation guide
  SEO.md                     SEO architecture, Search Console and launch checklist
next.config.ts               Redirects and security headers
tailwind.config.ts           Design tokens
.env.example                 Environment variable template
```

---

## Ownership

This is a private portfolio project. The site design, code and written content are © Jai Dhingra. Third-party project names, libraries and trademarks remain the property of their respective owners.
