import { ArrowUpRight } from "lucide-react";
import { ProjectCover } from "@/components/project-cover";
import { getProject } from "@/lib/projects";

export function HeroComposition() {
  const yoje = getProject("yoje")!;

  return (
    <div
      className="hero-visual relative mx-auto w-full max-w-[560px] pb-12 lg:pb-0"
      role="img"
      aria-label="A composition of project interfaces, including the Yoje computer vision project and a multi-agent document assistant"
    >
      <div
        className="pointer-events-none absolute right-0 top-[2%] h-[58%] w-[64%] rounded-full bg-cobalt"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[5%] top-[16%] h-[45%] w-[49%] rounded-full border border-white/25"
        aria-hidden="true"
      />

      <p
        className="absolute -left-7 top-[45%] hidden origin-center -rotate-90 text-[8px] font-bold uppercase tracking-[0.22em] text-muted xl:block"
        aria-hidden="true"
      >
        Development / AI / Digital products
      </p>

      <div className="relative z-10 ml-0 w-[92%] rounded-[17px] border border-line bg-surface p-[9px] shadow-[0_38px_90px_-44px_rgba(18,19,17,0.42)] sm:-rotate-[1.3deg]">
        <div className="flex items-center justify-between px-1 pb-2">
          <div className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C7C0B3]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#C7C0B3]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#C7C0B3]" />
          </div>
          <span className="text-[6.5px] font-bold uppercase tracking-[0.14em] text-muted">
            Selected project / 01
          </span>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[10px]">
          <ProjectCover project={yoje} priority sizes="(min-width: 1024px) 500px, 85vw" />
        </div>
        <div className="flex items-center justify-between gap-3 px-1 pb-1 pt-3">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-full border border-line text-[9px] font-bold">
              01
            </span>
            <div>
              <p className="text-[10px] font-bold tracking-[-0.02em]">Yoje</p>
              <p className="text-[7px] font-medium uppercase tracking-[0.1em] text-muted">
                Yoga pose detection
              </p>
            </div>
          </div>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-surface">
            <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
          </span>
        </div>
      </div>

      <div className="absolute -right-2 bottom-0 z-20 w-[51%] rotate-[2.2deg] rounded-[13px] border border-[#BBC9BA] bg-[#DDE7DE] p-3.5 text-ink shadow-[0_28px_60px_-30px_rgba(18,19,17,0.4)] sm:right-[-4%] sm:bottom-[3%]">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[6.5px] font-bold uppercase tracking-[0.13em] text-ink/70">
            <span className="h-1 w-1 rounded-full bg-clay" />
            Document AI
          </span>
          <span className="text-[6px] font-semibold uppercase tracking-[0.1em] text-ink/65">03</span>
        </div>
        <p className="mt-3 text-[15px] font-semibold leading-[1.1] tracking-[-0.04em]">
          Ask the sources.
          <br />
          <span className="font-editorial-italic text-[1.12em] text-ink/70">Show the evidence.</span>
        </p>
        <div className="mt-3 flex gap-1">
          <span className="rounded-full border border-ink/15 px-2 py-1 text-[5.5px] font-semibold uppercase tracking-[0.08em]">
            RAG
          </span>
          <span className="rounded-full border border-ink/15 px-2 py-1 text-[5.5px] font-semibold uppercase tracking-[0.08em]">
            Citations
          </span>
        </div>
      </div>

      <div
        className="absolute -left-3 bottom-[8%] z-20 hidden h-[78px] w-[78px] rounded-full border border-line bg-paper p-1 shadow-sm sm:block"
        aria-hidden="true"
      >
        <svg viewBox="0 0 100 100" className="orbit h-full w-full">
          <defs>
            <path
              id="hero-orbit-path"
              d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
            />
          </defs>
          <text fill="#121311" fontSize="7.3" fontWeight="600" letterSpacing="2.05">
            <textPath href="#hero-orbit-path">
              BUILD · LAUNCH · SUPPORT · BUILD · LAUNCH ·
            </textPath>
          </text>
          <path
            d="M50 36v28M36 50h28"
            stroke="#2146E8"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="absolute left-[4%] top-[-18px] z-20 flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5 shadow-sm sm:left-auto sm:right-[12%] sm:top-[-24px]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#3E7A4C]" />
        <span className="text-[7px] font-bold uppercase tracking-[0.12em] text-muted">
          Jaipur, India
        </span>
      </div>
    </div>
  );
}
