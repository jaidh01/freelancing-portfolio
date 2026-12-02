import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { primaryServices, additionalServices } from "@/lib/services";
import { ServiceIcon } from "@/components/service-icon";
import { CTASection } from "@/components/cta-section";
import { StructuredData, breadcrumbStructuredData } from "@/components/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Development Services — Websites, Software & AI — Jai Dhingra",
  description:
    "Website design and development, custom software, AI and machine learning, web applications, API integrations, deployment and digital support.",
  path: "/services",
  eyebrow: "Services"
});

export default function ServicesPage() {
  return (
    <>
      <StructuredData
        data={breadcrumbStructuredData([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" }
        ])}
      />

      <section className="container-shell pb-16 pt-12 md:pb-24 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20">
          <div>
            <p className="eyebrow hero-reveal">Services / development first</p>
            <h1 className="hero-reveal hero-reveal-delay-1 mt-6 max-w-[830px] text-[clamp(3rem,7vw,6.3rem)] font-display">
              The right build,
              <br />
              <span className="font-editorial-italic text-cobalt">for the real problem.</span>
            </h1>
          </div>
          <div className="hero-reveal hero-reveal-delay-2 lg:pb-3">
            <p className="max-w-[420px] text-[15px] leading-[1.8] text-muted">
              From a focused business website to a custom product or AI-powered workflow, the
              approach stays the same: understand the problem, define a useful scope and build
              something that can be maintained.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Websites", "Custom software", "AI / ML", "Automation", "Support"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-[#F8F4ED]">
        <div className="container-shell py-20 md:py-28">
          <div className="reveal flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Core development services</p>
              <h2 className="mt-5 text-[clamp(2.4rem,4.5vw,4rem)] font-display">
                Build what the business{" "}
                <span className="font-editorial-italic">actually needs.</span>
              </h2>
            </div>
            <p className="max-w-[320px] text-[12px] leading-relaxed text-muted md:pb-1 md:text-right">
              Each service has a dedicated page with scope, process, questions and relevant work.
            </p>
          </div>

          <div className="reveal mt-10 divide-y divide-line border-y border-line">
            {primaryServices.map((service, index) => (
              <article key={service.slug} className="group relative">
                <Link
                  href={`/services/${service.slug}`}
                  className="grid gap-5 py-7 transition-colors sm:py-8 md:grid-cols-[60px_40px_0.8fr_1fr_36px] md:items-center md:gap-6"
                >
                  <span className="hidden font-editorial-italic text-[28px] leading-none text-clay-deep md:block">
                    0{index + 1}
                  </span>
                  <span className="service-icon hidden md:inline-flex">
                    <ServiceIcon icon={service.icon} />
                  </span>
                  <div>
                    <h3 className="text-[clamp(1.55rem,2.5vw,2.1rem)] font-semibold leading-[1.05] tracking-[-0.045em] transition-colors group-hover:text-cobalt">
                      {service.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-1.5 md:hidden">
                      {service.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line px-2 py-1 text-[8px] uppercase tracking-[0.05em] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="max-w-[380px] text-[12.5px] leading-relaxed text-muted">
                    {service.summary}
                  </p>
                  <span className="grid h-9 w-9 place-items-center justify-self-start rounded-full border border-line transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-surface md:justify-self-end">
                    <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.87fr_1.13fr] lg:gap-24">
          <div className="reveal">
            <p className="eyebrow">Additional digital support</p>
            <h2 className="mt-6 max-w-[470px] text-[clamp(2.5rem,4.5vw,4rem)] font-display">
              A stronger presence,{" "}
              <span className="font-editorial-italic">where it helps.</span>
            </h2>
            <p className="mt-6 max-w-[390px] text-[13px] leading-[1.8] text-muted">
              SEO, digital marketing and social support can complement a development project or
              be discussed separately. They are practical additions — not the centre of the work.
            </p>
            <div className="mt-7 border-t border-line pt-5">
              <p className="flex items-center gap-2 text-[10px] font-semibold text-ink">
                <Check size={13} className="text-cobalt" aria-hidden="true" />
                Development remains the primary focus.
              </p>
            </div>
            <Link href={`/services/${additionalServices[0].slug}`} className="text-link mt-7 text-ink">
              Explore digital support
              <ArrowUpRight size={14} strokeWidth={1.7} />
            </Link>
          </div>

          <div className="reveal grid gap-3 sm:grid-cols-2">
            {[
              {
                number: "01",
                title: "SEO & search visibility",
                copy: "Technical SEO, on-page improvements, site structure and a practical view of search visibility.",
                items: ["Technical SEO", "On-page", "Local"]
              },
              {
                number: "02",
                title: "Digital marketing",
                copy: "A clear plan for campaigns, landing pages and lead generation that fits the wider website.",
                items: ["Strategy", "Campaigns", "Leads"]
              },
              {
                number: "03",
                title: "Instagram & social",
                copy: "Content planning, creative direction and a manageable social rhythm for the right channels.",
                items: ["Planning", "Creative", "Management"]
              },
              {
                number: "04",
                title: "Content & creative",
                copy: "Support for the content structure and visual decisions that make a digital presence coherent.",
                items: ["Content", "Creative", "Campaigns"]
              }
            ].map((item) => (
              <div key={item.title} className="card p-5">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold tracking-[0.12em] text-muted">
                    {item.number}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-clay" />
                </div>
                <h3 className="mt-7 text-[17px] font-semibold leading-tight tracking-[-0.03em]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[11px] leading-relaxed text-muted">{item.copy}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.items.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line px-2 py-1 text-[7.5px] font-medium uppercase tracking-[0.05em] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Services / next step"
        heading="Not sure what"
        accent="you need yet?"
        description="That is a normal starting point. Share the problem, the current setup and what you want to achieve. We can work out the right scope from there."
        primaryLabel="Discuss your project"
        secondaryLabel="Email me directly"
      />
    </>
  );
}
