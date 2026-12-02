# SEO and Organic Discovery

The site is built so that every important page can be crawled, indexed and understood without client-side rendering. This document maps the SEO requirements to the implementation, explains how to audit the build, and lists the owner actions required before launch.

**Rankings and traffic are not guaranteed by the build.** Ongoing keyword research, content publishing, authority building and iteration are separate, continuing work.

---

## Requirement map

| Requirement | Implementation |
| --- | --- |
| Dedicated, indexable service pages | Seven pages under `/services/[slug]`, generated from `lib/services.ts`; each has its own copy, metadata, FAQs and structured data |
| Unique titles and descriptions | Static pages use `createPageMetadata`; data-driven pages set `metaTitle` and `metaDescription`. `npm run seo:check` fails on duplicates |
| Descriptive URLs | Static paths such as `/services/custom-software-development` and `/work/ai-medical-assistant`; no query-string page identities |
| Heading hierarchy | One `H1` per page; section `H2`s and card/article `H3`s; templates enforce the page title |
| Internal linking | `relatedServices` / `relatedProjects` on services and insights, project cards, service cards, breadcrumbs, header and footer |
| XML sitemap | `app/sitemap.ts` generates `/sitemap.xml` from the same content sources (23 URLs at last check) |
| robots.txt | `app/robots.ts` allows public pages, disallows `/api/`, declares the sitemap and host |
| Google Search Console | HTML-tag verification supported through `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`; DNS verification can be used instead |
| Canonical URLs | Emitted on every indexable page from `NEXT_PUBLIC_SITE_URL`; the 404 page has no canonical |
| Redirects | `/projects` → `/work` and `/projects/:slug*` → `/work/:slug*` as permanent `308` redirects in `next.config.ts` |
| Structured data | `Person`, `ProfessionalService`, `WebSite`, `Service`, `FAQPage`, `CreativeWork`, `Article` and `BreadcrumbList` JSON-LD |
| Image optimisation | `next/image` serves AVIF/WebP with responsive sizes; project covers carry accessible labels; informative images have alt text |
| Mobile and accessibility | Responsive layouts, focus management, skip link, reduced-motion support; axe and Lighthouse checks are documented below |
| SEO-friendly rendering | Pages are static or server-rendered; primary copy, links and metadata are present in the initial HTML |
| Simple content system | Typed data files in `lib/` plus a validator; see [CONTENT.md](./CONTENT.md) |
| Analytics and conversions | Optional, consent-gated Plausible-compatible analytics; enquiry event fires only after a successful API response |
| Audit and indexing checks | `npm run seo:check`, the pre-launch checklist below, and Google Search Console URL inspection |

---

## Rendering and crawlability

- Service pages, case studies, insight articles and legal pages are statically generated at build time.
- `/work` is server-rendered because it reads a `category` query parameter; its default state is still fully rendered HTML.
- The contact page is static; only the form's interactive state is client-side.
- No important content depends on a client-side fetch or a loading spinner.
- `robots.txt` does not block CSS, JavaScript or public pages.
- There is no staging `noindex` on public routes. The 404 page is intentionally `noindex`.

`npm run seo:check` verifies that all sitemap URLs return `200`, contain exactly one `H1`, declare a canonical URL, include a meta description, expose Open Graph/Twitter tags and contain parseable JSON-LD.

---

## Canonical domain

The fallback origin in `lib/site.ts` is:

```text
https://jaidhingra.netlify.app
```

That host currently serves an older, unrelated site. It is a placeholder, not the production domain.

Before launch:

1. Set `NEXT_PUBLIC_SITE_URL` to the final origin, for example `https://jaidhingra.com` (HTTPS, no trailing slash).
2. Rebuild and redeploy. `NEXT_PUBLIC_*` values are inlined at build time.
3. Confirm every canonical, sitemap entry, Open Graph URL, `robots.txt` sitemap line and JSON-LD URL uses the new origin.
4. Choose either `www` or the apex domain and permanently redirect the other at the host/DNS level.
5. Submit the final sitemap in Google Search Console and Bing Webmaster Tools.

