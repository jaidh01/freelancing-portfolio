import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, Clock } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { getInsight, insights } from "@/lib/insights";
import { getProject } from "@/lib/projects";
import { getService } from "@/lib/services";
import { siteConfig } from "@/lib/site";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CTASection } from "@/components/cta-section";
import {
  StructuredData,
  articleStructuredData,
  breadcrumbStructuredData
} from "@/components/structured-data";

type InsightPageProps = {
  params: Promise<{ slug: string }>;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function generateStaticParams() {
  return insights.map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({ params }: InsightPageProps): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsight(slug);

  if (!insight) {
    return createPageMetadata({
      title: "Article not found — Jai Dhingra",
      description: "The requested article could not be found.",
      path: "/insights",
      noIndex: true
    });
  }

  return createPageMetadata({
    title: insight.metaTitle,
    description: insight.metaDescription,
    path: `/insights/${insight.slug}`,
    eyebrow: insight.eyebrow,
    type: "article",
    publishedTime: insight.date,
    modifiedTime: insight.date
  });
}

export default async function InsightPage({ params }: InsightPageProps) {
  const { slug } = await params;
  const insight = getInsight(slug);

  if (!insight) notFound();

  const index = insights.findIndex((item) => item.slug === insight.slug);
  const previous = index > 0 ? insights[index - 1] : null;
  const next = index < insights.length - 1 ? insights[index + 1] : null;

  const relatedServices = insight.relatedServices
    .map((serviceSlug) => getService(serviceSlug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));

  const relatedProject = insight.relatedProjects
    .map((projectSlug) => getProject(projectSlug))
    .find((project): project is NonNullable<typeof project> => Boolean(project));

  const headings = insight.sections
    .map((section) => section.heading)
    .filter((heading): heading is string => Boolean(heading));

  let paragraphCount = 0;

  return (
    <>
      <StructuredData
        data={[
          articleStructuredData({
            title: insight.title,
            description: insight.metaDescription,
            path: `/insights/${insight.slug}`,
            datePublished: insight.date,
            topics: insight.topics
          }),
          breadcrumbStructuredData([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
            { name: insight.title, path: `/insights/${insight.slug}` }
          ])
        ]}
      />

      <article>
        <section className="container-shell pb-12 pt-8 md:pb-16 md:pt-12">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Insights", href: "/insights" },
              { label: insight.eyebrow }
            ]}
          />

          <div className="mt-9 max-w-[940px]">
            <p className="eyebrow hero-reveal">{insight.eyebrow}</p>
            <h1 className="hero-reveal hero-reveal-delay-1 mt-6 text-[clamp(2.7rem,6vw,5.2rem)] font-display">
              {insight.title}
            </h1>
            <p className="hero-reveal hero-reveal-delay-2 mt-7 max-w-[720px] text-[clamp(1.05rem,1.8vw,1.3rem)] leading-[1.65] text-muted">
              {insight.excerpt}
            </p>
            <div className="hero-reveal hero-reveal-delay-3 mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
              <span className="flex items-center gap-2">
                <Calendar size={13} strokeWidth={1.7} aria-hidden="true" />
                <time dateTime={insight.date}>{insight.displayDate}</time>
              </span>
              <span className="flex items-center gap-2">
                <Clock size={13} strokeWidth={1.7} aria-hidden="true" />
                {insight.readingTime}
              </span>
              <span>By {siteConfig.name}</span>
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-[#F8F4ED]">
          <div className="container-shell py-12 md:py-20">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-20 xl:gap-24">
              <div className="min-w-0 max-w-[720px]">
                {headings.length > 1 && (
                  <nav
                    aria-label="In this article"
                    className="mb-10 rounded-xl border border-line bg-surface p-5"
                  >
                    <p className="text-[9px] font-bold uppercase tracking-[0.13em] text-muted">
                      In this note
                    </p>
                    <ol className="mt-3 grid gap-2 sm:grid-cols-2">
                      {headings.map((heading, headingIndex) => (
                        <li key={heading}>
                          <a
                            href={`#${slugify(heading)}`}
                            className="group flex items-baseline gap-2 text-[11.5px] leading-snug text-ink/75 transition-colors hover:text-cobalt"
                          >
                            <span className="text-[8px] font-bold tracking-[0.08em] text-muted">
                              0{headingIndex + 1}
                            </span>
                            {heading}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}

                <div className="insight-body">
                  {insight.sections.map((section, sectionIndex) => {
                    return (
                      <section key={sectionIndex} aria-labelledby={section.heading ? slugify(section.heading) : undefined}>
                        {section.heading && (
                          <h2 id={slugify(section.heading)}>{section.heading}</h2>
                        )}
                        {section.paragraphs?.map((paragraph) => {
                          paragraphCount += 1;
                          const isLead = paragraphCount === 1;

                          return (
                            <p
                              key={paragraph.slice(0, 40)}
                              className={
                                isLead
                                  ? "!mt-0 text-[clamp(1.2rem,2vw,1.45rem)] !leading-[1.6] !text-ink tracking-[-0.02em]"
                                  : undefined
                              }
                            >
                              {paragraph}
                            </p>
                          );
                        })}
                        {section.list && (
                          <ul>
                            {section.list.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        )}
                      </section>
                    );
                  })}
                </div>

                <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-line pt-6">
                  <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted">
                    Topics
                  </span>
                  {insight.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full border border-line bg-surface px-2.5 py-1 text-[9px] font-medium text-muted"
                    >
                      {topic}
                    </span>
                  ))}
                </div>

                <div className="mt-10 flex items-start gap-4 rounded-xl border border-line bg-surface p-5">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-line bg-paper-deep">
                    <Image
                      src="/images/jai-dhingra.jpg"
                      alt=""
                      fill
                      sizes="48px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold">Written by {siteConfig.name}</p>
                    <p className="mt-1.5 max-w-[480px] text-[11px] leading-relaxed text-muted">
                      Developer and AI engineer based in Jaipur, building websites, software and
                      practical AI products.{" "}
                      <Link
                        href="/about"
                        className="font-semibold text-ink underline decoration-line underline-offset-2 hover:text-cobalt"
                      >
                        More about me
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:pt-1">
                <div className="lg:sticky lg:top-28">
                  <div className="rounded-xl border border-line bg-surface p-5">
                    <p className="text-[9px] font-bold uppercase tracking-[0.13em] text-muted">
                      Published
                    </p>
                    <p className="mt-2 text-[12.5px] font-medium">{insight.displayDate}</p>
                    <p className="mt-1 text-[10px] text-muted">By {siteConfig.name}</p>

                    <div className="mt-5 border-t border-line pt-4">
                      <p className="text-[9px] font-bold uppercase tracking-[0.13em] text-muted">
                        Related services
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {relatedServices.map((service) => (
                          <li key={service.slug}>
                            <Link
                              href={`/services/${service.slug}`}
                              className="group flex items-start justify-between gap-3 text-[11.5px] font-medium leading-snug transition-colors hover:text-cobalt"
                            >
                              {service.navTitle}
                              <ArrowUpRight
                                size={12}
                                strokeWidth={1.7}
                                className="mt-0.5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {relatedProject && (
                      <div className="mt-5 border-t border-line pt-4">
                        <p className="text-[9px] font-bold uppercase tracking-[0.13em] text-muted">
                          Related work
                        </p>
                        <Link
                          href={`/work/${relatedProject.slug}`}
                          className="group mt-3 block"
                        >
                          <p className="text-[12px] font-semibold leading-snug transition-colors group-hover:text-cobalt">
                            {relatedProject.shortTitle}
                          </p>
                          <p className="mt-1 text-[9px] uppercase tracking-[0.08em] text-muted">
                            {relatedProject.category}
                          </p>
                        </Link>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 rounded-xl border border-line bg-cobalt p-5 text-white">
                    <p className="text-[9px] font-bold uppercase tracking-[0.13em] text-white/80">
                      Have a project?
                    </p>
                    <p className="mt-2 text-[15px] font-semibold leading-snug tracking-[-0.02em]">
                      Turn the question into a working build.
                    </p>
                    <Link href="/contact" className="btn btn-light mt-4 !min-h-[38px] !px-3 !text-[10px]">
                      Start a conversation
                      <ArrowUpRight size={12} strokeWidth={1.8} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-line">
          <div className="container-shell py-10 md:py-14">
            <div className="grid gap-4 sm:grid-cols-2">
              {previous ? (
                <Link
                  href={`/insights/${previous.slug}`}
                  className="group rounded-xl border border-line bg-surface p-5 transition-colors hover:border-ink"
                >
                  <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.12em] text-muted">
                    <ArrowLeft size={12} strokeWidth={1.8} aria-hidden="true" />
                    Previous note
                  </p>
                  <p className="mt-3 text-[16px] font-semibold leading-snug tracking-[-0.025em] transition-colors group-hover:text-cobalt">
                    {previous.title}
                  </p>
                </Link>
              ) : (
                <Link
                  href="/insights"
                  className="group rounded-xl border border-line bg-surface p-5 transition-colors hover:border-ink"
                >
                  <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.12em] text-muted">
                    <ArrowLeft size={12} strokeWidth={1.8} aria-hidden="true" />
                    All insights
                  </p>
                  <p className="mt-3 text-[16px] font-semibold leading-snug tracking-[-0.025em]">
                    Back to the notes
                  </p>
                </Link>
              )}

              {next ? (
                <Link
                  href={`/insights/${next.slug}`}
                  className="group rounded-xl border border-line bg-surface p-5 text-right transition-colors hover:border-ink"
                >
                  <p className="flex items-center justify-end gap-2 text-[9px] font-bold uppercase tracking-[0.12em] text-muted">
                    Next note
                    <ArrowRight size={12} strokeWidth={1.8} aria-hidden="true" />
                  </p>
                  <p className="mt-3 text-[16px] font-semibold leading-snug tracking-[-0.025em] transition-colors group-hover:text-cobalt">
                    {next.title}
                  </p>
                </Link>
              ) : (
                <Link
                  href="/services"
                  className="group rounded-xl border border-line bg-surface p-5 text-right transition-colors hover:border-ink"
                >
                  <p className="flex items-center justify-end gap-2 text-[9px] font-bold uppercase tracking-[0.12em] text-muted">
                    Explore
                    <ArrowRight size={12} strokeWidth={1.8} aria-hidden="true" />
                  </p>
                  <p className="mt-3 text-[16px] font-semibold leading-snug tracking-[-0.025em]">
                    Development services
                  </p>
                </Link>
              )}
            </div>
          </div>
        </section>
      </article>

      <CTASection
        eyebrow="Insights / next step"
        heading="Let's talk about"
        accent="your build."
        description="If this note raised a question about your own project, send the context. A useful conversation is usually the fastest way to clarify the next step."
        primaryLabel="Start a project"
        secondaryLabel="Email me"
      />
    </>
  );
}
