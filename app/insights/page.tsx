import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { insights } from "@/lib/insights";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CTASection } from "@/components/cta-section";
import { StructuredData, breadcrumbStructuredData } from "@/components/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Insights on Web Development, AI & Digital Products — Jai Dhingra",
  description:
    "Practical notes on building websites, custom software and AI products — from scoping and technical decisions to search, content and long-term maintenance.",
  path: "/insights",
  eyebrow: "Insights"
});

export default function InsightsPage() {
  const [featured, ...rest] = insights;

  return (
    <>
      <StructuredData
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "Insights by Jai Dhingra",
            description:
              "Practical notes on web development, AI and building digital products that work.",
            url: "/insights",
            author: {
              "@type": "Person",
              name: "Jai Dhingra",
              url: "/about"
            },
            blogPost: insights.map((insight) => ({
              "@type": "BlogPosting",
              headline: insight.title,
              url: `/insights/${insight.slug}`,
              datePublished: insight.date,
              description: insight.metaDescription
            }))
          },
          breadcrumbStructuredData([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" }
          ])
        ]}
      />

      <section className="container-shell pb-14 pt-8 md:pb-20 md:pt-12">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Insights" }]} />

        <div className="mt-9 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-24">
          <div>
            <p className="eyebrow hero-reveal">Insights / notes from the work</p>
            <h1 className="hero-reveal hero-reveal-delay-1 mt-6 max-w-[850px] text-[clamp(3rem,7vw,6.4rem)] font-display">
              Notes on making{" "}
              <span className="font-editorial-italic text-cobalt">digital products work.</span>
            </h1>
          </div>
          <div className="hero-reveal hero-reveal-delay-2 lg:pb-2">
            <p className="max-w-[410px] text-[14px] leading-[1.8] text-muted">
              Practical thinking about websites, custom software, AI systems and the decisions
              that determine whether a digital product is useful after launch.
            </p>
            <p className="mt-5 border-t border-line pt-4 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
              Written from experience — not trend summaries.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-shell py-12 md:py-16">
          <article className="group relative overflow-hidden rounded-[20px] border border-line bg-surface">
            <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
              <div className="p-6 md:p-10 lg:p-12">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="pill pill-dark">{featured.eyebrow}</span>
                  <span className="text-[9px] font-semibold uppercase tracking-[0.1em] text-muted">
                    Featured note
                  </span>
                </div>
                <h2 className="mt-6 max-w-[700px] text-[clamp(2.2rem,4.4vw,4.2rem)] font-display">
                  {featured.title}
                </h2>
                <p className="mt-5 max-w-[600px] text-[13.5px] leading-[1.8] text-muted">
                  {featured.excerpt}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-[9px] font-semibold uppercase tracking-[0.1em] text-muted">
                  <time dateTime={featured.date}>{featured.displayDate}</time>
                  <span className="h-1 w-1 rounded-full bg-line" aria-hidden="true" />
                  <span>{featured.readingTime}</span>
                </div>
                <span className="mt-7 inline-flex items-center gap-2 text-[12px] font-bold">
                  Read the article
                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.7}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
              <div className="relative min-h-[220px] overflow-hidden border-t border-line bg-cobalt p-7 text-surface lg:border-l lg:border-t-0">
                <div
                  className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full border border-white/25"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-12 -right-8 h-40 w-40 rounded-full bg-clay"
                  aria-hidden="true"
                />
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between text-[8px] font-bold uppercase tracking-[0.16em] text-white/80">
                    <span>Field note / 01</span>
                    <span>2026</span>
                  </div>
                  <div>
                    <p className="font-editorial-italic text-[clamp(2.6rem,6vw,5rem)] leading-[0.9] text-white/90">
                      Build for
                      <br />
                      the day after
                      <br />
                      launch.
                    </p>
                    <div className="mt-5 h-px w-full bg-white/20" />
                    <p className="mt-3 max-w-[250px] text-[9px] uppercase leading-relaxed tracking-[0.12em] text-white/80">
                      Strategy · Structure · Search · Maintenance
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <Link
              href={`/insights/${featured.slug}`}
              className="link-card-overlay"
              aria-label={`Read ${featured.title}`}
            />
          </article>

          <div className="mt-10 flex flex-col justify-between gap-4 border-b border-line pb-4 sm:flex-row sm:items-end">
            <h2 className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-display">
              More{" "}
              <span className="font-editorial-italic">notes.</span>
            </h2>
            <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-muted">
              {rest.length + 1} articles / updated occasionally
            </p>
          </div>

          <div className="divide-y divide-line">
            {rest.map((insight, index) => (
              <article key={insight.slug} className="group relative">
                <div className="grid gap-4 py-7 md:grid-cols-[60px_0.85fr_1.15fr_36px] md:items-start md:gap-8 md:py-8">
                  <span className="hidden font-editorial-italic text-[30px] leading-none text-clay-deep md:block">
                    0{index + 2}
                  </span>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.13em] text-muted">
                      {insight.eyebrow}
                    </p>
                    <h3 className="mt-3 text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold leading-[1.1] tracking-[-0.04em] transition-colors group-hover:text-cobalt">
                      {insight.title}
                    </h3>
                  </div>
                  <div>
                    <p className="max-w-[520px] text-[12px] leading-[1.8] text-muted">
                      {insight.excerpt}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[9px] font-semibold uppercase tracking-[0.09em] text-muted">
                      <time dateTime={insight.date}>{insight.displayDate}</time>
                      <span className="h-1 w-1 rounded-full bg-line" aria-hidden="true" />
                      <span>{insight.readingTime}</span>
                    </div>
                  </div>
                  <span className="hidden h-9 w-9 place-items-center justify-self-end rounded-full border border-line transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-surface md:grid">
                    <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                </div>
                <Link
                  href={`/insights/${insight.slug}`}
                  className="link-card-overlay"
                  aria-label={`Read ${insight.title}`}
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-[#F8F4ED]">
        <div className="container-shell py-16 md:py-20">
          <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-start md:gap-20">
            <div>
              <p className="eyebrow">A note on the writing</p>
              <h2 className="mt-5 max-w-[420px] text-[clamp(2rem,3.6vw,3rem)] font-display">
                No listicles.{" "}
                <span className="font-editorial-italic">Just the useful parts.</span>
              </h2>
            </div>
            <p className="max-w-[580px] text-[13px] leading-[1.85] text-muted">
              These articles come from building things: scoping decisions, technical trade-offs,
              the parts of a project that only become clear after launch. If a topic is useful to
              a client conversation, it is worth writing down properly.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Insights / next"
        heading="A question this"
        accent="didn't answer?"
        description="If something here relates to a project you are working on, send it over. I am happy to talk through the specifics."
        primaryLabel="Start a conversation"
        secondaryLabel="Email me"
      />
    </>
  );
}
