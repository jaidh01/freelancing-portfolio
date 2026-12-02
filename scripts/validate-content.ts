import { existsSync } from "node:fs";
import { join } from "node:path";
import { services } from "../lib/services";
import type { Service } from "../lib/services";
import { projectFilters, projects } from "../lib/projects";
import type { Project } from "../lib/projects";
import { insights } from "../lib/insights";
import type { Insight } from "../lib/insights";

const errors: string[] = [];
const warnings: string[] = [];
const publicDir = join(process.cwd(), "public");
const validFilters = new Set(projectFilters.filter((filter) => filter !== "All"));
const validCoverVariants = new Set(["yoje", "medical", "call", "dance", "portfolio"]);
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;

function fail(label: string, message: string) {
  errors.push(`${label}: ${message}`);
}

function warn(label: string, message: string) {
  warnings.push(`${label}: ${message}`);
}

function required(label: string, field: string, value: unknown) {
  if (typeof value !== "string" || value.trim().length === 0) {
    fail(label, `${field} is required`);
  }
}

function checkSlug(label: string, slug: string, seen: Set<string>) {
  if (!slugPattern.test(slug)) fail(label, `slug "${slug}" must be lowercase kebab-case`);
  if (seen.has(slug)) fail(label, `duplicate slug "${slug}"`);
  seen.add(slug);
}

function checkMeta(label: string, title: string, description: string) {
  required(label, "metaTitle", title);
  required(label, "metaDescription", description);
  if (title.length > 70) warn(label, `metaTitle is ${title.length} characters (aim for <= 65)`);
  if (title.length < 30) warn(label, `metaTitle is short (${title.length} characters)`);
  if (description.length > 165) {
    warn(label, `metaDescription is ${description.length} characters (aim for <= 160)`);
  }
  if (description.length < 110) {
    warn(label, `metaDescription is short (${description.length} characters)`);
  }
}

function checkHttpUrl(label: string, field: string, value: string | undefined) {
  if (!value) return;
  if (!/^https?:\/\/\S+$/.test(value)) fail(label, `${field} must be an absolute http(s) URL`);
}

const serviceSlugs = new Set<string>();
const projectSlugs = new Set<string>();
const insightSlugs = new Set<string>();

for (const service of services as Service[]) {
  const label = `service "${service.slug || "(missing slug)"}"`;
  checkSlug(label, service.slug, serviceSlugs);
  required(label, "title", service.title);
  required(label, "navTitle", service.navTitle);
  required(label, "eyebrow", service.eyebrow);
  required(label, "summary", service.summary);
  required(label, "intro", service.intro);
  checkMeta(label, service.metaTitle, service.metaDescription);
  if (service.included.length === 0) fail(label, "included must contain at least one item");
  if (service.idealFor.length === 0) fail(label, "idealFor must contain at least one item");
  if (service.process.length === 0) fail(label, "process must contain at least one step");
  if (service.faqs.length === 0) fail(label, "faqs must contain at least one question");
  if (service.tags.length === 0) fail(label, "tags must contain at least one tag");

  for (const related of service.relatedServices) {
    if (related === service.slug) fail(label, "relatedServices must not include itself");
    if (!services.some((item) => item.slug === related)) {
      fail(label, `relatedServices references unknown service "${related}"`);
    }
  }
  for (const related of service.relatedProjects) {
    if (!projects.some((item) => item.slug === related)) {
      fail(label, `relatedProjects references unknown project "${related}"`);
    }
  }
  for (const faq of service.faqs) {
    required(label, "faq question", faq.question);
    required(label, "faq answer", faq.answer);
  }
}

