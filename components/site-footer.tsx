import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navLinks, siteConfig, socialLinks } from "@/lib/site";
import { primaryServices } from "@/lib/services";
import { featuredProjects } from "@/lib/projects";
import { Logo } from "@/components/logo";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-surface">
      <div className="container-shell py-16 md:py-20">
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1.35fr_0.65fr] lg:gap-20">
          <div>
            <p className="eyebrow eyebrow-light">Start a conversation</p>
            <h2 className="mt-6 max-w-[780px] text-[clamp(2.8rem,6.2vw,5.9rem)] font-display">
              Have something{" "}
              <span className="font-editorial-italic text-[1.06em] text-[#A7B4FF]">worth building?</span>
            </h2>
            <a
              href={`mailto:${siteConfig.email}`}
              className="group mt-8 inline-flex items-center gap-3 text-[15px] font-medium text-surface/80 transition-colors hover:text-white md:text-[18px]"
            >
              {siteConfig.email}
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 transition-all duration-300 group-hover:rotate-45 group-hover:border-white/60">
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-surface/60">Pages</p>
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
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-surface/60">Services</p>
              <ul className="mt-5 space-y-2.5">
                {primaryServices.slice(0, 5).map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-[13px] text-surface/70 transition-colors hover:text-white"
                    >
                      {service.navTitle}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/services/seo-digital-support"
                    className="text-[13px] text-surface/70 transition-colors hover:text-white"
                  >
                    SEO & digital support
                  </Link>
                </li>
              </ul>
            </div>

            <div className="sm:col-span-1 lg:col-span-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-surface/60">Connect</p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2.5">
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
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[13px] text-surface/70 transition-colors hover:text-white"
                >
                  WhatsApp
                </a>
              </div>
              <p className="mt-5 text-[11px] leading-relaxed text-surface/60">{siteConfig.locationLine}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 pt-8 md:grid-cols-[auto_1fr_auto] md:items-end">
          <Logo light />
          <p className="order-3 text-[11px] leading-relaxed text-surface/60 md:order-2 md:text-center">
            Selected work: {featuredProjects.slice(0, 3).map((p, i) => (
              <span key={p.slug}>
                <Link href={`/work/${p.slug}`} className="transition-colors hover:text-white">
                  {p.shortTitle}
                </Link>
                {i < 2 ? ", " : ""}
              </span>
            ))}
          </p>
          <div className="order-2 flex flex-wrap items-center gap-4 text-[10px] text-surface/60 md:order-3 md:justify-end">
            <span>© {new Date().getFullYear()} Jai Dhingra</span>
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
