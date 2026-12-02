import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { getService, services } from "@/lib/services";
import { getProject } from "@/lib/projects";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ServiceIcon } from "@/components/service-icon";
import { ProjectCard } from "@/components/project-card";
import { CTASection } from "@/components/cta-section";
import {
  StructuredData,
  breadcrumbStructuredData,
  serviceStructuredData
} from "@/components/structured-data";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return createPageMetadata({
      title: "Service not found — Jai Dhingra",
      description: "The requested service page could not be found.",
      path: "/services"
    });
  }

  return createPageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    eyebrow: service.navTitle
  });
}

function ServiceTitle({ title }: { title: string }) {
  const [first, ...rest] = title.split("&");
  if (rest.length === 0) return <>{title}</>;
  return (
    <>
      {first}&amp;
      <span className="font-editorial-italic text-cobalt"> {rest.join("&").trim()}</span>
    </>
  );
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) notFound();

  const projectList = service.relatedProjects
    .map((projectSlug) => getProject(projectSlug))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));

  const relatedServiceList = service.relatedServices
    .map((serviceSlug) => getService(serviceSlug))
    .filter((related): related is NonNullable<typeof related> => Boolean(related));

  return (
    <>
      <StructuredData
        data={[
          ...serviceStructuredData({
            name: service.title,
            description: service.metaDescription,
            path: `/services/${service.slug}`,
            faqs: service.faqs
          }),
          breadcrumbStructuredData([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.navTitle, path: `/services/${service.slug}` }
          ])
        ]}
      />

      <section className="container-shell pb-16 pt-8 md:pb-24 md:pt-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: service.navTitle }
          ]}
        />

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <div className="flex items-center gap-3">
              <span className="service-icon">
                <ServiceIcon icon={service.icon} />
              </span>
              <span className="eyebrow">{service.eyebrow}</span>
            </div>
            <h1 className="hero-reveal mt-7 max-w-[800px] text-[clamp(2.9rem,6.3vw,5.7rem)] font-display">
              <ServiceTitle title={service.title} />
            </h1>
            <p className="hero-reveal hero-reveal-delay-1 mt-7 max-w-[650px] text-[16px] leading-[1.8] text-muted md:text-[17px]">
              {service.intro}
            </p>
            <div className="hero-reveal hero-reveal-delay-2 mt-8 flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.07em] text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-reveal hero-reveal-delay-2 self-end rounded-[18px] border border-line bg-surface p-6 md:p-7">
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted">
              A good fit if you need
            </p>
            <ul className="mt-5 space-y-3.5">
              {service.idealFor.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[12px] leading-relaxed">
                  <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-cobalt/10 text-cobalt">
                    <Check size={10} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn btn-primary mt-7 w-full !min-h-[46px]">
              Discuss your project
              <ArrowUpRight size={15} strokeWidth={1.8} />
            </Link>
            <p className="mt-3 text-center text-[9px] text-muted">
              No pressure. Start with a useful conversation.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-[#F8F4ED]">
        <div className="container-shell py-20 md:py-24">
          <div className="reveal flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Scope</p>
              <h2 className="mt-5 text-[clamp(2.3rem,4.4vw,3.8rem)] font-display">
                What this{" "}
                <span className="font-editorial-italic">covers.</span>
              </h2>
            </div>
            <p className="max-w-[330px] text-[12px] leading-relaxed text-muted md:text-right">
              Final scope depends on the problem and context. This is the shape of the work, not a
              fixed checklist.
            </p>
          </div>

          <div className="reveal mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {service.included.map((item, index) => (
              <div key={item.title} className="bg-surface p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold tracking-[0.1em] text-cobalt">
                    0{index + 1}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-line" />
                </div>
                <h3 className="mt-5 text-[18px] font-semibold leading-tight tracking-[-0.035em]">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-[420px] text-[12px] leading-[1.75] text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-20 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div className="reveal">
            <p className="eyebrow">How it works</p>
            <h2 className="mt-5 text-[clamp(2.3rem,4.3vw,3.7rem)] font-display">
              A process that keeps{" "}
              <span className="font-editorial-italic">the work honest.</span>
            </h2>
            <p className="mt-5 max-w-[330px] text-[12px] leading-relaxed text-muted">
              Fewer mysterious handoffs. Clear decisions, visible progress and a product you can
              understand after launch.
            </p>
          </div>
          <div className="reveal border-t border-line">
            {service.process.map((step, index) => (
              <div
                key={step.title}
                className="grid grid-cols-[48px_1fr] gap-4 border-b border-line py-6 sm:grid-cols-[65px_0.58fr_1fr] sm:gap-6"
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

      {projectList.length > 0 && (
        <section className="border-t border-line">
          <div className="container-shell py-20 md:py-24">
            <div className="reveal flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">Relevant work</p>
                <h2 className="mt-5 text-[clamp(2.2rem,4vw,3.2rem)] font-display">
                  See the approach{" "}
                  <span className="font-editorial-italic">in practice.</span>
                </h2>
              </div>
              <Link href="/work" className="text-link text-ink">
                All work
                <ArrowUpRight size={14} strokeWidth={1.7} />
              </Link>
            </div>
            <div className="reveal mt-8 grid gap-8 sm:grid-cols-2">
              {projectList.map((project) => (
                <ProjectCard key={project.slug} project={project} variant="related" />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-line bg-paper-deep/50">
        <div className="container-shell py-20 md:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
            <div className="reveal">
              <p className="eyebrow">Questions</p>
              <h2 className="mt-5 text-[clamp(2.3rem,4.3vw,3.6rem)] font-display">
                Before we{" "}
                <span className="font-editorial-italic">begin.</span>
              </h2>
            </div>
            <div className="reveal border-t border-line">
              {service.faqs.map((faq) => (
                <details key={faq.question} className="faq-item border-b border-line py-5">
                  <summary className="flex items-center justify-between gap-6">
                    <span className="text-[15px] font-semibold tracking-[-0.02em]">
                      {faq.question}
                    </span>
                  </summary>
                  <div className="faq-answer max-w-[620px] pb-1 pt-3">
                    <p className="text-[12.5px] leading-[1.8] text-muted">{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell py-16">
        <div className="reveal flex flex-col gap-5 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Related services</p>
            <h2 className="mt-4 text-[28px] font-display">
              Sometimes the answer{" "}
              <span className="font-editorial-italic">sits next door.</span>
            </h2>
          </div>
          <Link href="/services" className="text-link text-ink">
            All services
            <ArrowRight size={14} strokeWidth={1.7} />
          </Link>
        </div>
        <div className="mt-2 grid gap-px sm:grid-cols-3">
          {relatedServiceList.map((related) => (
            <Link
              key={related.slug}
              href={`/services/${related.slug}`}
              className="group flex items-start justify-between gap-4 border-b border-line py-5 transition-colors hover:text-cobalt sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0"
            >
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-muted">
                  Service
                </p>
                <p className="mt-2 text-[15px] font-semibold tracking-[-0.025em]">
                  {related.navTitle}
                </p>
              </div>
              <ArrowUpRight
                size={15}
                strokeWidth={1.6}
                className="mt-1 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>

      <CTASection
        eyebrow={service.eyebrow}
        heading="Let's make the"
        accent="next step clear."
        description="A useful first conversation should leave you with a better understanding of the options, not a generic sales pitch."
        primaryLabel="Discuss your project"
        secondaryLabel="Email me directly"
      />
    </>
  );
}
