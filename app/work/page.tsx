import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import {
  filterSlug,
  getProjectByFilterSlug,
  projectFilters,
  projects
} from "@/lib/projects";
import { ProjectCard } from "@/components/project-card";
import { CTASection } from "@/components/cta-section";
import { StructuredData, breadcrumbStructuredData } from "@/components/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Selected Work & Case Studies — Jai Dhingra",
  description:
    "Selected development work across AI, computer vision, retrieval systems, voice interfaces and the web — documented through detailed case studies.",
  path: "/work",
  eyebrow: "Selected work"
});

type WorkPageProps = {
  searchParams: Promise<{ category?: string }>;
};

export default async function WorkPage({ searchParams }: WorkPageProps) {
  const { category } = await searchParams;
  const activeFilter = category ? getProjectByFilterSlug(category) ?? "All" : "All";
  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.filters.includes(activeFilter));

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Selected work by Jai Dhingra",
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `/work/${project.slug}`,
      name: project.title
    }))
  };

  return (
    <>
      <StructuredData
        data={[
          itemList,
          breadcrumbStructuredData([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" }
          ])
        ]}
      />

      <section className="container-shell pb-12 pt-12 md:pb-16 md:pt-20">
        <div className="grid gap-10 lg:grid-cols-[1.22fr_0.78fr] lg:items-end lg:gap-24">
          <div>
            <p className="eyebrow hero-reveal">Selected work / evidence over adjectives</p>
            <h1 className="hero-reveal hero-reveal-delay-1 mt-6 max-w-[900px] text-[clamp(3rem,7.3vw,6.6rem)] font-display">
              Work that shows
              <br />
              <span className="font-editorial-italic text-cobalt">the thinking.</span>
            </h1>
          </div>
          <div className="hero-reveal hero-reveal-delay-2 lg:pb-2">
            <p className="max-w-[430px] text-[14px] leading-[1.8] text-muted">
              Projects across computer vision, retrieval-augmented generation, voice interfaces
              and web development. Each case study covers the problem, the implementation and the
              limits of the evidence.
            </p>
            <p className="mt-5 border-t border-line pt-4 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
              {projects.length} documented projects / more in progress
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-shell py-8 md:py-10">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <nav aria-label="Filter projects" className="flex flex-wrap gap-1">
              {projectFilters.map((filter) => {
                const active = filter === activeFilter;
                const count =
                  filter === "All"
                    ? projects.length
                    : projects.filter((project) => project.filters.includes(filter)).length;

                return (
                  <Link
                    key={filter}
                    href={filter === "All" ? "/work" : `/work?category=${filterSlug(filter)}`}
                    aria-current={active ? "page" : undefined}
                    className={
                      active ? "filter-link filter-link-active" : "filter-link"
                    }
                    scroll={false}
                  >
                    {filter}
                    <span>{count}</span>
                  </Link>
                );
              })}
            </nav>
            <p className="text-[10px] font-medium uppercase tracking-[0.1em] text-muted">
              {activeFilter === "All" ? "All projects" : activeFilter} / {filteredProjects.length}
            </p>
          </div>
        </div>
      </section>

      <section className="container-shell pb-20 pt-8 md:pb-28 md:pt-10">
        <h2 className="sr-only">Selected projects</h2>
        {filteredProjects.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                priority={index < 2}
              />
            ))}
            <article className="relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[18px] bg-cobalt p-7 text-white md:min-h-full md:p-9">
              <div
                className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full border border-white/20"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-10 -right-10 h-44 w-44 rounded-full bg-[#D5653D]"
                aria-hidden="true"
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className="eyebrow eyebrow-light">Next</span>
                <span className="text-[9px] uppercase tracking-[0.14em] text-white/80">
                  Your project?
                </span>
              </div>
              <div className="relative z-10 max-w-[360px]">
                <h3 className="text-[clamp(2rem,3.4vw,3rem)] font-display">
                  Have a problem{" "}
                  <span className="font-editorial-italic">worth solving?</span>
                </h3>
                <p className="mt-4 text-[12px] leading-relaxed text-white/85">
                  Bring the context and the constraint. We can work out the shape of the build
                  together.
                </p>
                <Link href="/contact" className="btn btn-light mt-6">
                  Start a conversation
                  <ArrowUpRight size={15} strokeWidth={1.8} />
                </Link>
              </div>
            </article>
          </div>
        ) : (
          <div className="rounded-[18px] border border-line bg-surface px-6 py-20 text-center">
            <p className="eyebrow justify-center">No published projects here yet</p>
            <h2 className="mt-5 text-[32px] font-display">
              More work is{" "}
              <span className="font-editorial-italic">on the way.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-[440px] text-[13px] leading-relaxed text-muted">
              This category does not have a documented case study yet. I would rather publish
              complete work than fill the page with claims.
            </p>
            <Link href="/work" className="btn btn-primary mt-6">
              View all projects
              <ArrowUpRight size={15} strokeWidth={1.8} />
            </Link>
          </div>
        )}

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-line pt-5 text-[10px] text-muted sm:flex-row sm:items-center">
          <p>Some project visuals are interface studies where a clean application screenshot is not available.</p>
          <p className="uppercase tracking-[0.1em]">Project evidence is labelled honestly.</p>
        </div>
      </section>

      <CTASection
        eyebrow="Selected work / next"
        heading="See the shape"
        accent="of your project?"
        description="If the work feels relevant, bring the problem you are working on. I will tell you how I would approach it and whether I am the right fit."
        primaryLabel="Start a project"
        secondaryLabel="Email me"
      />
    </>
  );
}
