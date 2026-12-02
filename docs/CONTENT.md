# Content System

This site uses a deliberately simple, typed content system. There is no database or hosted CMS. Services, projects and insights are stored in TypeScript arrays, validated by a script, and published through a Git deploy.

That keeps the site fast and avoids a CMS runtime, but it means content edits are made in the repository by someone comfortable with TypeScript. If a non-technical editor needs to publish regularly, a headless CMS (Sanity, Payload, Contentful or similar) can be added later without changing the public routes.

---

## Publishing workflow

1. Create a branch.
2. Edit the relevant file in `lib/`.
3. Run the validator:

   ```bash
   npm run validate:content
   ```

4. Run a production build:

   ```bash
   npm run build
   ```

5. Preview locally:

   ```bash
   npm run start
   ```

6. Check the new page at desktop and mobile widths, including the title, description, H1, images and internal links.
7. Commit and deploy.

The XML sitemap is generated from the same data files, so a new service, project or insight appears in `/sitemap.xml` automatically. No separate sitemap edit is required.

---

## Add an insight

Edit `lib/insights.ts` and append an object to the `insights` array:

```ts
{
  slug: "a-new-article",
  title: "A clear, specific article title",
  eyebrow: "Web development",
  metaTitle: "A Clear, Specific Article Title — Jai Dhingra",
  metaDescription:
    "A 120–160 character summary that explains the useful promise of the article without overstating it.",
  excerpt:
    "One or two sentences used on the insights index and in related-content cards.",
  date: "2026-12-10",
  displayDate: "10 December 2026",
  readingTime: "5 min read",
  topics: ["Web development", "Technical SEO"],
  relatedServices: ["website-design-development"],
  relatedProjects: ["portfolio-studio-site"],
  sections: [
    {
      heading: "Start with the problem",
      paragraphs: [
        "A paragraph of body copy.",
        "A second paragraph of body copy."
      ]
    },
    {
      heading: "A useful checklist",
      list: [
        "First point.",
        "Second point."
      ]
    }
  ]
}
```

Rules:

- `slug` must be lowercase kebab-case and unique.
- `date` must be `YYYY-MM-DD`; `displayDate` is the human-readable version.
- `metaTitle` should be unique and roughly 30–65 characters.
- `metaDescription` should be unique and roughly 120–160 characters.
- Every `relatedServices` and `relatedProjects` slug must exist.
- The article is linked from `/insights` automatically, and from related-content blocks where referenced.
- Keep claims grounded in experience, testing or clearly labelled opinion. Do not invent client results, statistics or testimonials.

---

## Add a case study

Edit `lib/projects.ts` and append an object to the `projects` array. The full shape is defined at the top of the file. A minimal example:

```ts
{
  slug: "a-new-project",
  title: "A New Project",
  shortTitle: "New Project",
  category: "AI / ML",
  filters: ["AI / ML", "Applications"],
  featured: false,
  status: "Prototype",
  period: "2026",
  tagline: "One sentence describing the useful idea.",
  metaTitle: "A New Project Case Study — Jai Dhingra",
  metaDescription:
    "A 120–160 character case-study summary covering the problem, approach and honest state of the work.",
  overview:
    "A short overview used on the case-study page and in structured data.",
  cover: {
    variant: "algo",
    alt: "Interface study for the A New Project case study"
  },
  technologies: ["TypeScript", "Python"],
  role: "What you actually did on the project",
  problem: ["The problem, without invented context."],
  solution: ["What was built and how it works."],
  features: [
    {
      title: "Feature name",
      description: "What the feature does."
    }
  ],
  process: [
    {
      title: "Step name",
      description: "What happened in this step."
    }
  ],
  techGroups: [
    {
      label: "Application",
      items: ["TypeScript", "Python"]
    }
  ],
  results: [
    "A verified outcome or implemented capability."
  ],
  resultsNote:
    "Clarify limits: prototype, interface study, dummy data, no clinical use, and so on.",
  links: {
    github: "https://github.com/jaidh01/example",
    githubLabel: "View the source"
  }
}
```

Cover variants:

| Variant | Use |
| --- | --- |
| `yoje` | The real yoga sample image |
| `algo` | Dark algo-trading interface study |
| `call` | Clay voice-interface study |
| `dance` | Cobalt motion study |
| `portfolio` | Warm website interface study |