Run the audit against the deployed site with the expected origin explicit:

```bash
SITE_URL=https://jaidhingra.com EXPECTED_ORIGIN=https://jaidhingra.com npm run seo:check
```

On PowerShell:

```powershell
$env:SITE_URL="https://jaidhingra.com"; $env:EXPECTED_ORIGIN="https://jaidhingra.com"; npm run seo:check
```

---

## Auditing locally

```bash
npm run validate:content   # content fields, slugs, references, meta duplicates
npm run typecheck
npm run build
npm run start              # in one terminal
npm run seo:check          # in another
```

`seo:check` verifies:

- `/sitemap.xml` exists and includes the required static pages
- Every sitemap URL returns `200`
- Canonicals are absolute, unique and match the page path
- Titles and descriptions exist and are not duplicated
- Every page has exactly one `H1`
- Every page has a language attribute
- Open Graph and Twitter card metadata exists
- JSON-LD blocks parse
- Images have `alt` attributes
- Internal links resolve without `404`s
- `/robots.txt` allows crawling and points at the sitemap
- Missing pages return `404`, are `noindex` and have no canonical

Warnings do not fail the build. They flag titles/descriptions outside the recommended length or internal links that redirect. Fix warnings where practical.

The contact API is not part of the SEO check. Its tests are documented in the main README.

---

## Google Search Console

### Verify the property

1. Add a **Domain property** for the final domain (recommended; covers `www`, apex and protocols) and verify via DNS, or add a **URL-prefix property** and use the HTML tag method.
2. For the HTML tag method, set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` to the token from the tag, rebuild and deploy.
3. Confirm the rendered homepage contains:

   ```html
   <meta name="google-site-verification" content="…" />
   ```

4. Complete verification in Search Console.

### Submit and inspect

1. Submit `https://<domain>/sitemap.xml`.
2. Use **URL Inspection** on the homepage, `/services`, `/work` and each service page. Request indexing where a page is not yet known.
3. Check **Pages** for excluded URLs. A new site can take days or weeks to be discovered; this is normal.
4. Confirm the canonical Google selects matches the declared canonical. If it does not, check for duplicate content, conflicting redirects or a domain mismatch.
5. Review **Core Web Vitals** after field data accumulates. Lab scores are not field data.
6. Add Bing Webmaster Tools and import the sitemap as a secondary check.

### What to monitor

- Indexed vs submitted page count
- Crawl errors and soft 404s
- Queries and impressions for service-intent terms
- Pages with impressions but low click-through rate (rewrite titles/descriptions)
- Structured-data enhancement reports (FAQ, Article, Breadcrumb)
- Manual actions and security issues

---

## Structured data

Implemented types:

| Type | Where |
| --- | --- |
| `Person` | Site-wide graph on every page |
| `ProfessionalService` | Site-wide graph, with contact details and service area |
| `WebSite` | Site-wide graph |
| `Service` | Individual service pages |
| `FAQPage` | Service pages, using the FAQs visibly rendered on the page |
| `CreativeWork` | Individual case studies |
| `Article` | Individual insight articles |
| `BreadcrumbList` | Detail pages and legal pages |

Rules followed:

- Structured data describes content that is visible on the page.
- No review, rating, price or result markup is invented.
- FAQ markup is generated only from the visible FAQ list.
- Project dates and statuses are descriptive, not fabricated client outcomes.
- `sameAs` links use the real LinkedIn and GitHub profiles in `lib/site.ts`.

