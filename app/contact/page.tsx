import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import { ContactForm } from "@/components/contact-form";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { StructuredData, breadcrumbStructuredData } from "@/components/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Contact — Start a Project with Jai Dhingra",
  description:
    "Tell me about the website, software or AI product you want to build. Share the context, constraints and budget range, and I will reply with a clear next step.",
  path: "/contact",
  eyebrow: "Contact"
});

const nextSteps = [
  {
    title: "You share the context",
    description:
      "Use the form or email me directly. A few sentences about the problem, the audience and the outcome you need is enough to start."
  },
  {
    title: "I reply with useful questions",
    description:
      "Usually within one to two working days. If the project is a fit, we arrange a short call to talk through scope and constraints."
  },
  {
    title: "We agree the next step",
    description:
      "That might be a proposal, a discovery conversation or simply a clearer recommendation. No pressure to proceed."
  }
];

export default function ContactPage() {
  return (
    <>
      <StructuredData
        data={[
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact Jai Dhingra",
            url: `${siteConfig.url}/contact`,
            mainEntity: {
              "@type": "Person",
              name: siteConfig.name,
              url: siteConfig.url,
              email: siteConfig.email,
              telephone: siteConfig.phone,
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "Project enquiries",
                email: siteConfig.email,
                telephone: siteConfig.phone,
                availableLanguage: "English"
              }
            }
          },
          breadcrumbStructuredData([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" }
          ])
        ]}
      />

      <section className="container-shell pb-14 pt-8 md:pb-20 md:pt-12">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />

        <div className="mt-9 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20">
          <div>
            <p className="eyebrow hero-reveal">Contact / start here</p>
            <h1 className="hero-reveal hero-reveal-delay-1 mt-6 max-w-[780px] text-[clamp(3rem,7vw,6.2rem)] font-display">
              Tell me what{" "}
              <span className="font-editorial-italic text-cobalt">you&apos;re building.</span>
            </h1>
          </div>
          <div className="hero-reveal hero-reveal-delay-2 lg:pb-2">
            <p className="max-w-[420px] text-[14px] leading-[1.8] text-muted">
              A website, a custom application, an AI workflow or something that does not fit a
              category yet. Share the problem and the context — I will reply with an honest view
              of the next step.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
              <span className="flex items-center gap-1.5">
                <MapPin size={12} strokeWidth={1.8} aria-hidden="true" />
                {siteConfig.location}
              </span>
              <span className="h-1 w-1 rounded-full bg-line" aria-hidden="true" />
              <span className="flex items-center gap-1.5">
                <Clock size={12} strokeWidth={1.8} aria-hidden="true" />
                Working across time zones
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-shell py-12 md:py-16">
          <div className="grid gap-8 lg:grid-cols-[1.26fr_0.74fr] lg:gap-12">
            <div className="reveal">
              <ContactForm />
            </div>

          <div className="reveal flex flex-col gap-5">
              <div className="rounded-[18px] bg-ink p-6 text-surface md:p-7">
                <p className="eyebrow eyebrow-light">Direct lines</p>
                <div className="mt-6 divide-y divide-white/10">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="group flex items-center justify-between gap-4 py-4 first:pt-0"
                  >
                    <span className="flex items-center gap-3">
                      <Mail size={15} strokeWidth={1.6} className="text-surface/50" aria-hidden="true" />
                      <span>
                        <span className="block text-[9px] font-semibold uppercase tracking-[0.12em] text-surface/60">
                          Email
                        </span>
                        <span className="mt-1 block text-[13px] font-medium">{siteConfig.email}</span>
                      </span>
                    </span>
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.6}
                      className="shrink-0 text-surface/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={siteConfig.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <span className="flex items-center gap-3">
                      <Phone size={15} strokeWidth={1.6} className="text-surface/50" aria-hidden="true" />
                      <span>
                        <span className="block text-[9px] font-semibold uppercase tracking-[0.12em] text-surface/60">
                          WhatsApp / phone
                        </span>
                        <span className="mt-1 block text-[13px] font-medium">{siteConfig.phone}</span>
                      </span>
                    </span>
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.6}
                      className="shrink-0 text-surface/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <span className="flex items-center gap-3">
                      <Linkedin size={15} strokeWidth={1.6} className="text-surface/50" aria-hidden="true" />
                      <span>
                        <span className="block text-[9px] font-semibold uppercase tracking-[0.12em] text-surface/60">
                          LinkedIn
                        </span>
                        <span className="mt-1 block text-[13px] font-medium">in/jaidhingra</span>
                      </span>
                    </span>
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.6}
                      className="shrink-0 text-surface/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 py-4 last:pb-0"
                  >
                    <span className="flex items-center gap-3">
                      <Github size={15} strokeWidth={1.6} className="text-surface/50" aria-hidden="true" />
                      <span>
                        <span className="block text-[9px] font-semibold uppercase tracking-[0.12em] text-surface/60">
                          GitHub
                        </span>
                        <span className="mt-1 block text-[13px] font-medium">github.com/jaidh01</span>
                      </span>
                    </span>
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.6}
                      className="shrink-0 text-surface/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </a>
                </div>
                <p className="mt-6 border-t border-white/10 pt-4 text-[10px] leading-relaxed text-surface/60">
                  {siteConfig.availability}
                </p>
              </div>

              <div className="card p-6 md:p-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-muted">
                  What happens next
                </p>
                <ol className="mt-5 space-y-5">
                  {nextSteps.map((step, index) => (
                    <li key={step.title} className="flex gap-3.5">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line text-[9px] font-bold">
                        0{index + 1}
                      </span>
                      <div>
                        <p className="text-[12.5px] font-semibold tracking-[-0.02em]">{step.title}</p>
                        <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-[18px] border border-line bg-paper-deep/60 p-5">
                <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted">
                  Before you send
                </p>
                <p className="mt-3 text-[12px] leading-[1.75] text-muted">
                  Helpful context: what the business does, who the product is for, what exists
                  today, and what a successful outcome looks like. Links to references or current
                  work are welcome.
                </p>
                <Link href="/privacy" className="text-link mt-4 text-ink !text-[12px]">
                  How your details are handled
                  <ArrowUpRight size={12} strokeWidth={1.8} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-[#F8F4ED]">
        <div className="container-shell py-16 md:py-20">
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-start md:gap-20">
            <div>
              <p className="eyebrow">Not sure it fits?</p>
              <h2 className="mt-5 max-w-[400px] text-[clamp(2.2rem,4vw,3.4rem)] font-display">
                Ask the{" "}
                <span className="font-editorial-italic">honest question.</span>
              </h2>
            </div>
            <div>
              <p className="max-w-[560px] text-[13px] leading-[1.85] text-muted">
                You do not need a finished brief or a fixed budget to start a conversation. If the
                project is not the right fit, I will say so and point you in a more useful
                direction where I can. The first reply is about clarity, not closing a deal.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/services" className="btn btn-outline">
                  Explore services
                  <ArrowUpRight size={15} strokeWidth={1.7} />
                </Link>
                <Link href="/work" className="btn btn-outline">
                  See selected work
                  <ArrowUpRight size={15} strokeWidth={1.7} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
