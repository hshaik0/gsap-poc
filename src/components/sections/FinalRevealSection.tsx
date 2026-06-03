import { useRef } from "react";
import { gsap, useGSAP } from "@/gsap/gsap.config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { AmbientField } from "@/components/ui/AmbientField";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { FINAL, BRAND } from "@/data/content";

/**
 * ============================================================================
 * SECTION 7 — FINAL REVEAL
 * ----------------------------------------------------------------------------
 * The memorable close. The core message — WE EXIST TO FIND A BETTER WAY —
 * arrives as massive, word-by-word kinetic type that scales up on scrub, then
 * resolves into a signoff, CTA and footer. A last ambient breath of light.
 * ============================================================================
 */
export function FinalRevealSection() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const words = FINAL.line.toUpperCase().split(" ");

  useGSAP(
    () => {
      if (!root.current) return;
      const q = gsap.utils.selector(root);
      const wordEls = q<HTMLElement>(".final-word");

      if (reduced) {
        gsap.set(wordEls, { yPercent: 0, opacity: 1 });
        return;
      }

      gsap.set(wordEls, { yPercent: 120, opacity: 0 });

      // Word-by-word reveal as the section enters.
      gsap.to(wordEls, {
        yPercent: 0,
        opacity: 1,
        duration: 1.1,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: { trigger: ".final-headline", start: "top 80%", once: true },
      });

      // Scrubbed scale-up for cinematic weight.
      gsap.fromTo(
        ".final-headline",
        { scale: 0.82 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: true },
        },
      );

      // Pre-line + signoff fade.
      gsap.from(".final-fade", {
        opacity: 0,
        y: 30,
        stagger: 0.15,
        duration: 1,
        scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
      });
    },
    { dependencies: [reduced], scope: root },
  );

  return (
    <section
      ref={root}
      id="final"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-ink px-6 py-32"
    >
      <AmbientField count={8} />
      <div
        aria-hidden="true"
        data-speed="0.8"
        className="absolute bottom-0 left-1/2 h-[50vmax] w-[80vmax] -translate-x-1/2 translate-y-1/3 rounded-full opacity-40 blur-3xl gpu"
        style={{ background: "radial-gradient(circle, rgba(109,91,255,0.5), transparent 65%)" }}
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        <p className="final-fade font-mono text-[11px] uppercase tracking-[0.4em] text-cyan">
          {FINAL.pre} <span className="text-plasma">{FINAL.emphasis}</span>
        </p>

        <h2
          data-skew
          className="final-headline mt-10 flex max-w-6xl flex-wrap justify-center gap-x-[0.25em] text-mega font-bold leading-[0.82] tracking-tighter gpu"
        >
          {words.map((w, i) => (
            <span key={i} className="reveal-line align-bottom">
              <span className="final-word reveal-token">{w}</span>
            </span>
          ))}
        </h2>

        <p className="final-fade mt-12 max-w-md text-balance text-bone-dim">
          {FINAL.signoff}
        </p>

        <div className="final-fade mt-10">
          <MagneticButton
            href="mailto:next@wearebarbarian.com"
            strength={0.5}
            className="bg-bone text-ink hover:bg-plasma hover:text-ink"
          >
            {FINAL.cta}
            <span aria-hidden>→</span>
          </MagneticButton>
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center justify-between gap-3 border-t border-bone/10 px-6 py-6 font-mono text-[10px] uppercase tracking-[0.25em] text-bone-faint md:flex-row md:px-12">
        <span>
          © {new Date().getFullYear()} {BRAND.name} {BRAND.suffix}
        </span>
        <span className="hidden md:inline">{BRAND.hq}</span>
        <span>Built with React · GSAP · ScrollTrigger</span>
      </footer>
    </section>
  );
}
