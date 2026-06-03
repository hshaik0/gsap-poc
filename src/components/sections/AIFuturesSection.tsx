import { useRef } from "react";
import { gsap, useGSAP } from "@/gsap/gsap.config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { AmbientField } from "@/components/ui/AmbientField";
import { SplitText } from "@/components/ui/SplitText";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { TiltCard } from "@/components/ui/TiltCard";
import { AI_FUTURES } from "@/data/content";

/**
 * ============================================================================
 * SECTION 6 — AI FUTURES
 * ----------------------------------------------------------------------------
 * The visual crescendo. A living gradient mesh (continuously animated orbs) +
 * a pointer-reactive spotlight + a scroll-linked color wash. Motion typography
 * for the heading and a staggered capabilities grid. Designed to feel like
 * crossing a threshold into the future.
 * ============================================================================
 */
export function AIFuturesSection() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [line1, line2] = AI_FUTURES.heading.split("\n");

  useGSAP(
    () => {
      if (!root.current) return;
      const q = gsap.utils.selector(root);

      if (!reduced) {
        // Continuously rotating conic light bed.
        gsap.to(".ai-mesh", { rotate: 360, duration: 60, ease: "none", repeat: -1 });

        // Scroll-linked color wash + parallax of the mesh.
        gsap.fromTo(
          ".ai-mesh",
          { scale: 1.1, filter: "hue-rotate(0deg)" },
          {
            scale: 1.4,
            filter: "hue-rotate(90deg)",
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );

        // Pointer-reactive spotlight.
        const light = q<HTMLElement>(".ai-light")[0];
        if (light && window.matchMedia("(pointer: fine)").matches) {
          const xTo = gsap.quickTo(light, "x", { duration: 0.8, ease: "power3" });
          const yTo = gsap.quickTo(light, "y", { duration: 0.8, ease: "power3" });
          const onMove = (e: PointerEvent) => {
            const rect = root.current!.getBoundingClientRect();
            xTo(e.clientX - rect.left);
            yTo(e.clientY - rect.top);
          };
          root.current.addEventListener("pointermove", onMove);
          return () => root.current?.removeEventListener("pointermove", onMove);
        }
      }
    },
    { dependencies: [reduced], scope: root },
  );

  return (
    <section
      ref={root}
      id="ai-futures"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#08080c] px-6 py-32 text-[#f4f1ea] md:px-12"
    >
      {/* Living gradient mesh */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="ai-mesh absolute left-1/2 top-1/2 h-[140vmax] w-[140vmax] -translate-x-1/2 -translate-y-1/2 opacity-60 gpu"
          style={{
            background:
              "conic-gradient(from 0deg, #6d5bff, #38e8ff, #c9f73c, #ff5e3a, #6d5bff)",
            filter: "blur(120px)",
            borderRadius: "45%",
          }}
        />
        <AmbientField count={18} palette={["bg-cyan", "bg-plasma", "bg-acid", "bg-ember"]} />
        <div className="absolute inset-0 bg-[#08080c]/45" />
        {/* Pointer spotlight */}
        <div
          className="ai-light absolute left-0 top-0 -ml-[30vmax] -mt-[30vmax] h-[60vmax] w-[60vmax] rounded-full opacity-40 gpu"
          style={{ background: "radial-gradient(circle, rgba(56,232,255,0.5), transparent 60%)" }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.4em] text-[#38e8ff]">
          {AI_FUTURES.eyebrow}
        </p>

        <h2 className="text-giant font-bold leading-[0.85] tracking-tighter">
          <SplitText text={line1} splitBy="chars" stagger={0.03} className="block" />
          <SplitText text={line2} splitBy="chars" stagger={0.03} className="block text-plasma" />
        </h2>

        <RevealOnScroll as="p" className="mt-8 max-w-2xl text-base text-white/70 md:text-lg" y={30}>
          {AI_FUTURES.intro}
        </RevealOnScroll>

        {/* Capabilities grid */}
        <RevealOnScroll
          staggerChildren
          stagger={0.09}
          y={50}
          className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-3"
        >
          {AI_FUTURES.capabilities.map((c) => (
            <TiltCard
              key={c.title}
              data-cursor-target
              max={7}
              className="group relative bg-white/[0.03] p-8 backdrop-blur-sm transition-colors duration-500 hover:bg-white/[0.08]"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "radial-gradient(120% 80% at 50% 0%, rgba(109,91,255,0.25), transparent 60%)" }}
              />
              <h3 className="relative text-lg font-semibold tracking-tight">{c.title}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-white/55">{c.body}</p>
            </TiltCard>
          ))}
        </RevealOnScroll>
      </div>
    </section>
  );
}
