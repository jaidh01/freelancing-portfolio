import Image from "next/image";
import { clsx } from "@/lib/clsx";
import type { Project } from "@/lib/projects";

type ProjectCoverProps = {
  project: Project;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

function GridLines({ light = false }: { light?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div
        className={clsx(
          "absolute inset-y-0 left-[20%] w-px",
          light ? "bg-white/10" : "bg-black/[0.06]"
        )}
      />
      <div
        className={clsx(
          "absolute inset-y-0 right-[20%] w-px",
          light ? "bg-white/10" : "bg-black/[0.06]"
        )}
      />
      <div
        className={clsx(
          "absolute inset-x-0 top-[30%] h-px",
          light ? "bg-white/10" : "bg-black/[0.06]"
        )}
      />
      <div
        className={clsx(
          "absolute inset-x-0 bottom-[30%] h-px",
          light ? "bg-white/10" : "bg-black/[0.06]"
        )}
      />
    </div>
  );
}

function YojeCover({ priority, sizes }: Pick<ProjectCoverProps, "priority" | "sizes">) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#111614] text-[#F4F0E7]">
      <div className="absolute inset-y-0 right-0 w-[58%] overflow-hidden">
        <Image
          src="/images/projects/yoje-sample.webp"
          alt=""
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-[50%_18%] saturate-[0.55]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#111614_0%,rgba(17,22,20,0.38)_34%,rgba(17,22,20,0.08)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(17,22,20,0.7)_0%,transparent_42%)]" />
      </div>

      <div className="absolute inset-0 flex flex-col p-[5.5%]">
        <div className="flex items-center justify-between text-[8px] font-semibold uppercase tracking-[0.18em] text-white/65">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8EA0FF]" />
            Pose study / 01
          </span>
          <span>Computer vision</span>
        </div>

        <div className="mt-auto max-w-[55%]">
          <p className="text-[9px] font-semibold uppercase tracking-[0.19em] text-white/60">
            AI movement companion
          </p>
          <p className="mt-3 font-display text-[clamp(2.2rem,6.2vw,5.2rem)] leading-[0.88]">
            Yoje
            <span className="font-editorial-italic ml-1 inline-block text-[0.5em] text-[#A7B4FF]">
              / align
            </span>
          </p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {["Pose tracking", "Live feedback"].map((label) => (
              <span
                key={label}
                className="rounded-full border border-white/15 px-2 py-1 text-[6.5px] font-semibold uppercase tracking-[0.08em] text-white/65"
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-[7%] flex items-end justify-between border-t border-white/15 pt-3">
          <p className="text-[7px] uppercase tracking-[0.14em] text-white/60">
            Project sample frame
          </p>
          <p className="text-[7px] uppercase tracking-[0.14em] text-white/60">
            OpenCV / MediaPipe
          </p>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-[17%] h-px bg-[#9BACFF]/40 scan-line" />
      <div className="pointer-events-none absolute right-[6%] top-[12%] h-10 w-10 rounded-full border border-white/25">
        <span className="absolute left-1/2 top-1/2 h-px w-2 -translate-x-1/2 -translate-y-1/2 bg-white/50" />
        <span className="absolute left-1/2 top-1/2 h-2 w-px -translate-x-1/2 -translate-y-1/2 bg-white/50" />
      </div>
    </div>
  );
}

function DanceCover() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#1E3FD3] text-[#F3EFE7]">
      <GridLines light />
      <div className="absolute -right-[10%] top-[10%] h-[80%] w-[58%] rounded-full border border-white/15" />
      <div className="absolute -right-[5%] top-[18%] h-[62%] w-[45%] rounded-full border border-white/10" />

      <svg
        viewBox="0 0 620 500"
        className="absolute bottom-0 right-[-4%] h-[92%] w-[68%] opacity-90"
        fill="none"
        aria-hidden="true"
      >
        <g opacity="0.18" stroke="#F3EFE7" strokeWidth="2">
          <circle cx="350" cy="108" r="20" />
          <path d="M346 130C338 179 340 217 352 250C366 288 371 333 350 386" />
          <path d="M344 153C303 145 267 117 236 80" />
          <path d="M351 157C390 133 426 105 455 62" />
          <path d="M352 250C396 277 431 320 444 383" />
          <path d="M349 249C316 280 285 314 251 338" />
        </g>
        <g
          transform="translate(30 14)"
          opacity="0.38"
          stroke="#F3EFE7"
          strokeWidth="2"
        >
          <circle cx="350" cy="108" r="20" />
          <path d="M346 130C338 179 340 217 352 250C366 288 371 333 350 386" />
          <path d="M344 153C303 145 267 117 236 80" />
          <path d="M351 157C390 133 426 105 455 62" />
          <path d="M352 250C396 277 431 320 444 383" />
          <path d="M349 249C316 280 285 314 251 338" />
        </g>
        <g stroke="#F3EFE7" strokeWidth="2.2">
          <circle cx="350" cy="108" r="20" fill="#1E3FD3" />
          <path d="M346 130C338 179 340 217 352 250C366 288 371 333 350 386" />
          <path d="M344 153C303 145 267 117 236 80" />
          <path d="M351 157C390 133 426 105 455 62" />
          <path d="M352 250C396 277 431 320 444 383" />
          <path d="M349 249C316 280 285 314 251 338" />
        </g>
        <g fill="#F2A17E">
          <circle cx="350" cy="108" r="4.3" />
          <circle cx="346" cy="130" r="4" />
          <circle cx="344" cy="153" r="4" />
          <circle cx="351" cy="157" r="4" />
          <circle cx="352" cy="250" r="4" />
          <circle cx="349" cy="249" r="4" />
          <circle cx="350" cy="386" r="4" />
          <circle cx="236" cy="80" r="4" />
          <circle cx="455" cy="62" r="4" />
          <circle cx="444" cy="383" r="4" />
          <circle cx="251" cy="338" r="4" />
        </g>
        <path d="M236 80L344 153" stroke="#F2A17E" strokeDasharray="3 5" opacity="0.55" />
        <path d="M455 62L351 157" stroke="#F2A17E" strokeDasharray="3 5" opacity="0.55" />
        <text x="189" y="70" fill="#F3EFE7" fontSize="8" letterSpacing="1.5" opacity="0.5">
          ARM / 01
        </text>
        <text x="468" y="54" fill="#F3EFE7" fontSize="8" letterSpacing="1.5" opacity="0.5">
          ARM / 02
        </text>
      </svg>

      <div className="absolute inset-0 flex flex-col p-[5.5%]">
        <div className="flex items-center justify-between text-[8px] font-semibold uppercase tracking-[0.18em] text-white/80">
          <span>Motion study / 02</span>
          <span>Pose comparison</span>
        </div>
        <div className="mt-auto max-w-[58%]">
          <p className="text-[8px] font-semibold uppercase tracking-[0.18em] text-white/80">
            Sequence over still frame
          </p>
          <p className="mt-2 font-display text-[clamp(2rem,5.4vw,4.7rem)] leading-[0.88]">
            Movement,
            <br />
            <span className="font-editorial-italic text-[#F2C3AE]">measured.</span>
          </p>
        </div>
        <div className="mt-[7%] flex items-center justify-between border-t border-white/20 pt-3 text-[7px] font-medium uppercase tracking-[0.12em] text-white/80">
          <span>Pose extraction</span>
          <span>Timing comparison</span>
          <span>Feedback</span>
        </div>
      </div>
    </div>
  );
}

