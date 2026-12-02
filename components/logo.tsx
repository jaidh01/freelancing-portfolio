import Link from "next/link";
import { clsx } from "@/lib/clsx";

type LogoProps = {
  className?: string;
  light?: boolean;
  compact?: boolean;
};

export function Logo({ className, light = false, compact = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={clsx("group inline-flex items-center gap-3", className)}
    >
      <span
        className={clsx(
          "relative grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-[9px] transition-transform duration-500 ease-smooth group-hover:-rotate-3",
          light ? "bg-surface text-ink" : "bg-cobalt text-white"
        )}
        aria-hidden="true"
      >
        <span className="font-editorial -mt-0.5 text-[23px] italic leading-none">J</span>
        <span
          className={clsx(
            "absolute right-1.5 top-1.5 h-1 w-1 rounded-full",
            light ? "bg-cobalt" : "bg-white/80"
          )}
        />
      </span>
      <span className="flex min-w-0 flex-col">
        <span
          className={clsx(
            "text-[15px] font-semibold leading-none tracking-[-0.035em] whitespace-nowrap",
            light ? "text-surface" : "text-ink"
          )}
        >
          Jai Dhingra
        </span>
        {!compact && (
          <span
            className={clsx(
              "mt-[6px] whitespace-nowrap text-[7.5px] font-semibold uppercase leading-none tracking-[0.15em]",
              light ? "text-surface/50" : "text-muted"
            )}
          >
            Digital product developer
          </span>
        )}
      </span>
    </Link>
  );
}
