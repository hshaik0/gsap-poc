import { useRef } from "react";
import { gsap, useGSAP } from "@/gsap/gsap.config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { BRAND } from "@/data/content";

interface PreloaderProps {
  /** Fired once the loader has fully exited — App uses it to start the hero. */
  onComplete: () => void;
}

/**
 * Cinematic entrance loader. A monospace counter ticks 0 → 100 while the
 * wordmark resolves, then the whole curtain wipes upward to reveal the hero.
 * Under reduced-motion it skips straight to `onComplete`.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const root = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) {
        gsap.set(root.current, { display: "none" });
        onComplete();
        return;
      }

      // Explicit start states so GSAP owns the transforms (not Tailwind classes).
      gsap.set(".pl-word", { yPercent: 100, opacity: 0 });
      gsap.set(".pl-bar", { scaleX: 0 });

      const counter = { value: 0 };
      const tl = gsap.timeline({ onComplete });

      tl.to(".pl-word", { yPercent: 0, opacity: 1, duration: 1, stagger: 0.08, ease: "power4.out" })
        .to(
          counter,
          {
            value: 100,
            duration: 2,
            ease: "power2.inOut",
            onUpdate: () => {
              if (countRef.current) {
                countRef.current.textContent = String(Math.round(counter.value)).padStart(3, "0");
              }
            },
          },
          0,
        )
        .to(".pl-bar", { scaleX: 1, duration: 2, ease: "power2.inOut" }, 0)
        .to(".pl-content", { opacity: 0, y: -30, duration: 0.6, ease: "power2.in" }, "+=0.15")
        .to(root.current, {
          yPercent: -100,
          duration: 1,
          ease: "expo.inOut",
        });
    },
    { dependencies: [reduced], scope: root },
  );

  // Intentionally dark — a deep ink curtain that wipes up to reveal the light
  // experience, giving the entrance a dramatic dark→light reveal.
  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#08080c] text-[#f4f1ea]"
    >
      <div className="pl-content flex flex-col items-center gap-8">
        <div className="overflow-hidden">
          <h1 className="flex gap-[0.04em] text-huge font-semibold tracking-tight">
            {(BRAND.name + " " + BRAND.suffix).split("").map((c, i) => (
              <span
                key={i}
                className="pl-word inline-block translate-y-full opacity-0"
                style={{ display: c === " " ? "inline-block" : undefined, width: c === " " ? "0.4em" : undefined }}
              >
                {c === " " ? "\u00A0" : c}
              </span>
            ))}
          </h1>
        </div>
        <div className="h-px w-56 overflow-hidden bg-white/15">
          <div className="pl-bar h-full w-full origin-left scale-x-0 bg-plasma" />
        </div>
        <span ref={countRef} className="font-mono text-xs tracking-[0.3em] text-white/60">
          000
        </span>
      </div>
    </div>
  );
}
