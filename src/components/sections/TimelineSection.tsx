import { useRef } from "react";
import { gsap, useGSAP } from "@/gsap/gsap.config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { TIMELINE, type Milestone } from "@/data/content";
import { cn } from "@/lib/utils";

// Retuned to read on the light timeline surface; communicates the shift from
// muted "origin" gray to a vivid, intelligent-age lime.
const ERA_COLOR: Record<Milestone["era"], string> = {
  origin: "#8e8a80",
  scale: "#0792b0",
  transform: "#5b3df5",
  intelligence: "#6ea000",
};

const ERA_LABEL: Record<Milestone["era"], string> = {
  origin: "Origin",
  scale: "Global Scale",
  transform: "Transformation",
  intelligence: "Intelligence Age",
};

/**
 * ============================================================================
 * SECTION 5 — EVOLUTION TIMELINE
 * ----------------------------------------------------------------------------
 * A pinned, fullscreen, scroll-controlled history. Each milestone expands into
 * focus as the user scrubs; a vertical progress rail fills, an "innovation
 * capacity" bar grows (animated data-viz), and the era color shifts from muted
 * origin → acid-bright intelligence age. Communicates the transformation from
 * a traditional shop to an AI-enabled innovation company.
 * ============================================================================
 */
export function TimelineSection() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const steps = TIMELINE.length;

  useGSAP(
    () => {
      if (!root.current || reduced) return;
      const q = gsap.utils.selector(root);
      const stepEls = q<HTMLElement>(".tl-step");
      const dots = q<HTMLElement>(".tl-dot");
      const pin = q<HTMLElement>(".tl-pin")[0];

      gsap.set(stepEls, { opacity: 0, yPercent: 30 });
      gsap.set(stepEls[0], { opacity: 1, yPercent: 0 });
      gsap.set(dots[0], { backgroundColor: ERA_COLOR[TIMELINE[0].era], scale: 1.6 });

      // Vertical rail draws itself (DrawSVG) in time with raw scroll progress.
      gsap.fromTo(
        ".tl-draw",
        { drawSVG: "0%" },
        {
          drawSVG: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: `+=${steps * 100}%`,
            scrub: true,
          },
        },
      );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: `+=${steps * 100}%`,
          pin,
          scrub: 0.8,
          snap: {
            snapTo: gsap.utils.snap(1 / (steps - 1)),
            duration: 0.3,
            ease: "power1.inOut",
          },
        },
      });

      stepEls.forEach((step, i) => {
        if (i === 0) {
          // animate the data-viz bar for first step on enter
          tl.fromTo(".tl-capacity", { width: "0%" }, { width: `${(1 / steps) * 100}%`, duration: 0.5 }, 0);
          return;
        }
        const prev = stepEls[i - 1];
        tl.to(prev, { opacity: 0, yPercent: -30, duration: 0.6 })
          .to(step, { opacity: 1, yPercent: 0, duration: 0.6 }, "<0.1")
          .to(".tl-capacity", {
            width: `${((i + 1) / steps) * 100}%`,
            backgroundColor: ERA_COLOR[TIMELINE[i].era],
            duration: 0.6,
          }, "<")
          .to(dots[i], { backgroundColor: ERA_COLOR[TIMELINE[i].era], scale: 1.6, duration: 0.4 }, "<")
          .to(dots[i - 1], { scale: 1, duration: 0.4 }, "<")
          .to(".tl-bg", { background: bgFor(TIMELINE[i].era), duration: 0.6 }, "<");
      });
    },
    { dependencies: [reduced], scope: root },
  );

  // ---- Reduced-motion: vertical timeline list ---------------------------
  if (reduced) {
    return (
      <section id="timeline" className="relative bg-ink-soft px-6 py-32">
        <p className="mb-12 font-mono text-[11px] uppercase tracking-[0.4em] text-cyan">
          Evolution — since 2001
        </p>
        <ol className="mx-auto max-w-3xl border-l border-bone/15 pl-8">
          {TIMELINE.map((m) => (
            <li key={m.year} className="mb-12">
              <span className="font-mono text-sm" style={{ color: ERA_COLOR[m.era] }}>
                {m.year}
              </span>
              <h3 className="mt-2 text-display font-semibold">{m.title}</h3>
              <p className="mt-3 text-bone-dim">{m.body}</p>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section ref={root} id="timeline" className="relative bg-ink-soft">
      <div className="tl-pin relative flex h-[100svh] flex-col justify-center overflow-hidden px-8 md:px-24">
        <div
          className="tl-bg absolute inset-0 -z-10 opacity-60"
          style={{ background: bgFor(TIMELINE[0].era) }}
        />

        <p className="absolute left-8 top-20 font-mono text-[11px] uppercase tracking-[0.4em] text-bone-faint md:left-24">
          Evolution
        </p>

        {/* Vertical progress rail — stroke-drawn with DrawSVG */}
        <svg
          aria-hidden="true"
          className="absolute left-8 top-1/2 hidden h-56 w-2 -translate-y-1/2 overflow-visible md:block"
          viewBox="0 0 4 224"
          preserveAspectRatio="none"
          fill="none"
        >
          <line x1="2" y1="0" x2="2" y2="224" stroke="rgba(21,21,27,0.15)" strokeWidth="1.5" />
          <line
            className="tl-draw"
            x1="2"
            y1="0"
            x2="2"
            y2="224"
            stroke="#5b3df5"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        {/* Stacked milestone steps */}
        <div className="relative mx-auto grid w-full max-w-4xl">
          {TIMELINE.map((m) => (
            <div key={m.year} className="tl-step w-full [grid-area:1/1]">
              <span
                className="font-mono text-xs uppercase tracking-[0.3em]"
                style={{ color: ERA_COLOR[m.era] }}
              >
                {ERA_LABEL[m.era]}
              </span>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-8 gap-y-2">
                <span className="text-giant font-bold leading-none tracking-tighter">
                  {m.year}
                </span>
                <h3 className="text-display font-semibold tracking-tight">{m.title}</h3>
              </div>
              <p className="mt-6 max-w-xl text-base text-bone-dim md:text-lg">{m.body}</p>
            </div>
          ))}
        </div>

        {/* Animated data-viz: innovation capacity + node rail */}
        <div className="absolute inset-x-8 bottom-20 md:inset-x-24">
          <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-bone-faint">
            <span>Innovation capacity</span>
            <span>Traditional → AI-enabled</span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-bone/10">
            <div className="tl-capacity h-full w-0 rounded-full bg-bone-faint" />
          </div>
          <div className="mt-6 flex items-center justify-between">
            {TIMELINE.map((m) => (
              <div key={m.year} className="flex flex-col items-center gap-2">
                <span
                  className={cn("tl-dot h-2.5 w-2.5 rounded-full bg-bone/25 gpu")}
                />
                <span className="font-mono text-[9px] tracking-[0.15em] text-bone-faint">
                  {m.year}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Era-tinted radial backdrop used for the cross-fading background. */
function bgFor(era: Milestone["era"]): string {
  const c = ERA_COLOR[era];
  return `radial-gradient(120% 90% at 80% 20%, ${c}22, transparent 60%)`;
}
