import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/gsap/gsap.config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  /** How strongly the element is pulled toward the cursor (0..1). */
  strength?: number;
}

/**
 * A pointer-reactive "magnetic" element. On hover the button (and its label)
 * eases toward the cursor and springs back on leave — a hallmark micro-
 * interaction of award-winning sites. Disabled under reduced-motion and on
 * coarse-pointer (touch) devices.
 */
export function MagneticButton({
  children,
  className,
  href,
  onClick,
  strength = 0.4,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      const label = labelRef.current;
      if (!el || reduced) return;
      if (window.matchMedia("(pointer: coarse)").matches) return;

      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
      const lxTo = gsap.quickTo(label, "x", { duration: 0.5, ease: "power3.out" });
      const lyTo = gsap.quickTo(label, "y", { duration: 0.5, ease: "power3.out" });

      const onMove = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        xTo(relX * strength);
        yTo(relY * strength);
        lxTo(relX * strength * 0.35);
        lyTo(relY * strength * 0.35);
      };
      const onLeave = () => {
        xTo(0);
        yTo(0);
        lxTo(0);
        lyTo(0);
      };

      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      return () => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      };
    },
    { dependencies: [reduced, strength], scope: ref },
  );

  const baseClass = cn(
    "group relative inline-flex items-center justify-center gap-3 rounded-full px-8 py-4",
    "text-sm font-medium uppercase tracking-[0.2em] gpu select-none",
    className,
  );

  const inner = <span ref={labelRef} className="relative z-10 inline-flex items-center gap-3">{children}</span>;

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={baseClass}
        data-cursor-target
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      onClick={onClick}
      className={baseClass}
      data-cursor-target
    >
      {inner}
    </button>
  );
}
