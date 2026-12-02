"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks, siteConfig, socialLinks } from "@/lib/site";
import { clsx } from "@/lib/clsx";
import { Logo } from "@/components/logo";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !menuRef.current) return;

      const focusable = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur-xl">
      <div className="container-shell flex h-[74px] items-center justify-between gap-8">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={clsx(
                "group relative py-2 text-[12px] font-semibold tracking-[-0.01em] transition-colors",
                isActive(link.href) ? "text-ink" : "text-muted hover:text-ink"
              )}
            >
              {link.label}
              <span
                className={clsx(
                  "absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 bg-ink transition-transform duration-300 ease-smooth group-hover:origin-left group-hover:scale-x-100",
                  isActive(link.href) && "origin-left scale-x-100 bg-cobalt"
                )}
              />
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden sm:block">
            <Link href="/contact" className="btn btn-primary !min-h-[42px]">
              Let&apos;s Talk
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
          <button
            ref={triggerRef}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink hover:bg-surface lg:hidden"
            onClick={() => {
              if (open) {
                setOpen(false);
                triggerRef.current?.focus();
              } else {
                setOpen(true);
              }
            }}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={18} strokeWidth={1.7} /> : <Menu size={18} strokeWidth={1.7} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          ref={menuRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="mobile-menu fixed inset-x-0 top-[74px] z-50 h-[calc(100dvh-74px)] overflow-y-auto border-t border-line bg-paper lg:hidden"
        >
          <div className="container-shell flex min-h-full flex-col py-8">
            <div className="flex items-center justify-between">
              <span className="eyebrow">Navigation</span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  setOpen(false);
                  triggerRef.current?.focus();
                }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line"
                aria-label="Close menu"
              >
                <X size={16} strokeWidth={1.7} />
              </button>
            </div>

            <nav className="mt-8 flex flex-col" aria-label="Mobile navigation">
              {navLinks.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="mobile-menu-link flex items-center justify-between border-b border-line py-4 text-[32px] font-medium leading-none tracking-[-0.05em]"
                  style={{ animationDelay: `${0.05 + index * 0.04}s` }}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={20} strokeWidth={1.4} className="text-muted" />
                </Link>
              ))}
            </nav>

            <div className="mt-8">
              <Link href="/contact" className="btn btn-primary w-full">
                Let&apos;s Talk
                <ArrowUpRight size={15} strokeWidth={1.8} />
              </Link>
            </div>

            <div className="mt-auto pt-12">
              <p className="eyebrow">Elsewhere</p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                    className="text-sm font-medium text-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-muted transition-colors hover:text-ink"
                >
                  WhatsApp
                </a>
              </div>
              <p className="mt-6 text-[11px] text-muted">{siteConfig.locationLine}</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
