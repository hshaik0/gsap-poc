import { useRef } from "react";
import { gsap, useGSAP } from "@/gsap/gsap.config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MANIFESTO } from "@/data/content";

/**
 * ============================================================================
 * SECTION 2 — WE EXIST TO FIND A BETTER WAY
 * ----------------------------------------------------------------------------
 * A pinned, scroll-driven narrative. The section pins and the user "scrubs"
 * through a sequence of manifesto phrases that cross-fade and transform, while
 * the backdrop hue and a progress index shift in lockstep. Reduced-motion
 * users get a clean static stack instead.
 * ============================================================================
 */
export function BetterWaySection() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const phrases = MANIFESTO.phrases;

  useGSAP(
    () => {
      if (!root.current || reduced) return;
      const q = gsap.utils.selector(root);
      const items = q<HTMLElement>(".bw-phrase");
      const pin = q<HTMLElement>(".bw-pin")[0];

      gsap.set(items, { opacity: 0, yPercent: 40, filter: "blur(12px)" });
      gsap.set(items[0], { opacity: 1, yPercent: 0, filter: "blur(0px)" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: `+=${phrases.length * 90}%`,
          pin,
          scrub: 0.8,
        },
      });

      items.forEach((item, i) => {
        if (i === 0) return;
        const prev = items[i - 1];
        tl.to(prev, { opacity: 0, yPercent: -40, filter: "blur(12px)", duration: 0.6 })
          .to(item, { opacity: 1, yPercent: 0, filter: "blur(0px)", duration: 0.6 }, "<0.15")
          .to(".bw-index", { innerText: i + 1, snap: { innerText: 1 }, duration: 0.6 }, "<");
      });

      // Closing paragraph rises in at the very end.
      tl.to(".bw-closing", { opacity: 1, y: 0, duration: 0.8 }, ">-0.2");
    },
    { dependencies: [reduced], scope: root },
  );

  // Static, readable fallback for reduced-motion users.
  if (reduced) {
    return (
      <section id="better-way" className="relative bg-ink-soft px-6 py-32">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
          {phrases.map((phrase, i) => (
            <h2 key={i} className="text-display font-medium tracking-tight">
              {phrase}
            </h2>
          ))}
          <p className="mt-6 max-w-2xl text-sm text-bone-dim">{MANIFESTO.closing}</p>
        </div>
      </section>
    );
  }

  return (
    <section ref={root} id="better-way" className="relative bg-ink-soft">
      <div className="bw-pin relative flex h-[100svh] flex-col items-center justify-center overflow-hidden px-6">
        {/* Soft moving backdrop */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-[60vmax] w-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(56,232,255,0.4), transparent 65%)" }}
        />

        <span className="bw-index absolute left-6 top-1/2 font-mono text-xs tracking-[0.3em] text-bone-faint md:left-12">
          1
        </span>
        <span className="absolute right-6 top-1/2 font-mono text-xs tracking-[0.3em] text-bone-faint md:right-12">
          / {phrases.length}
        </span>

        {/* Stacked, cross-fading phrases (grid overlap keeps them centered) */}
        <div className="relative grid max-w-5xl place-items-center text-center">
          {phrases.map((phrase, i) => (
            <h2
              key={i}
              className="bw-phrase text-huge font-medium leading-[1.02] tracking-tight text-balance [grid-area:1/1]"
            >
              {phrase.split(" ").map((w, wi) => (
                <span key={wi} className={w === "invent" || w === "way." ? "text-plasma" : undefined}>
                  {w}{" "}
                </span>
              ))}
            </h2>
          ))}
        </div>

        <p className="bw-closing absolute bottom-[12%] max-w-2xl translate-y-6 px-6 text-center text-sm text-bone-dim opacity-0 md:text-base">
          {MANIFESTO.closing}
        </p>
      </div>
    </section>
  );
}