function MedicalCover() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#DDE7DE] text-[#152019]">
      <GridLines />
      <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-[#152019]/10" />
      <div className="absolute -right-8 -top-12 h-48 w-48 rounded-full border border-[#152019]/10" />
      <div className="relative flex h-full flex-col p-[5.5%]">
        <div className="flex items-center justify-between text-[8px] font-semibold uppercase tracking-[0.16em] text-[#152019]/70">
          <span>Document intelligence / 03</span>
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-[#D5653D]" />
            Proof of concept
          </span>
        </div>

        <div className="mt-[5%] grid min-h-0 flex-1 grid-cols-[0.34fr_0.66fr] gap-[3%]">
          <div className="flex flex-col rounded-t-[8px] border border-black/10 bg-white/45 p-[7%]">
            <p className="text-[6px] font-bold uppercase tracking-[0.13em] text-black/60">Demo record</p>
            <div className="mt-3 space-y-1.5">
              <div className="h-1.5 w-4/5 rounded-full bg-black/15" />
              <div className="h-1.5 w-3/5 rounded-full bg-black/10" />
            </div>
            <div className="mt-4 space-y-1">
              <div className="h-1 w-full rounded-full bg-black/[0.07]" />
              <div className="h-1 w-5/6 rounded-full bg-black/[0.07]" />
              <div className="h-1 w-2/3 rounded-full bg-black/[0.07]" />
            </div>
            <div className="mt-auto rounded-md border border-black/10 p-2">
              <p className="text-[5.5px] uppercase tracking-[0.1em] text-black/60">Source mode</p>
              <p className="mt-1 text-[7px] font-semibold">Nephrology references</p>
            </div>
          </div>

          <div className="flex min-h-0 flex-col rounded-t-[10px] border border-black/10 bg-[#FCFAF6] shadow-[0_22px_40px_-36px_rgba(18,19,17,0.35)]">
            <div className="flex items-center justify-between border-b border-black/10 px-[4%] py-[3%]">
              <div className="flex items-center gap-1.5">
                <span className="grid h-5 w-5 place-items-center rounded-md bg-[#152019] text-[7px] font-bold text-white">
                  AI
                </span>
                <div>
                  <p className="text-[7px] font-bold leading-tight">Post-discharge assistant</p>
                  <p className="text-[5.5px] text-black/60">Multi-agent RAG prototype</p>
                </div>
              </div>
              <span className="rounded-full border border-black/10 px-2 py-1 text-[5px] font-semibold uppercase tracking-[0.08em] text-black/60">
                Educational
              </span>
            </div>

            <div className="flex flex-1 flex-col p-[4.5%]">
              <div className="ml-auto max-w-[83%] rounded-lg rounded-tr-none bg-[#E8E3D9] px-3 py-2">
                <p className="text-[7px] leading-relaxed">
                  What should I pay attention to after discharge?
                </p>
              </div>
              <div className="mt-3 max-w-[92%]">
                <div className="flex items-center gap-1.5">
                  <span className="h-1 w-1 rounded-full bg-[#2146E8]" />
                  <p className="text-[5.5px] font-bold uppercase tracking-[0.12em] text-[#2146E8]">
                    Clinical agent
                  </p>
                </div>
                <div className="mt-2 space-y-1.5">
                  <div className="h-1.5 w-full rounded-full bg-black/10" />
                  <div className="h-1.5 w-[92%] rounded-full bg-black/10" />
                  <div className="h-1.5 w-[74%] rounded-full bg-black/10" />
                </div>
                <div className="mt-3 flex flex-wrap gap-1">
                  <span className="rounded-full border border-[#2146E8]/20 bg-[#2146E8]/[0.06] px-2 py-1 text-[5.5px] font-medium text-[#2146E8]">
                    Source 01
                  </span>
                  <span className="rounded-full border border-[#2146E8]/20 bg-[#2146E8]/[0.06] px-2 py-1 text-[5.5px] font-medium text-[#2146E8]">
                    Source 02
                  </span>
                </div>
              </div>
              <div className="mt-auto flex items-center gap-2 rounded-full border border-black/10 bg-white p-1.5">
                <span className="pl-2 text-[6px] text-black/60">Ask about the discharge notes…</span>
                <span className="ml-auto grid h-5 w-5 place-items-center rounded-full bg-[#152019] text-[8px] text-white">
                  ↑
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-[3%] flex items-center justify-between text-[7px] uppercase tracking-[0.12em] text-[#152019]/70">
          <span>LangGraph / FastAPI / FAISS</span>
          <span>Interface study</span>
        </div>
      </div>
    </div>
  );
}

function CallCover() {
  const bars = [18, 34, 56, 42, 72, 58, 88, 46, 68, 38, 60, 28, 44, 20];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#D5653D] text-[#171713]">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.12),transparent_42%)]" />
      <div className="absolute left-1/2 top-[47%] h-[95%] w-[95%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/15" />
      <div className="absolute left-1/2 top-[47%] h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/15" />
      <div className="absolute left-1/2 top-[47%] h-[49%] w-[49%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/20" />

      <div className="relative flex h-full flex-col p-[5.5%]">
        <div className="flex items-center justify-between text-[8px] font-semibold uppercase tracking-[0.16em] text-black/50">
          <span>Voice interface / 04</span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#171713] animate-pulse" />
            Listening
          </span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center">
          <div className="flex h-[21%] min-h-[44px] items-center gap-[3px]">
            {bars.map((height, index) => (
              <span
                key={index}
                className="wave-bar w-[2px] rounded-full bg-[#171713]/75"
                style={{
                  height: `${height}%`,
                  animationDelay: `${index * 0.07}s`,
                  animationDuration: `${0.8 + (index % 5) * 0.14}s`
                }}
              />
            ))}
          </div>
          <p className="mt-5 text-center font-display text-[clamp(1.7rem,4.4vw,3.8rem)] leading-[0.95]">
            Say it.
            <br />
            <span className="font-editorial-italic">Hear it back.</span>
          </p>
          <p className="mt-3 max-w-[300px] text-center text-[7px] font-medium uppercase tracking-[0.14em] text-black/45">
            Speech to text · Phi-3 Mini · Spoken response
          </p>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-black/15 bg-[#F3EFE7]/80 px-[3%] py-[2.5%]">
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-[#171713] text-[8px] text-[#F3EFE7]">
              AI
            </span>
            <div>
              <p className="text-[6.5px] font-semibold">Voice assistant</p>
              <p className="text-[5.5px] text-black/45">Web Speech API + Ollama</p>
            </div>
          </div>
          <span className="rounded-full border border-black/20 px-2 py-1 text-[5.5px] font-semibold uppercase tracking-[0.08em]">
            Text fallback
          </span>
        </div>
      </div>
    </div>
  );
}

function PortfolioCover() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#EAE4D8] text-[#121311]">
      <GridLines />
      <div className="absolute -right-[8%] -top-[34%] h-[78%] w-[42%] rounded-full bg-[#2146E8]" />
      <div className="absolute right-[6%] top-[18%] font-editorial-italic text-[clamp(3rem,9vw,7rem)] leading-none text-white/80">
        JD
      </div>

      <div className="relative flex h-full flex-col p-[5.5%]">
        <div className="flex items-center justify-between text-[8px] font-semibold uppercase tracking-[0.16em] text-black/65">
          <span>Web development / 05</span>
          <span className="text-white/85">2026</span>
        </div>

        <div className="mt-[5%] flex flex-1 flex-col overflow-hidden rounded-t-[10px] border border-black/10 bg-[#F3EFE7] shadow-[0_24px_44px_-38px_rgba(18,19,17,0.45)]">
          <div className="flex items-center gap-2 border-b border-black/10 px-3 py-2">
            <div className="flex gap-1">
              <span className="h-1 w-1 rounded-full bg-black/25" />
              <span className="h-1 w-1 rounded-full bg-black/20" />
              <span className="h-1 w-1 rounded-full bg-black/15" />
            </div>
            <span className="mx-auto rounded-full border border-black/10 px-5 py-0.5 text-[5px] text-black/65">
              jaidhingra
            </span>
            <span className="text-[5px] font-semibold uppercase tracking-[0.08em] text-black/65">
              Start a project ↗
            </span>
          </div>
          <div className="relative flex-1 px-[5%] py-[5%]">
            <div className="flex items-center justify-between text-[5.5px] font-semibold uppercase tracking-[0.1em] text-black/65">
              <span>Jai Dhingra</span>
              <span>Services / Work / About</span>
            </div>
            <p className="mt-[6%] max-w-[86%] font-display text-[clamp(1.5rem,4.5vw,3.7rem)] leading-[0.9]">
              Digital products,{" "}
              <span className="font-editorial-italic text-[#2146E8]">built to work.</span>
            </p>
            <div className="mt-[6%] flex items-center gap-1.5">
              <span className="rounded-full bg-black px-2 py-1 text-[5px] font-semibold text-white">
                View work ↗
              </span>
              <span className="rounded-full border border-black/15 px-2 py-1 text-[5px] font-medium text-black/55">
                Start a project
              </span>
            </div>
            <div className="absolute bottom-0 right-0 h-[38%] w-[43%] rounded-tl-[8px] bg-[#121311] p-[4%] text-white">
              <p className="text-[5px] uppercase tracking-[0.12em] text-white/60">Selected work</p>
              <p className="mt-1 font-editorial-italic text-[clamp(0.9rem,2vw,1.6rem)] leading-none">
                Yoje
              </p>
              <div className="mt-2 h-px w-full bg-white/15" />
              <p className="mt-[6%] text-[5px] uppercase tracking-[0.12em] text-white/60">
                AI / computer vision
              </p>
            </div>
          </div>
        </div>
        <div className="mt-[3%] flex justify-between text-[7px] uppercase tracking-[0.12em] text-black/65">
          <span>Next.js / TypeScript / Tailwind</span>
          <span>Interface study</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectCover({ project, className, priority = false, sizes = "(min-width: 1024px) 50vw, 100vw" }: ProjectCoverProps) {
  return (
    <div
      className={clsx("project-visual relative h-full w-full overflow-hidden", className)}
      role="img"
      aria-label={project.cover.alt}
    >
      {project.cover.variant === "yoje" && <YojeCover priority={priority} sizes={sizes} />}
      {project.cover.variant === "dance" && <DanceCover />}
      {project.cover.variant === "medical" && <MedicalCover />}
      {project.cover.variant === "call" && <CallCover />}
      {project.cover.variant === "portfolio" && <PortfolioCover />}
    </div>
  );
}