For a real screenshot, add the file under `public/images/projects/` and extend `components/project-cover.tsx` with a new image-backed variant. Do not present an interface study as a product screenshot.

Filter values must come from `projectFilters` in the same file. A project can belong to multiple filters.

`coreLabel` and `techSection` are optional. Use them when the default “Core stack” / “Technologies used” presentation would misrepresent a project's scope or stage — for example, a pre-launch build that should be described by markets and testing status rather than a public technology stack.

---

## Add a service page

Edit `lib/services.ts` and append a `Service` object. Required areas include:

- `slug`, `title`, `navTitle`, `eyebrow`
- `metaTitle`, `metaDescription`
- `summary`, `intro`
- `icon` (one of the supported icon keys)
- `primary` (only for core development offers)
- `tags`, `included`, `idealFor`, `process`, `faqs`
- `relatedProjects`, `relatedServices`

A new page is created at `/services/<slug>`, including metadata, Service and FAQ structured data, a sitemap entry, related project links and related service links.

Keep the service copy specific to what is actually offered. The `faqs` are rendered on the page and included in FAQ structured data; do not add questions just to chase rich results.

---

## Update site identity and contact details

Edit `lib/site.ts` for:

- Name, title and description
- Canonical URL behavior
- Email, phone, WhatsApp
- LinkedIn and GitHub
- Location and availability
- Main navigation
- Social links used in the footer and mobile menu

The contact form's project-type and budget lists live in `lib/contact.ts` and are shared with server validation. If you add an option, add it there only; do not duplicate the list in the form component.

---

## Meta titles and descriptions

Every indexable page needs a unique title and description. Use `createPageMetadata` from `lib/metadata.ts` for static pages. For data-driven pages, set `metaTitle` and `metaDescription` on the item.

Guidelines:

- **Title:** specific to the page and the service/problem; roughly 30–65 characters. The site name may be appended with an em dash.
- **Description:** 120–160 characters; explain the outcome and audience; avoid keyword stuffing and unverifiable claims.
- **One H1:** the page template handles this; do not add a second H1 in body copy.
- **Canonical:** generated automatically from `NEXT_PUBLIC_SITE_URL`. Do not hard-code a domain in page files.
- **Open Graph image:** generated automatically from the title and eyebrow via `/api/og`.

The content validator checks duplicates, required fields, slug format, meta length warnings and internal references. It does not judge copy quality.

---

## Internal linking

Keep the content graph connected:

- Services link to relevant projects and other services through `relatedProjects` and `relatedServices`.
- Projects appear on `/work` and can be featured on the homepage and about page.
- Insights link to services and projects through their related arrays.
- The footer links to all primary pages and legal pages.
- Every new insight appears on `/insights`; every new project appears on `/work`.

When adding a new case study or article, add at least one contextual link from a related service, project or article where it genuinely helps the reader.

---

## Images and alt text

- Store content images under `public/images/`.
- Use descriptive alt text for informative images.
- Use `alt=""` for decorative images that add no information.
- The project cover composition is exposed as a single `role="img"` with an aria-label; its internal mock-interface text is decorative.
- Next.js Image optimisation is enabled for AVIF and WebP. Prefer a source image at least as large as its largest rendered size.
- The current portrait and Yoje source images are small; replace them with higher-resolution originals when available.

---

## Honesty rules

The portfolio's credibility depends on distinguishing what exists from what is aspirational:

- Do not invent clients, logos, testimonials, statistics, awards or results.
- Label prototypes as prototypes.
- Label interface studies as interface studies.
- State when data is dummy/synthetic and when a model has not been clinically validated.
- Do not claim traffic, rankings, revenue or conversion improvements without evidence.
- Confirm experience dates and resume-derived numbers before publishing.

---

## Validation reference

```bash
npm run validate:content
```

The validator checks:

- Unique kebab-case slugs
- Required copy fields
- Meta title/description presence and approximate length
- Duplicate meta titles/descriptions across services, projects and insights
- Related service/project references
- Project filters and cover variants
- Cover image paths
- Insight dates and section content
- Absolute HTTP(S) project links
- Expected sitemap route count

Run it before every content deploy. It is not a substitute for reading the page.
