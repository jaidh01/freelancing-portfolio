import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navLinks, siteConfig, socialLinks } from "@/lib/site";
import { Logo } from "@/components/logo";

const additionalLinks = [
  { label: "SEO", href: "/services/seo-digital-support" },
  { label: "Digital Marketing", href: "/services/seo-digital-support" },
  { label: "Social Media", href: "/services/seo-digital-support" }
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-surface">
      <div className="container-shell py-16 md:py-20">
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <Logo light />
            <p className="mt-6 max-w-[380px] text-[15px] leading-relaxed text-surface/70">
              Websites, software and AI solutions built around real-world needs.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="group mt-7 inline-flex items-center gap-3 text-[14px] font-medium text-surface/80 transition-colors hover:text-white"
            >
              {siteConfig.email}
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 transition-all duration-300 group-hover:rotate-45 group-hover:border-white/60">
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-surface/60">
                Quick Links
              </p>
              <ul className="mt-5 space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[13px] text-surface/70 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/insights"
                    className="text-[13px] text-surface/70 transition-colors hover:text-white"
                  >
                    Insights
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-surface/60">
                Connect
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                    className="text-[13px] text-surface/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="sm:col-span-1 lg:col-span-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-surface/60">
                Additional Services
              </p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2.5">
                {additionalLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-[13px] text-surface/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-[11px] text-surface/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Jai Dhingra. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
