import { useRef } from "react";
import { gsap, useGSAP } from "@/gsap/gsap.config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { AmbientField } from "@/components/ui/AmbientField";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { scrollToTarget } from "@/gsap/scroll";
import { HERO, BRAND } from "@/data/content";

interface HeroSectionProps {
  /** When true (after the preloader), play the cinematic entrance. */
  start: boolean;
}

/**
 * ============================================================================
 * SECTION 1 — IMMERSIVE HERO
 * ----------------------------------------------------------------------------
 * Goals: instant wow + innovation positioning.
 * Motion: a single master timeline orchestrates eyebrow, three lines of
 * letter-by-letter kinetic type, sub copy and CTA. Layered depth (outline
 * wordmark, ambient orbs, plasma core) parallaxes on scroll, and the whole
 * hero lifts + fades as the user departs (scrubbed ScrollTrigger).
 * ============================================================================
 */
export function HeroSection({ start }: HeroSectionProps) {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (!root.current) return;
      const q = gsap.utils.selector(root);
      const chars = q<HTMLElement>(".hero-char");

      // Resting state for reduced motion or before the entrance plays.
      gsap.set(chars, { yPercent: reduced ? 0 : 120 });
      gsap.set(q(".hero-fade"), { opacity: reduced ? 1 : 0, y: reduced ? 0 : 30 });

      if (!start || reduced) return;

      // --- Master entrance timeline -------------------------------------
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.to(".hero-eyebrow", { opacity: 1, y: 0, duration: 0.8 })
        // ScrambleText "decode" of the eyebrow once it's visible.
        .to(
          ".hero-eyebrow",
          {
            duration: 1.4,
            scrambleText: {
              text: HERO.eyebrow,
              chars: "upperCase",
              speed: 0.6,
              revealDelay: 0.25,
            },
          },
          "<0.1",
        )
        .to(
          chars,
          { yPercent: 0, duration: 1.3, stagger: { each: 0.04, from: "start" } },
          0.1,
        )
        .to(".hero-sub", { opacity: 1, y: 0, duration: 1 }, "-=0.7")
        .to(".hero-cta", { opacity: 1, y: 0, duration: 0.9 }, "-=0.8")
        .to(".hero-hint", { opacity: 1, y: 0, duration: 0.8 }, "-=0.7")
        .from(".hero-outline", { opacity: 0, scale: 1.15, duration: 2, ease: "expo.out" }, 0);

      // --- Scroll-reactive depth + exit ---------------------------------
      gsap.to(".hero-core", {
        scale: 1.6,
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-outline", {
        yPercent: -40,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-stage", {
        yPercent: -12,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "30% top", end: "bottom top", scrub: true },
      });
    },
    { dependencies: [start, reduced], scope: root },
  );

  const renderLine = (line: string, lineIndex: number) =>
    line.split("").map((char, i) => (
      <span key={`${lineIndex}-${i}`} className="reveal-line align-bottom">
        <span className="hero-char reveal-token">{char === " " ? "\u00A0" : char}</span>
      </span>
    ));

  return (
    <section
      ref={root}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* Layered background depth system */}
      <div className="absolute inset-0 -z-10">
        <div
          className="hero-core absolute left-1/2 top-1/2 h-[70vmax] w-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 gpu"
          style={{
            background:
              "radial-gradient(circle, rgba(109,91,255,0.45) 0%, rgba(56,232,255,0.15) 35%, transparent 70%)",
          }}
        />
        <AmbientField count={10} />
        <div
          data-speed="0.88"
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(21,21,27,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(21,21,27,0.5) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            maskImage: "radial-gradient(circle at 50% 45%, black 10%, transparent 70%)",
          }}
        />
      </div>

      {/* Oversized outline wordmark behind the headline */}
      <span
        aria-hidden="true"
        data-skew
        className="hero-outline pointer-events-none absolute select-none text-mega font-bold leading-none tracking-tighter text-transparent gpu"
        style={{ WebkitTextStroke: "1px rgba(21,21,27,0.10)" }}
      >
        {BRAND.name}
      </span>

      <div className="hero-stage relative z-10 flex w-full max-w-6xl flex-col items-center text-center">
        <p className="hero-eyebrow hero-fade mb-8 font-mono text-[11px] uppercase tracking-[0.4em] text-cyan">
          {HERO.eyebrow}
        </p>

        <h1 className="flex flex-col items-center text-mega font-bold leading-[0.82] tracking-tighter">
          {HERO.lines.map((line, i) => (
            <span key={i} className={i === 1 ? "text-plasma" : undefined}>
              {renderLine(line, i)}
            </span>
          ))}
        </h1>

        <p className="hero-sub hero-fade mt-10 max-w-xl text-balance text-base text-bone-dim md:text-lg">
          {HERO.sub}
        </p>

        <div className="hero-cta hero-fade mt-12">
          <MagneticButton
            onClick={() => scrollToTarget("#better-way")}
            strength={0.5}
            className="bg-bone text-ink hover:bg-plasma hover:text-ink"
          >
            {HERO.cta}
            <span aria-hidden>↓</span>
          </MagneticButton>
        </div>
      </div>

      <div className="hero-hint hero-fade absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-bone-faint">
        {HERO.scrollHint}
      </div>
    </section>
  );
}