for (const project of projects as Project[]) {
  const label = `project "${project.slug || "(missing slug)"}"`;
  checkSlug(label, project.slug, projectSlugs);
  required(label, "title", project.title);
  required(label, "shortTitle", project.shortTitle);
  required(label, "category", project.category);
  required(label, "status", project.status);
  required(label, "tagline", project.tagline);
  required(label, "overview", project.overview);
  required(label, "role", project.role);
  required(label, "cover alt", project.cover.alt);
  checkMeta(label, project.metaTitle, project.metaDescription);

  if (!validCoverVariants.has(project.cover.variant)) {
    fail(label, `unknown cover variant "${project.cover.variant}"`);
  }
  if (project.cover.image) {
    if (!project.cover.image.startsWith("/")) {
      fail(label, "cover.image must be a public path starting with /");
    } else if (!existsSync(join(publicDir, project.cover.image.slice(1)))) {
      fail(label, `cover.image does not exist: ${project.cover.image}`);
    }
  }

  if (project.filters.length === 0) fail(label, "filters must contain at least one filter");
  for (const filter of project.filters) {
    if (!validFilters.has(filter)) fail(label, `unknown project filter "${filter}"`);
  }
  if (project.technologies.length === 0) fail(label, "technologies must not be empty");
  if (project.problem.length === 0) fail(label, "problem must not be empty");
  if (project.solution.length === 0) fail(label, "solution must not be empty");
  if (project.features.length === 0) fail(label, "features must not be empty");
  if (project.process.length === 0) fail(label, "process must not be empty");
  if (project.techGroups.length === 0) fail(label, "techGroups must not be empty");
  if (project.results.length === 0) fail(label, "results must not be empty");

  checkHttpUrl(label, "links.live", project.links?.live);
  checkHttpUrl(label, "links.github", project.links?.github);
}

for (const insight of insights as Insight[]) {
  const label = `insight "${insight.slug || "(missing slug)"}"`;
  checkSlug(label, insight.slug, insightSlugs);
  required(label, "title", insight.title);
  required(label, "eyebrow", insight.eyebrow);
  required(label, "excerpt", insight.excerpt);
  required(label, "date", insight.date);
  required(label, "displayDate", insight.displayDate);
  required(label, "readingTime", insight.readingTime);
  checkMeta(label, insight.metaTitle, insight.metaDescription);

  if (!isoDatePattern.test(insight.date) || Number.isNaN(Date.parse(insight.date))) {
    fail(label, "date must be a valid ISO date in YYYY-MM-DD format");
  }
  if (insight.sections.length === 0) fail(label, "sections must contain at least one section");
  for (const section of insight.sections) {
    if (!section.heading && !section.paragraphs?.length && !section.list?.length) {
      fail(label, "each section needs a heading, paragraphs or a list");
    }
  }
  if (insight.topics.length === 0) fail(label, "topics must not be empty");

  for (const related of insight.relatedServices) {
    if (!services.some((item) => item.slug === related)) {
      fail(label, `relatedServices references unknown service "${related}"`);
    }
  }
  for (const related of insight.relatedProjects) {
    if (!projects.some((item) => item.slug === related)) {
      fail(label, `relatedProjects references unknown project "${related}"`);
    }
  }
}

const allMetaTitles = new Map<string, string>();
const allMetaDescriptions = new Map<string, string>();
for (const [kind, items] of [
  ["service", services],
  ["project", projects],
  ["insight", insights]
] as const) {
  for (const item of items) {
    const label = `${kind} "${item.slug}"`;
    if (allMetaTitles.has(item.metaTitle)) {
      fail(label, `duplicate metaTitle also used by ${allMetaTitles.get(item.metaTitle)}`);
    } else {
      allMetaTitles.set(item.metaTitle, label);
    }
    if (allMetaDescriptions.has(item.metaDescription)) {
      fail(label, `duplicate metaDescription also used by ${allMetaDescriptions.get(item.metaDescription)}`);
    } else {
      allMetaDescriptions.set(item.metaDescription, label);
    }
  }
}

const sitemapRoutes = 8 + services.length + projects.length + insights.length;

console.log("Content validation");
console.log(`  services: ${services.length}`);
console.log(`  projects: ${projects.length}`);
console.log(`  insights: ${insights.length}`);
console.log(`  sitemap routes (including static pages): ${sitemapRoutes}`);

if (warnings.length) {
  console.log(`\nWarnings (${warnings.length})`);
  for (const warning of warnings) console.log(`  - ${warning}`);
}

if (errors.length) {
  console.error(`\nErrors (${errors.length})`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log("\nAll content checks passed.");
