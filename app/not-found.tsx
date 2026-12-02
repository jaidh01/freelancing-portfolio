import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found — Jai Dhingra",
  robots: { index: false, follow: false }
};

export default function NotFound() {
  return (
    <section className="container-shell flex min-h-[70vh] items-center py-20">
      <div className="grid w-full gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow">404 / Page not found</p>
          <h1 className="mt-6 text-[clamp(4rem,12vw,9rem)] font-display leading-[0.9]">
            Wrong
            <br />
            <span className="font-editorial-italic text-cobalt">turn.</span>
          </h1>
        </div>
        <div className="self-end lg:pb-5">
          <p className="max-w-[420px] text-[14px] leading-relaxed text-muted">
            The page you are looking for does not exist, or it may have moved. The work and
            services are still in the right place.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-primary">
              Back home
              <ArrowUpRight size={15} strokeWidth={1.8} />
            </Link>
            <Link href="/work" className="btn btn-outline">
              View work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
