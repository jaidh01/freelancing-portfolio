import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { StructuredData, breadcrumbStructuredData } from "@/components/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy — Data, Cookies & Analytics — Jai Dhingra",
  description:
    "How this website handles enquiry details, analytics consent and the limited data needed to respond to project enquiries.",
  path: "/privacy",
  eyebrow: "Privacy"
});

const sections = [
  {
    id: "what-this-covers",
    title: "What this policy covers",
    paragraphs: [
      "This website is a personal portfolio and development-services site. It does not sell products, run user accounts or operate a newsletter. The main personal information it handles is what you choose to send through the project enquiry form or by email.",
      "This policy explains what is collected, why it is needed and how to ask for it to be removed."
    ]
  },
  {
    id: "enquiry-details",
    title: "Information you send in an enquiry",
    paragraphs: [
      "The contact form asks for your name, email address, company or project name, project type, an optional budget range and a project description. You may also contact me by email, phone or WhatsApp using the details on the contact page.",
      "These details are used only to understand and respond to your enquiry. They are not added to a marketing list and are not sold or shared for advertising."
    ]
  },
  {
    id: "email-delivery",
    title: "Email delivery",
    paragraphs: [
      "Enquiry form submissions are delivered by Resend, an email delivery service, to the mailbox associated with this site. Resend processes the message content and sender details in order to deliver the email. Its handling of data is governed by its own privacy policy.",
      "Email messages are retained in that mailbox for as long as needed to manage the conversation and any resulting work. You can ask for an enquiry to be deleted when it is no longer needed."
    ]
  },
  {
    id: "analytics",
    title: "Analytics and consent",
    paragraphs: [
      "This site can use a privacy-friendly analytics script to understand which pages are useful. Analytics is optional and is only loaded after you explicitly accept it in the consent banner.",
      "If you decline, the analytics script is not loaded. The choice is stored in your browser's local storage so the prompt does not reappear on every visit. You can clear that choice by clearing site data in your browser."
    ]
  },
  {
    id: "cookies",
    title: "Cookies and local storage",
    paragraphs: [
      "The site does not use advertising cookies or cross-site tracking cookies. The consent choice described above is stored locally in your browser rather than sent to this site as a cookie.",
      "Hosting infrastructure may process standard technical information such as request logs and IP addresses for security, reliability and rate limiting. This is not used to build a marketing profile."
    ]
  },
  {
    id: "service-providers",
    title: "Service providers",
    paragraphs: [
      "The site is hosted on a third-party platform and uses Resend for enquiry email delivery. These providers process data on their own infrastructure under their own terms. Optional analytics, if accepted, is provided by a third-party analytics service.",
      "No payment details are collected through this website. If a project proceeds, any contract or invoicing arrangement is handled separately."
    ]
  },
  {
    id: "retention",
    title: "Retention",
    paragraphs: [
      "Enquiry correspondence is kept only for as long as it is useful: to reply, to manage a project conversation or to meet a legal or accounting obligation. Spam and irrelevant messages may be deleted at any time."
    ]
  },
  {
    id: "your-rights",
    title: "Your choices",
    paragraphs: [
      "You can ask what personal information relating to you is held, request a correction, or ask for it to be deleted. You can also withdraw analytics consent by clearing the site's local storage and declining the prompt the next time it appears.",
      "To make a request, email the address below. I may need to confirm the request relates to you before acting on it."
    ]
  },
  {
    id: "changes",
    title: "Changes to this policy",
    paragraphs: [
      "This policy may be updated if the site's tools or data handling change. The effective date at the top of the page shows when it was last revised."
    ]
  }
];

export default function PrivacyPage() {
  return (
    <>
      <StructuredData
        data={breadcrumbStructuredData([
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" }
        ])}
      />

      <section className="container-shell pb-12 pt-8 md:pb-16 md:pt-12">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy" }]} />
        <div className="mt-9 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-24">
          <div>
            <p className="eyebrow hero-reveal">Privacy / plain language</p>
            <h1 className="hero-reveal hero-reveal-delay-1 mt-6 text-[clamp(3rem,7vw,6rem)] font-display">
              Your details,{" "}
              <span className="font-editorial-italic text-cobalt">handled plainly.</span>
            </h1>
          </div>
          <div className="hero-reveal hero-reveal-delay-2 lg:pb-2">
            <p className="max-w-[410px] text-[14px] leading-[1.8] text-muted">
              This page explains what happens to the information you share through this site and
              the small choices you have over it.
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
            <nav aria-label="Privacy sections" className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-[9px] font-bold uppercase tracking-[0.13em] text-muted">
                On this page
              </p>
              <ol className="mt-4 space-y-2.5 border-l border-line pl-4">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="group flex items-baseline gap-2 text-[11px] leading-snug text-muted transition-colors hover:text-ink"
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
                  Privacy questions
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">
                  Email{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-semibold text-ink underline decoration-line underline-offset-2 hover:text-cobalt"
                  >
                    {siteConfig.email}
                  </a>{" "}
                  with any question or request about your information.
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
