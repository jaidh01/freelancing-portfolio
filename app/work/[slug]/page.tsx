import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Github } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { getProject, projects } from "@/lib/projects";
import { ProjectCover } from "@/components/project-cover";
import { ProjectCard } from "@/components/project-card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CTASection } from "@/components/cta-section";
import {
  StructuredData,
  breadcrumbStructuredData,
  projectStructuredData
} from "@/components/structured-data";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return createPageMetadata({
      title: "Project not found — Jai Dhingra",
      description: "The requested project could not be found.",
      path: "/work"
    });
  }

  return createPageMetadata({
    title: project.metaTitle,
    description: project.metaDescription,
    path: `/work/${project.slug}`,
    eyebrow: project.category
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const [titleMain, titleSub] = project.title.split(" — ");
  const relatedProjects = projects
    .filter((candidate) => candidate.slug !== project.slug)
    .slice(0, 2);

  return (
    <>
      <StructuredData
        data={[
          projectStructuredData({
            title: project.title,
            description: project.metaDescription,
            path: `/work/${project.slug}`,
            technologies: project.technologies,
            image: project.cover.image
          }),
          breadcrumbStructuredData([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: project.shortTitle, path: `/work/${project.slug}` }
          ])
        ]}
      />

      <article>
        <section className="container-shell pb-14 pt-8 md:pb-20 md:pt-12">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Work", href: "/work" },
              { label: project.shortTitle }
            ]}
          />

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-20">
            <div>
              <div className="hero-reveal flex flex-wrap items-center gap-2">
                <span className="pill pill-dark">{project.category}</span>
                <span className="pill pill-dark">
                  <span className="dot text-clay-deep" />
                  {project.status}
                </span>
              </div>
              <h1 className="hero-reveal hero-reveal-delay-1 mt-7 max-w-[890px] text-[clamp(3rem,7.2vw,6.5rem)] font-display">
                {titleMain}{" "}
                {titleSub && (
                  <span className="mt-1 block font-editorial-italic text-cobalt">
                    {titleSub}
                  </span>
                )}
              </h1>
            </div>
            <div className="hero-reveal hero-reveal-delay-2 lg:pb-2">
              <p className="max-w-[460px] text-[15px] leading-[1.8] text-muted">
                {project.overview}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {project.links?.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline !min-h-[44px]"
                  >
                    <Github size={15} strokeWidth={1.6} />
                    View source
                  </a>
                )}
                {project.links?.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline !min-h-[44px]"
                  >
                    Live project
                    <ArrowUpRight size={15} strokeWidth={1.7} />
                  </a>
                )}
                {!project.links?.live && (
                  <Link href="/contact" className="btn btn-primary !min-h-[44px]">
                    Discuss a similar project
                    <ArrowUpRight size={15} strokeWidth={1.7} />
                  </Link>
                )}
              </div>
            </div>
          </div>

          <figure className="hero-reveal hero-reveal-delay-3 mt-10 md:mt-14">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] border border-line sm:aspect-[16/9] lg:aspect-[16/8]">
              <ProjectCover
                project={project}
                priority
                sizes="(min-width: 1280px) 1168px, 100vw"
              />
            </div>
            <figcaption className="mt-4 flex flex-col justify-between gap-2 border-b border-line pb-5 text-[9px] font-medium uppercase tracking-[0.1em] text-muted sm:flex-row">
              <span>{project.cover.alt}</span>
              <span>
                {project.period} / {project.status}
              </span>
            </figcaption>
          </figure>

          <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Focus", project.category],
              ["Role", project.role],
              ["Stage", project.status],
              [project.coreLabel ?? "Core stack", project.technologies.slice(0, 3).join(" · ")]
            ].map(([label, value]) => (
              <div key={label} className="bg-surface p-5">
                <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-muted">
                  {label}
                </p>
                <p className="mt-2 text-[12px] font-medium leading-relaxed">{value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-y border-line bg-[#F8F4ED]">
          <div className="container-shell py-20 md:py-28">
            <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
              <div className="reveal">
                <p className="eyebrow">01 / Context</p>
                <h2 className="mt-5 text-[clamp(2.5rem,4.5vw,4rem)] font-display">
                  The{" "}
                  <span className="font-editorial-italic text-clay-deep">problem.</span>
                </h2>
              </div>
              <div className="reveal max-w-[700px]">
                {project.problem.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className={
                      index === 0
                        ? "text-[clamp(1.25rem,2.1vw,1.55rem)] font-medium leading-[1.55] tracking-[-0.025em]"
                        : "mt-5 text-[14px] leading-[1.85] text-muted"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="container-shell py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
            <div className="reveal">
              <p className="eyebrow">02 / Approach</p>
              <h2 className="mt-5 text-[clamp(2.5rem,4.5vw,4rem)] font-display">
                The{" "}
                <span className="font-editorial-italic text-cobalt">solution.</span>
              </h2>
            </div>
            <div className="reveal max-w-[700px]">
              {project.solution.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? "text-[clamp(1.25rem,2.1vw,1.55rem)] font-medium leading-[1.55] tracking-[-0.025em]"
                      : "mt-5 text-[14px] leading-[1.85] text-muted"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-paper-deep/50">
          <div className="container-shell py-20 md:py-24">
            <div className="reveal flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">03 / Implementation</p>
                <h2 className="mt-5 text-[clamp(2.4rem,4.3vw,3.8rem)] font-display">
                  Key features{" "}
                  <span className="font-editorial-italic">that exist.</span>
                </h2>
              </div>
              <p className="max-w-[330px] text-[11px] leading-relaxed text-muted sm:text-right">
                Only functions implemented in the project are listed here.
              </p>
            </div>

            <div className="reveal mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
              {project.features.map((feature, index) => (
                <div key={feature.title} className="bg-surface p-6 md:p-7">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold tracking-[0.1em] text-clay-deep">
                      0{index + 1}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-line" />
                  </div>
                  <h3 className="mt-5 text-[18px] font-semibold tracking-[-0.035em]">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 max-w-[430px] text-[12px] leading-[1.75] text-muted">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container-shell py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
            <div className="reveal">
              <p className="eyebrow">04 / Development</p>
              <h2 className="mt-5 text-[clamp(2.4rem,4.3vw,3.8rem)] font-display">
                The technical{" "}
                <span className="font-editorial-italic">approach.</span>
              </h2>
              <p className="mt-5 max-w-[320px] text-[12px] leading-relaxed text-muted">
                A brief account of how the build moved from concept to working system.
              </p>
            </div>
            <div className="reveal border-t border-line">
              {project.process.map((step, index) => (
                <div
                  key={step.title}
                  className="grid grid-cols-[48px_1fr] gap-4 border-b border-line py-6 sm:grid-cols-[66px_0.58fr_1fr] sm:gap-6"
                >
                  <span className="process-number">0{index + 1}</span>
                  <h3 className="text-[18px] font-semibold tracking-[-0.03em] sm:pt-1">
                    {step.title}
                  </h3>
                  <p className="col-start-2 text-[12px] leading-[1.75] text-muted sm:col-start-3 sm:pt-1">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container-shell pb-20 md:pb-28">
          <div className="grid gap-12 border-t border-line pt-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
            <div className="reveal">
              <p className="eyebrow">{project.techSection?.eyebrow ?? "05 / Tools"}</p>
              <h2 className="mt-5 text-[clamp(2.2rem,4vw,3.4rem)] font-display">
                {project.techSection?.heading ?? "Technologies"}{" "}
                <span className="font-editorial-italic">
                  {project.techSection?.accent ?? "used."}
                </span>
              </h2>
              {project.techSection?.description && (
                <p className="mt-5 max-w-[320px] text-[12px] leading-relaxed text-muted">
                  {project.techSection.description}
                </p>
              )}
            </div>
            <div className="reveal grid gap-8 sm:grid-cols-3">
              {project.techGroups.map((group) => (
                <div key={group.label}>
                  <p className="text-[9px] font-bold uppercase tracking-[0.13em] text-muted">
                    {group.label}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-line pt-4">
                    {group.items.map((item) => (
                      <li key={item} className="text-[13px] font-medium">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container-shell pb-20 md:pb-28">
          <div className="relative overflow-hidden rounded-[20px] bg-ink px-6 py-10 text-surface md:px-10 md:py-14">
            <div
              className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full border border-white/10"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute right-6 top-6 h-20 w-20 rounded-full bg-cobalt"
              aria-hidden="true"
            />
            <div className="relative z-10 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div>
                <p className="eyebrow eyebrow-light">06 / Outcome</p>
                <h2 className="mt-5 text-[clamp(2.4rem,4.3vw,3.8rem)] font-display">
                  The{" "}
                  <span className="font-editorial-italic text-[#A7B4FF]">result.</span>
                </h2>
                <p className="mt-5 max-w-[330px] text-[12px] leading-relaxed text-surface/65">
                  Verified functionality is listed below. No invented performance statistics,
                  client results or testimonials.
                </p>
              </div>
              <div>
                <ul className="space-y-3.5">
                  {project.results.map((result) => (
                    <li key={result} className="flex items-start gap-3 text-[13px] leading-relaxed">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-white/20 text-[#A7B4FF]">
                        <Check size={11} strokeWidth={2.2} aria-hidden="true" />
                      </span>
                      <span>{result}</span>
                    </li>
                  ))}
                </ul>
                {project.resultsNote && (
                  <p className="mt-7 max-w-[570px] border-t border-white/10 pt-4 text-[10px] leading-relaxed text-surface/65">
                    {project.resultsNote}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="container-shell py-16 md:py-20">
            <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
              <div className="reveal">
                <p className="eyebrow">07 / Links</p>
                <h2 className="mt-5 text-[clamp(2rem,3.6vw,2.9rem)] font-display">
                  Project{" "}
                  <span className="font-editorial-italic">links.</span>
                </h2>
              </div>
              <div className="reveal">
                {project.links?.github || project.links?.live ? (
                  <div className="divide-y divide-line border-y border-line">
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between gap-4 py-5 text-[14px] font-medium transition-colors hover:text-cobalt"
                      >
                        <span>Live project</span>
                        <ArrowUpRight
                          size={16}
                          strokeWidth={1.6}
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    )}
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between gap-4 py-5 text-[14px] font-medium transition-colors hover:text-cobalt"
                      >
                        <span>{project.links.githubLabel ?? "GitHub repository"}</span>
                        <Github size={16} strokeWidth={1.6} />
                      </a>
                    )}
                  </div>
                ) : (
                  <div className="border-y border-line py-5">
                    <p className="text-[13px] leading-relaxed text-muted">
                      No public live demo or repository is available for this project.
                    </p>
                  </div>
                )}
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn btn-primary">
                    Discuss a similar project
                    <ArrowUpRight size={15} strokeWidth={1.8} />
                  </Link>
                  <Link href="/work" className="btn btn-outline">
                    <ArrowLeft size={14} strokeWidth={1.7} />
                    All work
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-[#F8F4ED]">
          <div className="container-shell py-16 md:py-20">
            <div className="reveal flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">Related work</p>
                <h2 className="mt-4 text-[clamp(2rem,3.5vw,2.9rem)] font-display">
                  Keep{" "}
                  <span className="font-editorial-italic">looking.</span>
                </h2>
              </div>
              <Link href="/work" className="text-link text-ink">
                All projects
                <ArrowUpRight size={14} strokeWidth={1.7} />
              </Link>
            </div>
            <div className="reveal mt-8 grid gap-8 sm:grid-cols-2">
              {relatedProjects.map((related) => (
                <ProjectCard key={related.slug} project={related} variant="related" />
              ))}
            </div>
          </div>
        </section>
      </article>

      <CTASection
        eyebrow="Project / next step"
        heading="A similar problem"
        accent="on your desk?"
        description="If this project relates to something you are working on, tell me where the friction is. A useful answer starts with the context."
        primaryLabel="Start a conversation"
        secondaryLabel="Email me"
      />
    </>
  );
}
