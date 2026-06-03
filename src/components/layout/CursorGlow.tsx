import { useEffect, useRef } from "react";
import { gsap } from "@/gsap/gsap.config";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * A bespoke cursor: a soft plasma glow that trails the pointer and swells when
 * hovering interactive targets (anything with `[data-cursor-target]`). Native
 * cursor is hidden via `body[data-cursor="on"]`. Only enabled on fine-pointer,
 * motion-OK devices — touch and reduced-motion users keep the system cursor.
 */
export function CursorGlow() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring || reduced) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    document.body.dataset.cursor = "on";

    const xTo = gsap.quickTo(ring, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(ring, "y", { duration: 0.5, ease: "power3" });
    const dxTo = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3" });
    const dyTo = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3" });

    const onMove = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      dxTo(e.clientX);
      dyTo(e.clientY);
    };

    const onOver = (e: PointerEvent) => {
      const target = (e.target as HTMLElement)?.closest("[data-cursor-target], a, button");
      gsap.to(ring, {
        scale: target ? 2.2 : 1,
        opacity: target ? 0.6 : 0.35,
        duration: 0.4,
        ease: "power3.out",
      });
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerover", onOver);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      delete document.body.dataset.cursor;
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] hidden md:block">
      <div
        ref={ringRef}
        className="absolute left-0 top-0 -ml-5 -mt-5 h-10 w-10 rounded-full border border-plasma/60 opacity-50"
      />
      <div
        ref={dotRef}
        className="absolute left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-plasma"
      />
    </div>
  );
}
