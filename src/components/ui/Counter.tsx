import { useRef } from "react";
import { gsap, useGSAP } from "@/gsap/gsap.config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface CounterProps {
  /** Target value to count up to. */
  to: number;
  from?: number;
  /** Tween duration (seconds). */
  duration?: number;
  prefix?: string;
  suffix?: string;
  /** Decimal places to display. */
  decimals?: number;
  className?: string;
  /** ScrollTrigger start position. */
  start?: string;
}

/**
 * Count-up number that animates from `from` → `to` when scrolled into view.
 * Values are integer-snapped (unless `decimals` is set) so the readout never
 * shows fractional noise. Renders the final value immediately under
 * reduced-motion.
 */
export function Counter({
  to,
  from = 0,
  duration = 2,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
  start = "top 85%",
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const state = { value: from };
      const render = () => {
        el.textContent = `${prefix}${state.value.toFixed(decimals)}${suffix}`;
      };

      if (reduced) {
        state.value = to;
        render();
        return;
      }

      render();
      gsap.to(state, {
        value: to,
        duration,
        ease: "power2.out",
        snap: decimals ? undefined : { value: 1 },
        onUpdate: render,
        scrollTrigger: { trigger: el, start, once: true },
      });
    },
    { dependencies: [reduced, to], scope: ref },
  );

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {from.toFixed(decimals)}
      {suffix}
    </span>
  );
}
