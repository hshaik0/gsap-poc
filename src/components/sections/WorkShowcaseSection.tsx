import { useRef } from "react";
import { gsap, useGSAP } from "@/gsap/gsap.config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { WORK } from "@/data/content";

/**
 * ============================================================================
 * SECTION 4 — WORK SHOWCASE
 * ----------------------------------------------------------------------------
 * A pinned, horizontally-scrolling gallery. Vertical scroll is translated into
 * horizontal travel of a full-bleed panel track (scrub), with snap points that
 * settle on each project. Inner media parallaxes against the horizontal tween
 * via `containerAnimation`. Reduced-motion → a vertical stacked list.
 * ============================================================================
 */
export function WorkShowcaseSection() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const panelCount = WORK.length + 1; // intro panel + projects

  useGSAP(
    () => {
      if (!root.current || reduced) return;
      const q = gsap.utils.selector(root);
      const track = q<HTMLElement>(".work-track")[0];
      if (!track) return;

      // matchMedia: horizontal pin/scrub/snap only on desktop pointers. On
      // mobile the markup stacks vertically (see responsive classes) and we
      // skip the heavy containerAnimation parallax entirely. GSAP auto-reverts
      // these on resize across breakpoints.
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const getScrollAmount = () => track.scrollWidth - window.innerWidth;

        const horizontal = gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${getScrollAmount()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            snap: {
              snapTo: 1 / (panelCount - 1),
              duration: { min: 0.2, max: 0.5 },
              ease: "power1.inOut",
            },
          },
        });

        // Parallax inner media + ghost name against the horizontal motion.
        q<HTMLElement>(".work-media").forEach((media) => {
          gsap.fromTo(
            media,
            { xPercent: -12 },
            {
              xPercent: 12,
              ease: "none",
              scrollTrigger: {
                trigger: media,
                containerAnimation: horizontal,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });

        q<HTMLElement>(".work-ghost").forEach((ghost) => {
          gsap.fromTo(
            ghost,
            { xPercent: 30 },
            {
              xPercent: -30,
              ease: "none",
              scrollTrigger: {
                trigger: ghost.parentElement!,
                containerAnimation: horizontal,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });
      });
    },
    { dependencies: [reduced], scope: root },
  );

  // ---- Reduced-motion: simple vertical list -----------------------------
  if (reduced) {
    return (
      <section id="work" className="relative bg-ink px-6 py-32">
        <p className="mb-12 font-mono text-[11px] uppercase tracking-[0.4em] text-cyan">
          Selected work
        </p>
        <div className="mx-auto grid max-w-5xl gap-8">
          {WORK.map((w) => (
            <article key={w.id} className="rounded-3xl border border-bone/10 bg-ink-raised p-8">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-bone-faint">{w.client}</p>
              <h3 className="mt-3 text-display font-semibold">{w.title}</h3>
              <p className="mt-4 text-bone-dim">{w.blurb}</p>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={root} id="work" className="relative overflow-hidden bg-ink">
      <div className="work-track flex flex-col md:h-[100svh] md:flex-row md:flex-nowrap">
        {/* Intro panel */}
        <div className="relative flex w-full flex-shrink-0 flex-col justify-center px-8 py-24 md:h-full md:w-screen md:py-0 md:px-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-cyan">
            Selected work — scroll →
          </p>
          <h2 className="mt-6 max-w-2xl text-giant font-semibold leading-[0.9] tracking-tight">
            Work that <span className="text-plasma">moves</span> the world forward.
          </h2>
          <p className="mt-8 max-w-md text-bone-dim">
            A horizontal cut through industry-changing work for some of the planet's most
            ambitious brands.
          </p>
        </div>

        {/* Project panels */}
        {WORK.map((w, i) => (
          <article
            key={w.id}
            className="relative flex w-full flex-shrink-0 items-center justify-center overflow-hidden px-6 py-20 md:h-full md:w-screen md:py-0 md:px-16"
          >
            {/* Ghost client name drifting in the background */}
            <span
              aria-hidden="true"
              data-skew
              className="work-ghost pointer-events-none absolute select-none whitespace-nowrap text-mega font-bold uppercase tracking-tighter text-transparent gpu"
              style={{ WebkitTextStroke: "1px rgba(21,21,27,0.06)" }}
            >
              {w.client}
            </span>

            <div className="relative grid w-full max-w-5xl items-center gap-10 md:grid-cols-2">
              {/* Media treatment */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-bone/10 md:aspect-square">
                <div
                  className="work-media absolute inset-[-12%] gpu"
                  style={{
                    background: `linear-gradient(135deg, ${w.gradient[0]}, ${w.gradient[1]})`,
                  }}
                />
                <div className="absolute inset-0 grain opacity-[0.12] mix-blend-overlay" />
                <div className="absolute inset-0 flex items-end justify-between p-6">
                  <span className="text-7xl font-bold leading-none text-[#0b0b0f]/80 md:text-8xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full border border-[#0b0b0f]/30 bg-[#0b0b0f]/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#0b0b0f] backdrop-blur-sm">
                    {w.client}
                  </span>
                </div>
              </div>

              {/* Copy */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-bone-faint">
                  {w.discipline}
                </p>
                <h3 className="mt-4 text-huge font-semibold leading-[0.95] tracking-tight">
                  {w.title}
                </h3>
                <p className="mt-6 max-w-md text-bone-dim">{w.blurb}</p>
                <div className="mt-8 flex items-baseline gap-3">
                  <span
                    className="text-5xl font-bold"
                    style={{ color: w.gradient[0] }}
                  >
                    {w.metric}
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] text-bone-faint">
                    {w.metricLabel}
                  </span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
