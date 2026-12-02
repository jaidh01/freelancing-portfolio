import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import { projects } from "@/lib/projects";
import { ProjectCard } from "@/components/project-card";
import { CTASection } from "@/components/cta-section";
import { StructuredData, breadcrumbStructuredData } from "@/components/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "About Jai Dhingra — Developer, AI Engineer & Technology Partner",
  description:
    "Meet Jai Dhingra: a developer and AI engineer based in Jaipur, building websites, custom software, computer vision tools and practical AI products.",
  path: "/about",
  eyebrow: "About Jai"
});

const experience = [
  {
    organisation: "Humanli.AI",
    role: "Machine Learning Engineer",
    period: "2025 — 2026",
    location: "Jaipur, India",
    description:
      "Worked on production generative AI systems, including the architecture and delivery of a multi-agent enterprise platform.",
    achievements: [
      "Built RAG pipelines with LangChain, FAISS and Chroma using Mistral and Gemma models.",
      "Designed multi-agent query routing, document reasoning workflows and PDF/image ingestion.",
      "Deployed services with Azure VM, Docker and Azure DevOps, including CI/CD automation.",
      "Reduced inference latency by 41% through load balancing and infrastructure optimisation."
    ]
  },
  {
    organisation: "Semi-Hyphen",
    role: "Machine Learning Intern",
    period: "2024",
    location: "Remote",
    description:
      "Built a computer-vision yoga pose detection system for integration into a mobile application.",
    achievements: [
      "Used MediaPipe and MobileNetV2 to detect and classify yoga poses.",
      "Reached 88% accuracy across eight distinct yoga poses in the original project.",
      "Optimised the approach for a mobile application context."
    ]
  },
  {
    organisation: "Xananoids",
    role: "Technical Coordinator & Technical Team Member",
    period: "2022 — 2024",
    location: "Jaipur, India",
    description:
      "Contributed to a college technical community focused on robotics, engineering and hands-on building.",
    achievements: [
      "Mentored students across drones, robotics and design projects.",
      "Represented the college in multiple robotics competitions, including national-level events."
    ]
  }
];

const skillGroups = [
  {
    label: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "C", "C++"]
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"]
  },
  {
    label: "AI / ML",
    items: [
      "PyTorch",
      "TensorFlow",
      "scikit-learn",
      "OpenCV",
      "MediaPipe",
      "LangChain",
      "LangGraph",
      "Hugging Face",
      "FAISS",
      "RAG"
    ]
  },
  {
    label: "Backend & data",
    items: [
      "FastAPI",
      "Flask",
      "Streamlit",
      "PostgreSQL",
      "Redis",
      "MongoDB",
      "Pandas",
      "NumPy"
    ]
  },
  {
    label: "Cloud & tools",
    items: ["Azure", "Docker", "Git", "GitHub", "CI/CD", "Azure DevOps", "Ollama"]
  },
  {
    label: "Digital",
    items: ["Technical SEO", "On-page SEO", "Content structure", "Campaign planning", "Social support"]
  }
];

const principles = [
  {
    title: "Clarity before decoration",
    copy: "The right structure and message come before visual flourish. A product should be understandable on first use."
  },
  {
    title: "Build for the handover",
    copy: "Code, hosting and content should be set up so another person can understand and maintain them later."
  },
  {
    title: "Be honest about AI",
    copy: "AI is useful where it solves a real task. It also needs boundaries, evaluation and a human route when it is unsure."
  },
  {
    title: "Stay close to the outcome",
    copy: "The goal is a working solution that helps the business, not a longer feature list or a more impressive demo."
  }
];

