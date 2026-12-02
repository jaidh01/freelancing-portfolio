import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { heroIntro, processSteps, additionalSupport } from "@/lib/home-content";
import { primaryServices } from "@/lib/services";
import { featuredProjects } from "@/lib/projects";
import { siteConfig } from "@/lib/site";
import { HeroComposition } from "@/components/hero-composition";
import { ProjectCard } from "@/components/project-card";
import { ServiceIcon } from "@/components/service-icon";
import { CTASection } from "@/components/cta-section";

export const metadata: Metadata = createPageMetadata({
  title: "Jai Dhingra — Digital Product Developer & Technology Partner",
  description:
    "I build websites, custom software, web applications and AI-powered products that help businesses solve real problems. Based in Jaipur, working with clients anywhere.",
  path: "/",
  eyebrow: "Digital product developer"
});

export default function HomePage() {
  const [leadProject, ...restProjects] = featuredProjects;

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="container-shell pb-12 pt-12 md:pb-16 md:pt-20 lg:pb-24 lg:pt-[88px]">
          <div className="grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 xl:gap-16">
            <div className="relative z-10">
              <div className="hero-reveal flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="eyebrow">
                  <span className="sm:hidden">Digital product developer</span>
                  <span className="hidden sm:inline">
                    Digital product developer &amp; technology partner
                  </span>
                </span>
                <span className="hidden h-px w-10 bg-line sm:block" aria-hidden="true" />
                <span className="text-[10px] font-medium tracking-[-0.01em] text-muted">
                  {siteConfig.location}
                </span>
              </div>

              <h1 className="hero-reveal hero-reveal-delay-1 mt-7 text-[clamp(2.9rem,5.6vw,5.2rem)] font-display">
                Digital products.
                <span className="mt-1 block">Built to work.</span>
                <span className="mt-1 block font-editorial-italic text-cobalt">
                  Designed to grow.
                </span>
              </h1>

              <div className="hero-reveal hero-reveal-delay-2 mt-8 max-w-[560px]">
                <p className="text-[15px] leading-[1.72] text-[#484640] md:text-[16px]">
                  I build websites, custom software and AI-powered applications that help
                  businesses solve problems and create better digital experiences.
                </p>
                <p className="mt-3 text-[12px] font-medium leading-relaxed text-muted">
                  From the first idea to development, deployment and ongoing support.
                </p>
              </div>

              <div className="hero-reveal hero-reveal-delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="btn btn-primary">
                  Let&apos;s discuss your project
                  <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </Link>
                <Link href="/work" className="btn btn-outline">
                  View my work
                  <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
                </Link>
              </div>

              <div className="hero-reveal hero-reveal-delay-4 mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-[9px] font-semibold uppercase tracking-[0.13em] text-muted">
                <span>Websites</span>
                <span className="h-1 w-1 rounded-full bg-line" />
                <span>Custom software</span>
                <span className="h-1 w-1 rounded-full bg-line" />
                <span>AI applications</span>
                <span className="h-1 w-1 rounded-full bg-line" />
                <span>Ongoing support</span>
              </div>
            </div>

            <HeroComposition />
          </div>
        </div>

        <div className="border-y border-line bg-[#EEE8DD]/70">
          <div
            tabIndex={0}
            aria-label="Core capabilities"
            className="container-shell flex overflow-x-auto py-4 text-[9px] font-bold uppercase tracking-[0.15em] text-muted [scrollbar-width:none] md:justify-between"
          >
            {[
              "Strategy & structure",
              "Design & build",
              "AI & automation",
              "Deployment",
              "Search foundations",
              "Ongoing support"
            ].map((item, index) => (
              <span key={item} className="flex shrink-0 items-center gap-5 pr-8 md:pr-0">
                {index > 0 && <span className="hidden h-1 w-1 rounded-full bg-line md:block" />}
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-20 md:py-28 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <div>
            <div className="reveal">
              <p className="eyebrow">Introduction / 01</p>
              <h2 className="mt-6 max-w-[520px] text-[clamp(2.6rem,4.6vw,4.2rem)] font-display">
                Technology that solves{" "}
                <span className="font-editorial-italic text-cobalt">real problems.</span>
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
              I work with businesses and individuals to turn ideas into practical digital
              solutions.
            </p>
            <div className="mt-7 grid gap-5 text-[14px] leading-[1.8] text-muted md:grid-cols-2 md:gap-8">
              <p>
                My focus is on building reliable websites, custom applications and intelligent
                software that are designed around real user needs.
              </p>
              <p>
                Whether it&apos;s launching a new website, developing a custom product or
                integrating AI into an existing workflow, I focus on creating solutions that are
                useful, scalable and maintainable.
              </p>
            </div>
            <Link href="/about" className="text-link mt-8 text-ink">
              More about me
              <ArrowUpRight size={14} strokeWidth={1.7} />
            </Link>

            <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
              {[
                ["Think", "Understand the problem before choosing the build"],
                ["Make", "Design and develop the smallest useful version"],
                ["Keep", "Launch, maintain and improve it over time"]
              ].map(([title, copy]) => (
                <div key={title} className="bg-surface p-5">
                  <span className="font-editorial-italic text-[22px] text-clay-deep">{title}</span>
                  <p className="mt-3 text-[11px] leading-relaxed text-muted">{copy}</p>
                </div>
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
                Development,{" "}
                <span className="font-editorial-italic">in the right shape.</span>
              </h2>
            </div>
            <div className="md:max-w-[330px] md:pb-2">
              <p className="text-[13px] leading-relaxed text-muted">
                Development is at the core of what I do. I build the product around the problem,
                not the other way around.
              </p>
              <Link href="/services" className="text-link mt-4 text-ink">
                Explore all services
                <ArrowUpRight size={14} strokeWidth={1.7} />
              </Link>
            </div>
          </div>

          <div className="reveal mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {primaryServices.map((service, index) => (
              <article
                key={service.slug}
                className="service-card card card-hover group relative flex min-h-[255px] flex-col p-6"
              >
                <div className="flex items-start justify-between">
                  <span className="service-icon">
                    <ServiceIcon icon={service.icon} />
                  </span>
                  <span className="service-index">0{index + 1}</span>
                </div>
                <h3 className="mt-8 text-[22px] font-semibold leading-[1.1] tracking-[-0.04em]">
                  {service.navTitle}
                </h3>
                <p className="mt-3 max-w-[290px] text-[12px] leading-relaxed text-muted">
                  {service.summary}
                </p>
                <div className="mt-auto flex items-center justify-between pt-6">
                  <span className="text-[9px] font-bold uppercase tracking-[0.13em] text-muted">
                    Explore service
                  </span>
                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.7}
                    className="text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
                <Link
                  href={`/services/${service.slug}`}
                  className="link-card-overlay"
                  aria-label={`Explore ${service.navTitle}`}
                />
              </article>
            ))}
          </div>

          <div className="reveal mt-8 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] font-medium text-muted">
              Need search, content or social support alongside a build?
            </p>
            <Link href="/services/seo-digital-support" className="text-link text-ink">
              Additional digital support
              <ArrowUpRight size={14} strokeWidth={1.7} />
            </Link>
          </div>
        </div>
      </section>

      <section className="container-shell py-20 md:py-28 lg:py-32">
        <div className="reveal flex flex-col gap-6 border-b border-line pb-9 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Selected projects / 03</p>
            <h2 className="mt-6 text-[clamp(2.6rem,5.2vw,4.7rem)] font-display">
              Work with{" "}
              <span className="font-editorial-italic">evidence behind it.</span>
            </h2>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <p className="max-w-[360px] text-[13px] leading-relaxed text-muted md:text-right">
              A selection of projects across computer vision, retrieval systems, voice interfaces
              and the web.
            </p>
            <Link href="/work" className="text-link text-ink">
              All selected work
              <ArrowUpRight size={14} strokeWidth={1.7} />
            </Link>
          </div>
        </div>

        <div className="mt-9">
          <ProjectCard project={leadProject} variant="wide" priority />
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {restProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep/60">
        <div className="container-shell py-18 md:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.94fr_1.06fr] lg:gap-20">
            <div className="reveal">
              <p className="eyebrow">More than development / 04</p>
              <h2 className="mt-6 max-w-[540px] text-[clamp(2.5rem,4.5vw,4rem)] font-display">
                A stronger digital presence,{" "}
                <span className="font-editorial-italic">without the noise.</span>
              </h2>
              <p className="mt-6 max-w-[430px] text-[13px] leading-[1.8] text-muted">
                Alongside development, I can help businesses strengthen their digital presence
                and reach more people online. These services are intentionally secondary to the
                build — practical support, not an agency pitch.
              </p>
              <Link href="/services/seo-digital-support" className="text-link mt-7 text-ink">
                Discuss additional support
                <ArrowUpRight size={14} strokeWidth={1.7} />
              </Link>
            </div>

            <div className="reveal">
              <div className="divide-y divide-line border-y border-line">
                {additionalSupport.map((service, index) => (
                  <div key={service.title} className="grid gap-4 py-6 sm:grid-cols-[0.7fr_1.3fr] sm:gap-8">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 text-[9px] font-bold tracking-[0.1em] text-muted">
                        0{index + 1}
                      </span>
                      <h3 className="text-[15px] font-semibold tracking-[-0.025em]">
                        {service.title}
                      </h3>
                    </div>
                    <div>
                      <p className="text-[12px] leading-relaxed text-muted">{service.description}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {service.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-line/80 px-2 py-1 text-[8px] font-medium uppercase tracking-[0.04em] text-muted"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[8px] font-semibold uppercase tracking-[0.13em] text-muted">
                Development stays the main event.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell py-20 md:py-28 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div className="reveal">
            <p className="eyebrow">How I work / 05</p>
            <div className="lg:sticky lg:top-28">
              <h2 className="mt-6 max-w-[470px] text-[clamp(2.6rem,4.8vw,4.4rem)] font-display">
                From idea{" "}
                <span className="font-editorial-italic">to launch.</span>
              </h2>
              <p className="mt-6 max-w-[340px] text-[13px] leading-[1.8] text-muted">
                A clear process with enough structure to make decisions and enough flexibility to
                respond to what the work teaches us.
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
            {processSteps.map((step, index) => (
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
      </section>

      <section className="border-t border-line bg-[#F8F4ED]">
        <div className="container-shell py-20 md:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
            <div className="reveal relative mx-auto w-full max-w-[390px]">
              <div className="absolute -left-4 top-8 h-[85%] w-[88%] rounded-[18px] bg-cobalt" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[16px] border border-line bg-surface p-2">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] bg-[#E9E4DA]">
                  <Image
                    src="/images/jai-dhingra.jpg"
                    alt="Portrait of Jai Dhingra"
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 80vw"
                    className="object-cover object-top grayscale-[0.25] transition-transform duration-700 ease-smooth hover:scale-[1.02]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgba(18,19,17,0.65),transparent)] p-4 pt-16">
                    <p className="text-[8px] font-semibold uppercase tracking-[0.14em] text-white/60">
                      Jai Dhingra / Jaipur, India
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -right-2 bottom-5 rotate-[3deg] rounded-full border border-line bg-surface px-4 py-2 shadow-sm">
                <p className="text-[8px] font-bold uppercase tracking-[0.12em]">
                  Developer & AI engineer
                </p>
              </div>
            </div>

            <div className="reveal">
              <p className="eyebrow">About / 06</p>
              <h2 className="mt-6 text-[clamp(2.8rem,5.5vw,5rem)] font-display">
                Hi, I&apos;m Jai.
                <span className="mt-2 block font-editorial-italic text-muted">
                  I like making things work.
                </span>
              </h2>
              <div className="mt-7 grid gap-5 text-[13.5px] leading-[1.85] text-muted md:grid-cols-2">
                <p>
                  I&apos;m a technology professional focused on development, AI and building
                  practical digital products.
                </p>
                <p>
                  I enjoy solving problems through software, exploring emerging technologies and
                  creating applications that combine functionality with a good user experience.
                </p>
              </div>
              <p className="mt-5 max-w-[600px] text-[13.5px] leading-[1.85] text-muted">
                My work spans professional experience, independent projects and freelance
                development — from production RAG systems and computer vision to the interface,
                deployment and support around them.
              </p>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-y border-line py-5">
                {["Product-minded development", "AI with a real use case", "Built for handover"].map(
                  (item) => (
                    <span key={item} className="flex items-center gap-2 text-[10px] font-semibold text-ink">
                      <Check size={12} strokeWidth={2} className="text-cobalt" aria-hidden="true" />
                      {item}
                    </span>
                  )
                )}
              </div>
              <Link href="/about" className="btn btn-primary mt-8">
                More about me
                <ArrowUpRight size={15} strokeWidth={1.8} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Let's build / 07"
        heading="Have an idea"
        accent="in mind?"
        description="Let's discuss what you're looking to build and how I can help bring it to life. Tell me the context, the constraints and the outcome you need."
        primaryLabel="Start a project"
        secondaryLabel="Contact me"
        secondaryHref="/contact"
      />
    </>
  );
}