Validate a service page, a case study and an article with the [Schema Markup Validator](https://validator.schema.org/) and Google's [Rich Results Test](https://search.google.com/test/rich-results) after deployment.

---

## Internal linking

The content graph is intentionally connected:

- Every service page links to related projects and other services.
- Every case study links back to relevant services and adjacent projects.
- Every insight links to related services and projects.
- `/services`, `/work` and `/insights` index the full content set.
- Header, footer and breadcrumbs provide site-wide paths.
- The sitemap is generated from the same arrays, so no page is orphaned by accident.

When adding content, add at least one contextual internal link from an existing relevant page. `seo:check` only proves links resolve; it does not judge whether the anchor text is useful.

---

## Images, performance and mobile

- `next/image` is used for content images, with AVIF/WebP output and responsive `sizes`.
- The portrait and Yoje sample are currently small source files; replace them with higher-resolution originals when available so retina displays stay sharp.
- Project-cover compositions are labelled interface studies where real screenshots do not exist. They are not presented as product screenshots.
- Animations are CSS-based and respect `prefers-reduced-motion`.
- The mobile menu traps focus, closes on Escape and restores focus to the trigger.
- Form errors are associated with fields and focus moves to the first invalid field.
- Local Lighthouse results and axe results are recorded in the main README. Re-run them after significant design or content changes.

Run Lighthouse against the production build, not the dev server:

```bash
npx lighthouse http://localhost:3000 --output=html --view
```

Use mobile emulation for the primary score and desktop as a secondary check. Treat lab scores as diagnostics, not a guarantee of field performance.

---

## Content and keyword workflow

The build provides the technical foundation. Organic growth still requires a content process:

1. Choose a service or problem with real search intent.
2. Check what the current page already covers before creating another.
3. Write specific, experience-grounded copy. Do not invent clients, results or statistics.
4. Add the page through the relevant `lib/` data file.
5. Link it from at least one existing service, project or insight.
6. Run `npm run validate:content`, `npm run build` and `npm run seo:check`.
7. Request indexing in Search Console after deployment.
8. Review queries and impressions monthly; improve pages that already receive impressions before adding more pages.

Avoid publishing thin location pages, keyword-stuffed variants or FAQs written only to chase rich results. They dilute the site and are not supported by the current content model.

---

## Pre-launch SEO checklist

- [ ] `NEXT_PUBLIC_SITE_URL` set to the final HTTPS origin
- [ ] `www`/apex redirect decided and configured
- [ ] `npm run validate:content` passes
- [ ] `npm run typecheck` passes
- [ ] `npm run build` passes
- [ ] `npm run seo:check` passes against the production build
- [ ] All canonical URLs use the final domain
- [ ] `/sitemap.xml` and `/robots.txt` return `200`
- [ ] Sitemap submitted to Google Search Console and Bing
- [ ] Homepage, services, work, about, contact and insights inspected in GSC
- [ ] 404 returns `404` with `noindex` and no canonical
- [ ] `/projects` redirects permanently to `/work`
- [ ] Structured data validates on a service, project and insight page
- [ ] Open Graph previews checked in LinkedIn Post Inspector or equivalent
- [ ] axe/Lighthouse checks repeated on the final build
- [ ] Contact form delivers a real enquiry through Resend
- [ ] Analytics consent defaults to no script; declining leaves no request
- [ ] Enquiry conversion fires only after a successful submission
- [ ] No placeholder copy, fake clients, invented metrics or unlabelled prototypes remain
- [ ] Content dates and experience claims reviewed for currency

---

## Limitations

- **No ranking guarantee.** Technical SEO makes the site eligible; it does not create authority or demand.
- **No CMS interface.** Content is edited in TypeScript and deployed through Git. See [CONTENT.md](./CONTENT.md).
- **Analytics is optional.** Without both analytics environment variables, no analytics script loads and no conversion events are sent.
- **In-memory rate limiting** on the contact API is per server instance. See the main README for the production recommendation.
- **No blog cadence.** Three insights ship with the site. Ongoing publishing is an owner activity.
- **GSC and DNS require owner access.** The build can emit the verification tag, but the property and domain must be verified by the owner.
