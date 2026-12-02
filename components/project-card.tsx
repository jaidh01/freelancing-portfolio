import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { clsx } from "@/lib/clsx";
import type { Project } from "@/lib/projects";
import { ProjectCover } from "@/components/project-cover";

type ProjectCardProps = {
  project: Project;
  variant?: "default" | "wide" | "related";
  priority?: boolean;
  className?: string;
};

export function ProjectCard({
  project,
  variant = "default",
  priority = false,
  className
}: ProjectCardProps) {
  if (variant === "related") {
    return (
      <article className={clsx("project-card group relative", className)}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] border border-line">
          <ProjectCover
            project={project}
            priority={priority}
            sizes="(min-width: 768px) 40vw, 100vw"
          />
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted">
              {project.category}
            </p>
            <h3 className="mt-2 text-[20px] font-semibold leading-[1.12] tracking-[-0.035em]">
              {project.shortTitle}
            </h3>
          </div>
          <ArrowUpRight
            size={16}
            strokeWidth={1.5}
            className="project-arrow mt-1 shrink-0 text-muted"
            aria-hidden="true"
          />
        </div>
        <Link
          href={`/work/${project.slug}`}
          className="link-card-overlay"
          aria-label={`View ${project.shortTitle} case study`}
        />
      </article>
    );
  }

  const isWide = variant === "wide";

  return (
    <article
      className={clsx(
        "project-card card card-hover group relative flex h-full overflow-hidden",
        isWide ? "flex-col lg:grid lg:grid-cols-[1.13fr_0.87fr]" : "flex-col",
        className
      )}
    >
      <div
        className={clsx(
          "relative overflow-hidden border-line",
          isWide
            ? "aspect-[16/11] border-b lg:aspect-auto lg:min-h-[500px] lg:border-b-0 lg:border-r"
            : "aspect-[4/3] border-b"
        )}
      >
        <ProjectCover
          project={project}
          priority={priority}
          sizes={isWide ? "(min-width: 1024px) 56vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
        />
      </div>

      <div
        className={clsx(
          "flex flex-1 flex-col",
          isWide ? "p-6 sm:p-8 lg:p-10" : "p-5 sm:p-6"
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted">
              {project.category}
            </span>
            <span className="h-1 w-1 shrink-0 rounded-full bg-line" aria-hidden="true" />
            <span className="truncate text-[8.5px] font-semibold uppercase tracking-[0.1em] text-muted">
              {project.status}
            </span>
          </div>
          <span className="shrink-0 text-[9px] font-medium uppercase tracking-[0.1em] text-muted">
            {project.period}
          </span>
        </div>

        <h3
          className={clsx(
            "mt-4 font-semibold leading-[1.03] tracking-[-0.05em]",
            isWide
              ? "text-[clamp(2rem,4vw,3.7rem)]"
              : "text-[clamp(1.55rem,2.4vw,2.15rem)]"
          )}
        >
          <span className="block">{project.shortTitle}</span>
          {isWide && (
            <span className="mt-2 block font-editorial-italic text-[0.38em] font-normal tracking-[-0.02em] text-muted">
              {project.title.includes("—") ? project.title.split("—")[1]?.trim() : project.category}
            </span>
          )}
        </h3>

        <p
          className={clsx(
            "mt-4 text-muted",
            isWide ? "max-w-[480px] text-[14px] leading-relaxed" : "text-[12.5px] leading-relaxed"
          )}
        >
          {project.tagline}
        </p>

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap gap-x-2 gap-y-1 border-t border-line pt-4">
            {project.technologies.slice(0, 4).map((tech, index) => (
              <span key={tech} className="text-[9.5px] font-medium text-muted">
                {tech}
                {index < Math.min(project.technologies.length, 4) - 1 && (
                  <span className="ml-2 text-line">/</span>
                )}
              </span>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <span className="text-[11px] font-bold tracking-[-0.01em]">
              View case study
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-line transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-surface">
              <ArrowUpRight
                size={15}
                strokeWidth={1.7}
                className="project-arrow"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </div>

      <Link
        href={`/work/${project.slug}`}
        className="link-card-overlay"
        aria-label={`View ${project.shortTitle} case study`}
      />
    </article>
  );
}
