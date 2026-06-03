import { useRef, type ComponentPropsWithoutRef } from "react";
import { gsap, useGSAP } from "@/gsap/gsap.config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface TiltCardProps extends ComponentPropsWithoutRef<"div"> {
  /** Max rotation in degrees at the card edges. */
  max?: number;
}

/**
 * A card that tilts in 3D toward the pointer (and lifts slightly), springing
 * back on leave. Uses `quickTo` for buttery, allocation-free updates. Disabled
 * on touch and under reduced-motion. Rotation lives on its own transform
 * channel, so it composes cleanly with any enter animation on the same node.
 */
export function TiltCard({ children, className, max = 9, ...rest }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduced) return;
      if (window.matchMedia("(pointer: coarse)").matches) return;

      gsap.set(el, { transformPerspective: 800, transformOrigin: "center" });
      const rotX = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3" });
      const rotY = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3" });
      const lift = gsap.quickTo(el, "z", { duration: 0.5, ease: "power3" });

      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        rotY(px * max * 2);
        rotX(-py * max * 2);
        lift(40);
      };
      const onLeave = () => {
        rotX(0);
        rotY(0);
        lift(0);
      };

      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      return () => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      };
    },
    { dependencies: [reduced, max], scope: ref },
  );

  return (
    <div ref={ref} className={cn("gpu", className)} style={{ transformStyle: "preserve-3d" }} {...rest}>
      {children}
    </div>
  );
}
