import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site";

type CTASectionProps = {
  eyebrow?: string;
  heading?: string;
  accent?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CTASection({
  eyebrow = "Next step",
  heading = "Have an idea",
  accent = "in mind?",
  description = "Tell me what you are trying to build, what is getting in the way and where you are starting from. I will reply with a clear next step.",
  primaryLabel = "Start a project",
  primaryHref = "/contact",
  secondaryLabel = "Email me directly",
  secondaryHref = `mailto:${siteConfig.email}`
}: CTASectionProps) {
  return (
    <section className="container-shell py-12 md:py-20">
      <div className="relative overflow-hidden rounded-[22px] bg-ink px-6 py-14 text-surface md:px-12 md:py-20 lg:px-16">
        <div
          className="pointer-events-none absolute -right-36 -top-44 h-[520px] w-[520px] rounded-full border border-white/10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-20 -top-28 h-[340px] w-[340px] rounded-full border border-white/10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-20 top-9 h-24 w-24 rounded-full bg-cobalt blur-[1px] md:right-44 md:h-32 md:w-32"
          aria-hidden="true"
        />
        <div className="relative z-10 grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <p className="eyebrow eyebrow-light">{eyebrow}</p>
            <h2 className="mt-6 max-w-[760px] text-[clamp(3rem,7vw,6.6rem)] font-display">
              {heading}{" "}
              <span className="font-editorial-italic text-[#A7B4FF]">{accent}</span>
            </h2>
          </div>
          <div className="lg:pb-1">
            <p className="max-w-[420px] text-[14px] leading-relaxed text-surface/60">
              {description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={primaryHref} className="btn btn-light">
                {primaryLabel}
                <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
              </Link>
              <a
                href={secondaryHref}
                className="btn btn-ghost-light"
                target={secondaryHref.startsWith("http") ? "_blank" : undefined}
                rel={secondaryHref.startsWith("http") ? "noreferrer" : undefined}
              >
                <Mail size={14} strokeWidth={1.7} aria-hidden="true" />
                {secondaryLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