export default function AboutPage() {
  const independentProjects = projects.filter((project) => project.slug !== "portfolio-studio-site").slice(0, 4);

  return (
    <>
      <StructuredData
        data={[
          {
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            mainEntity: {
              "@type": "Person",
              name: siteConfig.name,
              url: `${siteConfig.url}/about`,
              image: `${siteConfig.url}/images/jai-dhingra.jpg`,
              jobTitle: "Digital Product Developer & Technology Partner",
              description:
                "Developer and AI engineer based in Jaipur, building websites, software and practical AI products.",
              email: siteConfig.email,
              sameAs: [siteConfig.github, siteConfig.linkedin],
              alumniOf: "Jaipur Engineering College and Research Centre (JECRC)"
            }
          },
          breadcrumbStructuredData([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" }
          ])
        ]}
      />

      <section className="container-shell pb-16 pt-12 md:pb-24 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20">
          <div>
            <p className="eyebrow hero-reveal">About / the person behind the build</p>
            <h1 className="hero-reveal hero-reveal-delay-1 mt-6 max-w-[860px] text-[clamp(3rem,7.2vw,6.5rem)] font-display">
              Building things
              <br />
              <span className="font-editorial-italic text-cobalt">that make a difference.</span>
            </h1>
            <p className="hero-reveal hero-reveal-delay-2 mt-7 max-w-[610px] text-[15px] leading-[1.85] text-muted">
              I&apos;m a developer and AI engineer focused on building practical digital products.
              I work across websites, custom applications and intelligent software — with an
              emphasis on making the technology genuinely useful.
            </p>
          </div>

          <div className="hero-reveal hero-reveal-delay-2 relative mx-auto w-full max-w-[380px] lg:mx-0 lg:ml-auto">
            <div className="absolute -bottom-4 -left-4 h-full w-full rounded-[16px] border border-line bg-paper-deep" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[16px] border border-line bg-surface p-2">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[10px]">
                <Image
                  src="/images/jai-dhingra.jpg"
                  alt="Portrait of Jai Dhingra"
                  fill
                  priority
                  sizes="(min-width: 1024px) 380px, 80vw"
                  className="object-cover object-top grayscale-[0.2]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgba(18,19,17,0.7),transparent)] p-4 pt-16">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-semibold text-white">Jai Dhingra</p>
                      <p className="mt-1 text-[7px] font-semibold uppercase tracking-[0.13em] text-white/55">
                        Developer & AI engineer
                      </p>
                    </div>
                    <span className="rounded-full border border-white/25 px-2 py-1 text-[7px] font-semibold uppercase tracking-[0.08em] text-white/70">
                      Jaipur, IN
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-[#F8F4ED]">
        <div className="container-shell py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.64fr_1.36fr] lg:gap-24">
            <div className="reveal">
              <p className="eyebrow">The short version</p>
              <h2 className="mt-5 text-[clamp(2.4rem,4.2vw,3.7rem)] font-display">
                Curious about systems,{" "}
                <span className="font-editorial-italic">serious about outcomes.</span>
              </h2>
            </div>
            <div className="reveal max-w-[720px]">
              <p className="text-[clamp(1.3rem,2.2vw,1.65rem)] font-medium leading-[1.55] tracking-[-0.03em]">
                My builder&apos;s instinct started with physical systems — robotics, drones and
                design. Today I apply the same systems thinking to software.
              </p>
              <div className="mt-6 grid gap-5 text-[13.5px] leading-[1.85] text-muted md:grid-cols-2">
                <p>
                  I studied Artificial Intelligence &amp; Data Science at JECRC in Jaipur. My
                  professional experience spans machine learning engineering, computer vision and
                  production generative AI, with independent work across web development and
                  digital products.
                </p>
                <p>
                  I care about the full path: understanding the problem, defining the right scope,
                  making the interface usable and being around after launch. That is also why I
                  keep the stack deliberate rather than fashionable.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
                {[
                  ["Based in", "Jaipur, India"],
                  ["Education", "B.Tech AI & Data Science"],
                  ["Focus", "Development & AI"],
                  ["Working", "With teams anywhere"]
                ].map(([label, value]) => (
                  <div key={label} className="bg-surface p-4">
                    <p className="text-[7px] font-bold uppercase tracking-[0.11em] text-muted">
                      {label}
                    </p>
                    <p className="mt-2 text-[11px] font-medium leading-snug">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.64fr_1.36fr] lg:gap-24">
          <div className="reveal">
            <p className="eyebrow">Experience</p>
            <h2 className="mt-5 text-[clamp(2.4rem,4.2vw,3.7rem)] font-display">
              Where the{" "}
              <span className="font-editorial-italic">work happened.</span>
            </h2>
            <p className="mt-5 max-w-[320px] text-[12px] leading-relaxed text-muted">
              Professional roles and internships are shown separately from independent and
              freelance projects further down the page.
            </p>
          </div>

          <div className="reveal border-t border-line">
            {experience.map((role, index) => (
              <article
                key={role.organisation}
                className="grid gap-5 border-b border-line py-7 sm:grid-cols-[0.6fr_1fr] sm:gap-10"
              >
                <div>
                  <span className="process-number">0{index + 1}</span>
                  <h3 className="mt-3 text-[20px] font-semibold tracking-[-0.035em]">
                    {role.role}
                  </h3>
                  <p className="mt-1 text-[12px] font-medium text-cobalt">{role.organisation}</p>
                  <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.08em] text-muted">
                    {role.period} / {role.location}
                  </p>
                </div>
                <div>
                  <p className="max-w-[540px] text-[12.5px] leading-relaxed text-muted">
                    {role.description}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {role.achievements.map((achievement) => (
                      <li key={achievement} className="flex items-start gap-2.5 text-[11.5px] leading-relaxed">
                        <Check
                          size={12}
                          strokeWidth={2}
                          className="mt-0.5 shrink-0 text-cobalt"
                          aria-hidden="true"
                        />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-[#F8F4ED]">
        <div className="container-shell py-20 md:py-24">
          <div className="reveal flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Independent & freelance work</p>
              <h2 className="mt-5 text-[clamp(2.4rem,4.3vw,3.8rem)] font-display">
                Built outside{" "}
                <span className="font-editorial-italic">the day job.</span>
              </h2>
            </div>
            <p className="max-w-[340px] text-[11px] leading-relaxed text-muted sm:text-right">
              Product explorations, client-style builds and independent applications across AI,
              vision and the web.
            </p>
          </div>

          <div className="reveal mt-9 grid gap-8 sm:grid-cols-2">
            {independentProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} variant="related" />
            ))}
          </div>
          <div className="mt-7">
            <Link href="/work" className="text-link text-ink">
              View all case studies
              <ArrowUpRight size={14} strokeWidth={1.7} />
            </Link>
          </div>
        </div>
      </section>

      <section className="container-shell py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.64fr_1.36fr] lg:gap-24">
          <div className="reveal">
            <p className="eyebrow">Technical skills</p>
            <h2 className="mt-5 text-[clamp(2.4rem,4.2vw,3.7rem)] font-display">
              Tools I can{" "}
              <span className="font-editorial-italic">talk through.</span>
            </h2>
            <p className="mt-5 max-w-[310px] text-[12px] leading-relaxed text-muted">
              A practical toolkit, not a list of everything I have ever opened. The strongest
              ground is Python, AI systems, backend development and the web.
            </p>
          </div>
          <div className="reveal grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.label} className="bg-surface p-6">
                <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted">
                  {group.label}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-line px-2.5 py-1.5 text-[9px] font-medium text-ink/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper-deep/50">
        <div className="container-shell py-20 md:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.64fr_1.36fr] lg:gap-24">
            <div className="reveal">
              <p className="eyebrow">How I think</p>
              <h2 className="mt-5 text-[clamp(2.4rem,4.2vw,3.7rem)] font-display">
                Working{" "}
                <span className="font-editorial-italic">principles.</span>
              </h2>
            </div>
            <div className="reveal grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
              {principles.map((principle, index) => (
                <div key={principle.title} className="bg-surface p-6">
                  <span className="text-[9px] font-bold tracking-[0.1em] text-clay-deep">
                    0{index + 1}
                  </span>
                  <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.03em]">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 text-[11.5px] leading-[1.75] text-muted">{principle.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell py-20 md:py-24">
        <div className="grid gap-10 border-t border-line pt-12 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <div>
            <p className="eyebrow">Beyond development</p>
            <h2 className="mt-5 max-w-[430px] text-[clamp(2.2rem,4vw,3.4rem)] font-display">
              The digital presence{" "}
              <span className="font-editorial-italic">around the product.</span>
            </h2>
          </div>
          <div>
            <p className="max-w-[560px] text-[13px] leading-[1.8] text-muted">
              I also support businesses with SEO, digital marketing and social media where those
              services genuinely help. This is not positioned as a full-service agency — it is
              practical support from someone who understands how the website was built.
            </p>
            <Link href="/services/seo-digital-support" className="text-link mt-5 text-ink">
              Explore additional digital support
              <ArrowUpRight size={14} strokeWidth={1.7} />
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="About / next step"
        heading="Let's build something"
        accent="useful."
        description="If you have a product in mind, a process that needs improving or an existing site that needs another pair of hands, I would be glad to hear about it."
        primaryLabel="Start a conversation"
        secondaryLabel="Email me"
      />
    </>
  );
}
