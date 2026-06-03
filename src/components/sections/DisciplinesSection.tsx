import { useRef } from "react";
import { gsap, useGSAP } from "@/gsap/gsap.config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { DISCIPLINES, type Discipline } from "@/data/content";
import { cn } from "@/lib/utils";

// Retuned for legibility as text on light/white cards.
const ACCENT: Record<Discipline["accent"], string> = {
  plasma: "#5b3df5",
  cyan: "#0792b0",
  ember: "#e23c16",
  acid: "#6ea000",
};

/**
 * ============================================================================
 * SECTION 3 — STRATEGY · STORYTELLING · DESIGN · TECHNOLOGY
 * ----------------------------------------------------------------------------
 * A pinned, 3D card deck. Cards live in a shared perspective space; scrubbing
 * scroll morphs each discipline forward into focus (translateZ + rotateY →
 * flat) while the previous recedes and blurs. Content reveals sequentially.
 * ============================================================================
 */
export function DisciplinesSection() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (!root.current || reduced) return;
      const q = gsap.utils.selector(root);
      const cards = q<HTMLElement>(".disc-card");
      const pin = q<HTMLElement>(".disc-pin")[0];

      // Stack the deck in depth; first card presented flat.
      gsap.set(cards, { opacity: 0, z: -500, rotationY: 28, yPercent: 8 });
      gsap.set(cards[0], { opacity: 1, z: 0, rotationY: 0, yPercent: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: `+=${DISCIPLINES.length * 100}%`,
          pin,
          scrub: 0.8,
          snap: {
            snapTo: gsap.utils.snap(1 / (DISCIPLINES.length - 1)),
            duration: 0.3,
            ease: "power1.inOut",
          },
        },
      });

      cards.forEach((card, i) => {
        if (i === 0) return;
        const prev = cards[i - 1];
        tl.to(prev, { opacity: 0, z: -260, rotationY: -24, yPercent: -10, filter: "blur(6px)", duration: 1 })
          .to(card, { opacity: 1, z: 0, rotationY: 0, yPercent: 0, filter: "blur(0px)", duration: 1 }, "<0.2")
          .from(card.querySelectorAll(".disc-stagger"), { opacity: 0, y: 30, stagger: 0.08, duration: 0.6 }, "<0.1");
      });
    },
    { dependencies: [reduced], scope: root },
  );

  if (reduced) {
    return (
      <section id="disciplines" className="relative bg-ink px-6 py-32">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {DISCIPLINES.map((d) => (
            <article key={d.index} className="rounded-3xl border border-bone/10 bg-ink-raised p-8">
              <span className="font-mono text-sm tracking-[0.3em]" style={{ color: ACCENT[d.accent] }}>
                {d.index}
              </span>
              <h3 className="mt-4 text-display font-semibold" style={{ color: ACCENT[d.accent] }}>
                {d.title}
              </h3>
              <p className="mt-4 text-bone-dim">{d.body}</p>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1">
                {d.capabilities.map((c) => (
                  <li key={c} className="text-xs uppercase tracking-[0.15em] text-bone-faint">
                    {c}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={root} id="disciplines" className="relative bg-ink">
      <div className="disc-pin relative flex h-[100svh] flex-col items-center justify-center overflow-hidden px-6">
        <div className="pointer-events-none absolute left-6 top-24 z-10 md:left-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-bone-faint">
            What we do
          </p>
          <p className="mt-2 max-w-xs text-sm text-bone-dim">
            Four disciplines that behave like one team — never silos.
          </p>
        </div>

        {/* Perspective stage */}
        <div
          className="relative h-[62vh] w-full max-w-4xl"
          style={{ perspective: "1400px", transformStyle: "preserve-3d" }}
        >
          {DISCIPLINES.map((d) => (
            <article
              key={d.index}
              className={cn(
                "disc-card gpu absolute inset-0 flex flex-col justify-between rounded-3xl border border-bone/10 p-8 md:p-12",
                "bg-gradient-to-br from-ink-raised to-ink-soft shadow-[0_40px_120px_-50px_rgba(21,21,27,0.45)]",
              )}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-3xl opacity-25"
                style={{
                  background: `radial-gradient(120% 80% at 80% 0%, ${ACCENT[d.accent]}55, transparent 60%)`,
                }}
              />
              <div className="relative flex items-start justify-between">
                <span
                  className="disc-stagger font-mono text-sm tracking-[0.3em]"
                  style={{ color: ACCENT[d.accent] }}
                >
                  {d.index}
                </span>
                <span className="disc-stagger font-mono text-[11px] uppercase tracking-[0.3em] text-bone-faint">
                  {d.kicker}
                </span>
              </div>

              <div className="relative">
                <h3
                  className="disc-stagger text-giant font-semibold leading-none tracking-tight"
                  style={{ color: ACCENT[d.accent] }}
                >
                  {d.title}
                </h3>
                <p className="disc-stagger mt-6 max-w-xl text-base text-bone-dim md:text-lg">
                  {d.body}
                </p>
                <ul className="disc-stagger mt-8 flex flex-wrap gap-x-6 gap-y-2">
                  {d.capabilities.map((c) => (
                    <li
                      key={c}
                      className="text-xs uppercase tracking-[0.15em] text-bone-dim before:mr-2 before:text-bone-faint before:content-['—']"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
