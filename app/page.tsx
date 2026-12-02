import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import {
  aboutPreview,
  additionalSupport,
  approachSteps,
  coreServices,
  homeHero,
  introduction
} from "@/lib/home-content";
import { homeSelectedProjects } from "@/lib/projects";
import { siteConfig } from "@/lib/site";
import { HeroComposition } from "@/components/hero-composition";
import { ProjectCard } from "@/components/project-card";
import { ServiceIcon } from "@/components/service-icon";
import { CTASection } from "@/components/cta-section";

export const metadata: Metadata = createPageMetadata({
  title: "Jai Dhingra — Websites, Software & AI Solutions",
  description:
    "Independent developer building modern websites, custom software, web applications and AI-powered solutions. Based in India, working with clients remotely.",
  path: "/",
  eyebrow: "Websites, software & AI solutions"
});

export default function HomePage() {
  const [leadProject, ...restProjects] = homeSelectedProjects;

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="container-shell pb-12 pt-12 md:pb-16 md:pt-20 lg:pb-24 lg:pt-[88px]">
          <div className="grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 xl:gap-16">
            <div className="relative z-10">
              <p className="hero-reveal eyebrow">{homeHero.eyebrow}</p>

              <h1 className="hero-reveal hero-reveal-delay-1 mt-7 text-[clamp(2.9rem,5.6vw,5.2rem)] font-display">
                Websites.{" "}
                <span className="mt-1 block">Software.</span>{" "}
                <span className="mt-1 block font-editorial-italic text-cobalt">AI Solutions.</span>
              </h1>

              <div className="hero-reveal hero-reveal-delay-2 mt-8 max-w-[620px]">
                <p className="text-[15px] leading-[1.72] text-[#484640] md:text-[16px]">
                  {homeHero.paragraphs[0]}
                </p>
                <p className="mt-3 text-[13.5px] leading-[1.75] text-muted">
                  {homeHero.paragraphs[1]}
                </p>
              </div>

              <div className="hero-reveal hero-reveal-delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="btn btn-primary">
                  Start a Project
                  <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </Link>
                <Link href="/work" className="btn btn-outline">
                  Explore My Work
                  <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
                </Link>
              </div>

              <p className="hero-reveal hero-reveal-delay-4 mt-8 text-[10px] font-semibold uppercase tracking-[0.13em] text-muted">
                {homeHero.location}
              </p>
            </div>

            <HeroComposition />
          </div>
        </div>
      </section>

      <section className="container-shell py-20 md:py-28 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <div>
            <div className="reveal">
              <p className="eyebrow">Introduction / 01</p>
              <h2 className="mt-6 max-w-[540px] text-[clamp(2.6rem,4.6vw,4.2rem)] font-display">
                Good ideas deserve{" "}
                <span className="font-editorial-italic text-cobalt">good execution.</span>
              </h2>
            </div>
            <div className="mt-9 hidden max-w-[290px] border-t border-line pt-5 lg:block">
              <p className="text-[10px] font-semibold uppercase leading-relaxed tracking-[0.12em] text-muted">
                Development is the core.
                <br />
                Everything else supports it.
              </p>
            </div>
          </div>

          <div className="reveal">
            <p className="max-w-[720px] text-[clamp(1.35rem,2.3vw,1.8rem)] font-medium leading-[1.45] tracking-[-0.035em]">
              {introduction.lead}
            </p>
            <div className="mt-7 grid gap-5 text-[14px] leading-[1.8] text-muted md:grid-cols-2 md:gap-8">
              {introduction.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-[#F8F4ED]">
        <div className="container-shell py-20 md:py-28">
          <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">What I build / 02</p>
              <h2 className="mt-6 max-w-[720px] text-[clamp(2.6rem,5.2vw,4.7rem)] font-display">
                What I <span className="font-editorial-italic">Build</span>
              </h2>
            </div>
            <p className="max-w-[380px] text-[13px] leading-relaxed text-muted md:pb-2">
              Development is at the centre of what I do. I work on websites, applications and custom
              technology solutions based on the requirements of each project.
            </p>
          </div>

          <div className="reveal mt-12 grid gap-4 md:grid-cols-2">
            {coreServices.map((service, index) => (
              <article
                key={service.title}
                className="service-card card card-hover group relative flex h-full flex-col p-6 md:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="service-icon">
                    <ServiceIcon icon={service.icon} />
                  </span>
                  <span className="service-index">0{index + 1}</span>
                </div>

                <h3 className="mt-7 max-w-[470px] text-[clamp(1.45rem,2.2vw,1.9rem)] font-semibold leading-[1.1] tracking-[-0.04em]">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-[470px] text-[13px] font-medium leading-relaxed text-ink/75">
                  {service.description}
                </p>

                <ul className="mt-5 grid gap-2.5 border-t border-line pt-5 text-[12.5px] leading-relaxed text-muted">
                  {service.items.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span
                        className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-clay-deep"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center justify-between gap-4 border-t border-line pt-5">
                  <span className="text-[9px] font-bold uppercase tracking-[0.13em] text-muted">
                    Explore service
                  </span>
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-line transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-surface">
                    <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                </div>

                <Link
                  href={service.href}
                  className="link-card-overlay"
                  aria-label={`Explore ${service.title}`}
                />
              </article>
            ))}
          </div>

          <div className="reveal mt-8 flex justify-start sm:justify-end">
            <Link href="/contact" className="btn btn-outline">
              Discuss Your Project
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep/60">
        <div className="container-shell py-20 md:py-24">
          <div className="reveal grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="eyebrow">More than development / 03</p>
              <h2 className="mt-6 max-w-[560px] text-[clamp(2.5rem,4.5vw,4rem)] font-display">
                More Than <span className="font-editorial-italic">Development</span>
              </h2>
            </div>
            <div className="max-w-[520px] lg:justify-self-end">
              <p className="text-[13px] leading-[1.8] text-muted">
                Building a good digital product is one part of growing online. I can also help with
                the services that improve your visibility and strengthen your digital presence.
              </p>
              <p className="mt-3 text-[11px] font-medium leading-relaxed text-ink/70">
                These are additional services alongside my core development work.
              </p>
            </div>
          </div>

          <div className="reveal mt-10 grid gap-4 lg:grid-cols-2">
            {additionalSupport.map((service, index) => (
              <article key={service.title} className="card flex h-full flex-col p-6 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted">
                    Additional service
                  </span>
                  <span className="font-editorial-italic text-[26px] leading-none text-clay-deep">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-5 text-[clamp(1.35rem,2.2vw,1.8rem)] font-semibold leading-[1.12] tracking-[-0.035em]">
                  {service.title}
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">{service.description}</p>

                <ul className="mt-5 grid gap-2.5 border-t border-line pt-5 text-[12.5px] leading-relaxed text-muted">
                  {service.items.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span
                        className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-clay-deep"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="reveal mt-8 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] font-medium leading-relaxed text-muted">
              Development stays the main event.
            </p>
            <Link href="/services/seo-digital-support" className="text-link text-ink">
              Explore Additional Services
              <ArrowUpRight size={14} strokeWidth={1.7} />
            </Link>
          </div>
        </div>
      </section>

      <section className="container-shell py-20 md:py-28 lg:py-32">
        <div className="reveal flex flex-col gap-6 border-b border-line pb-9 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Selected work / 04</p>
            <h2 className="mt-6 max-w-[760px] text-[clamp(2.6rem,5.2vw,4.7rem)] font-display">
              Ideas turned into{" "}
              <span className="font-editorial-italic">working solutions.</span>
            </h2>
          </div>
          <p className="max-w-[400px] text-[13px] leading-relaxed text-muted md:pb-2 md:text-right">
            A selection of development projects that demonstrate my approach to solving problems
            through technology.
          </p>
        </div>

        <div className="mt-9">
          <ProjectCard project={leadProject} variant="wide" priority />
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {restProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="reveal mt-8 flex justify-start sm:justify-end">
          <Link href="/work" className="text-link text-ink">
            View All Projects
            <ArrowUpRight size={14} strokeWidth={1.7} />
          </Link>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-shell py-20 md:py-28 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div className="reveal">
              <p className="eyebrow">My approach / 05</p>
              <div className="lg:sticky lg:top-28">
                <h2 className="mt-6 max-w-[500px] text-[clamp(2.6rem,4.8vw,4.4rem)] font-display">
                  From the first conversation{" "}
                  <span className="mt-2 block font-editorial-italic text-muted">
                    to the final product.
                  </span>
                </h2>
                <p className="mt-6 max-w-[360px] text-[13px] leading-[1.8] text-muted">
                  I keep the development process straightforward, collaborative and focused on the
                  end result.
                </p>
                <div className="mt-8 hidden items-center gap-3 lg:flex">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-line">
                    <ArrowRight size={15} strokeWidth={1.5} className="-rotate-45" />
                  </span>
                  <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted">
                    One considered step at a time
                  </span>
                </div>
              </div>
            </div>

            <div className="reveal border-t border-line">
              {approachSteps.map((step, index) => (
                <div
                  key={step.title}
                  className="group grid grid-cols-[48px_1fr] gap-4 border-b border-line py-6 sm:grid-cols-[70px_0.58fr_1fr] sm:items-start sm:gap-6 sm:py-7"
                >
                  <span className="process-number">0{index + 1}</span>
                  <h3 className="text-[20px] font-semibold tracking-[-0.035em] sm:pt-1">
                    {step.title}
                  </h3>
                  <p className="col-start-2 max-w-[390px] text-[12px] leading-[1.75] text-muted sm:col-start-3 sm:pt-1">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-[#F8F4ED]">
        <div className="container-shell py-20 md:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
            <div className="reveal relative mx-auto w-full max-w-[390px]">
              <div
                className="absolute -left-4 top-8 h-[85%] w-[88%] rounded-[18px] bg-cobalt"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[16px] border border-line bg-surface p-2">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] bg-[#E9E4DA]">
                  <Image
                    src="/images/jai-dhingra.png"
                    alt="Portrait of Jai Dhingra"
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 80vw"
                    className="object-cover object-top grayscale-[0.25] transition-transform duration-700 ease-smooth hover:scale-[1.02]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgba(18,19,17,0.65),transparent)] p-4 pt-16">
                    <p className="text-[8px] font-semibold uppercase tracking-[0.14em] text-white/60">
                      Jai Dhingra / {siteConfig.location}
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -right-2 bottom-5 rotate-[3deg] rounded-full border border-line bg-surface px-4 py-2 shadow-sm">
                <p className="text-[8px] font-bold uppercase tracking-[0.12em]">
                  Developer / AI &amp; data science
                </p>
              </div>
            </div>

            <div className="reveal">
              <p className="eyebrow">About / 06</p>
              <h2 className="mt-6 text-[clamp(2.5rem,4.8vw,4.4rem)] font-display">
                A developer who enjoys{" "}
                <span className="mt-2 block font-editorial-italic text-muted">
                  solving problems through technology.
                </span>
              </h2>
              <div className="mt-7 grid gap-5 text-[13.5px] leading-[1.85] text-muted md:grid-cols-2">
                {aboutPreview.paragraphs.slice(0, 2).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <p className="mt-5 max-w-[600px] text-[13.5px] leading-[1.85] text-muted">
                {aboutPreview.paragraphs[2]}
              </p>
              <Link href="/about" className="btn btn-primary mt-8">
                More About Me
                <ArrowUpRight size={15} strokeWidth={1.8} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Let's build / 07"
        heading="Have an idea?"
        accent="Let's build it."
        description="Whether you need a new website, custom software, an AI-powered application or help improving your digital presence, let's discuss what you're looking to create. Tell me about your project, and we can work out the right approach."
        primaryLabel="Start a Conversation"
        secondaryLabel="Email Me"
      />
    </>
  );
}
