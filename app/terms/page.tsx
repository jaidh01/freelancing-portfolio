import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { StructuredData, breadcrumbStructuredData } from "@/components/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Terms of Use — Website Content & Enquiries — Jai Dhingra",
  description:
    "The terms that apply to using this website, including content ownership, project enquiries, external links and limitations.",
  path: "/terms",
  eyebrow: "Terms"
});

const sections = [
  {
    id: "using-this-site",
    title: "Using this site",
    paragraphs: [
      "This website presents the work, services and writing of Jai Dhingra. You are welcome to browse it, share links to it and use it to decide whether to get in touch.",
      "You agree not to misuse the site: for example, by attempting to disrupt it, submitting abusive or misleading enquiries, scraping it at a harmful volume, or using it for unlawful activity."
    ]
  },
  {
    id: "enquiries-and-services",
    title: "Enquiries and services",
    paragraphs: [
      "Submitting the contact form or sending an email starts a conversation. It does not create a client relationship, a binding project agreement or an obligation to provide services.",
      "Any project is governed by a separate written agreement covering scope, fees, timelines, ownership and other terms. If there is a conflict between this page and a signed project agreement, the project agreement takes precedence for that work."
    ]
  },
  {
    id: "content-and-ip",
    title: "Content and intellectual property",
    paragraphs: [
      "The written content, design, code and project presentation on this site are owned by Jai Dhingra unless otherwise stated. Project names and third-party technologies remain the property of their respective owners.",
      "You may quote a short excerpt of an article with attribution and a link, or share links freely. Republishing substantial portions, copying the site design or presenting the work as your own is not permitted without written permission."
    ]
  },
  {
    id: "project-information",
    title: "Information about projects",
    paragraphs: [
      "Case studies describe work that was implemented or explored. They are written to distinguish between verified functionality, prototypes, interface studies and ongoing explorations.",
      "Project descriptions are provided for context and portfolio purposes. They are not a technical specification, a performance guarantee or evidence of results in a different environment."
    ]
  },
  {
    id: "no-professional-advice",
    title: "No professional advice",
    paragraphs: [
      "Articles and notes on this site reflect general experience and opinion. They are not legal, financial or medical advice, and they are not a substitute for advice from a qualified professional who understands your situation.",
      "The medical AI case study in particular describes an educational prototype built with dummy data. It is not a clinical product and must not be used for diagnosis, treatment or patient care."
    ]
  },
  {
    id: "external-links",
    title: "External links",
    paragraphs: [
      "This site links to third-party websites, repositories and tools. Those sites are outside my control, and I am not responsible for their content, availability, security or privacy practices.",
      "A link is not an endorsement of everything on the destination site unless the page explicitly says so."
    ]
  },
  {
    id: "availability",
    title: "Availability and accuracy",
    paragraphs: [
      "I aim to keep the site accurate and available, but it is provided as-is. Content may become out of date, and the site may be unavailable during maintenance or for reasons outside my control.",
      "The site may be updated, redesigned or have content removed without notice."
    ]
  },
  {
    id: "liability",
    title: "Limitation of liability",
    paragraphs: [
      "To the extent permitted by applicable law, I am not liable for indirect or consequential loss arising from your use of this site or reliance on its content. Nothing here excludes liability that cannot lawfully be excluded.",
      "If you are considering a project, rely on the written scope and terms agreed for that project rather than on general statements on this website."
    ]
  },
  {
    id: "governing-law",
    title: "Governing law",
    paragraphs: [
      "These terms are governed by the laws of India. Any dispute relating to this website is subject to the jurisdiction of the courts located in Rajasthan, India."
    ]
  },
  {
    id: "contact-terms",
    title: "Questions",
    paragraphs: [
      "If anything on this page is unclear, email the address below before relying on it."
    ]
  }
];

export default function TermsPage() {
  return (
    <>
      <StructuredData
        data={breadcrumbStructuredData([
          { name: "Home", path: "/" },
          { name: "Terms", path: "/terms" }
        ])}
      />

      <section className="container-shell pb-12 pt-8 md:pb-16 md:pt-12">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms" }]} />
        <div className="mt-9 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-24">
          <div>
            <p className="eyebrow hero-reveal">Terms / the ground rules</p>
            <h1 className="hero-reveal hero-reveal-delay-1 mt-6 text-[clamp(3rem,7vw,6rem)] font-display">
              Clear terms,{" "}
              <span className="font-editorial-italic text-cobalt">no small print.</span>
            </h1>
          </div>
          <div className="hero-reveal hero-reveal-delay-2 lg:pb-2">
            <p className="max-w-[410px] text-[14px] leading-[1.8] text-muted">
              The basics of using this site and what an enquiry does — and does not — commit either
              of us to.
            </p>
            <p className="mt-5 border-t border-line pt-4 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
              Effective 1 December 2026
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-[#F8F4ED]">
        <div className="container-shell py-12 md:py-20">
          <div className="grid gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-20">
            <nav aria-label="Terms sections" className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-[9px] font-bold uppercase tracking-[0.13em] text-muted">
                On this page
              </p>
              <ol className="mt-4 space-y-2.5 border-l border-line pl-4">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex items-baseline gap-2 text-[11px] leading-snug text-muted transition-colors hover:text-ink"
                    >
                      <span className="text-[8px] font-bold tracking-[0.06em] text-muted">
                        0{index + 1}
                      </span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="max-w-[720px]">
              {sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  className={index > 0 ? "mt-10 border-t border-line pt-8" : ""}
                  aria-labelledby={`${section.id}-heading`}
                >
                  <h2
                    id={`${section.id}-heading`}
                    className="text-[clamp(1.3rem,2.4vw,1.7rem)] font-semibold tracking-[-0.035em]"
                  >
                    {section.title}
                  </h2>
                  <div className="mt-4 space-y-4 text-[13px] leading-[1.85] text-muted">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}

              <div className="mt-12 rounded-xl border border-line bg-surface p-6">
                <p className="text-[9px] font-bold uppercase tracking-[0.13em] text-muted">
                  Questions about these terms
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">
                  Email{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-semibold text-ink underline decoration-line underline-offset-2 hover:text-cobalt"
                  >
                    {siteConfig.email}
                  </a>{" "}
                  and I will clarify anything that is unclear.
                </p>
                <Link href="/contact" className="text-link mt-4 text-ink">
                  Go to contact
                  <ArrowUpRight size={14} strokeWidth={1.7} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
