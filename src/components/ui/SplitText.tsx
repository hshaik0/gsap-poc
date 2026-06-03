import { useRef, type ElementType } from "react";
import {
  gsap,
  SplitText as SplitTextPlugin,
  useGSAP,
} from "@/gsap/gsap.config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type SplitBy = "chars" | "words" | "lines";

export interface SplitTextProps {
  /** Plain text to split & animate. */
  text: string;
  /** Granularity of the reveal. */
  splitBy?: SplitBy;
  /** Element/tag to render as (h1, h2, span, p...). */
  as?: ElementType;
  className?: string;
  /** Per-token stagger (seconds). */
  stagger?: number;
  /** Per-token duration (seconds). */
  duration?: number;
  /** Delay before the reveal starts (seconds). */
  delay?: number;
  /** Animate immediately on mount (hero) vs. on scroll-enter (default). */
  immediate?: boolean;
  /** ScrollTrigger start (only used when `immediate` is false). */
  start?: string;
  /** Fired when the reveal completes. */
  onComplete?: () => void;
}

/**
 * ============================================================================
 * SplitText — kinetic, mask-based text reveal (official GSAP SplitText plugin)
 * ----------------------------------------------------------------------------
 * Splits a string into chars/words/lines and animates each token rising out of
 * a clipping mask. The plugin handles correct line detection, wrapping and
 * accessibility (the original text stays available to screen readers), and is
 * reverted cleanly on unmount. Honors reduced-motion with an instant resting
 * state.
 * ============================================================================
 */
export function SplitText({
  text,
  splitBy = "words",
  as: Tag = "span",
  className,
  stagger = 0.045,
  duration = 0.9,
  delay = 0,
  immediate = false,
  start = "top 85%",
  onComplete,
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (!ref.current) return;

      const type =
        splitBy === "lines" ? "lines" : splitBy === "words" ? "words" : "words,chars";

      const split = SplitTextPlugin.create(ref.current, {
        type,
        mask: splitBy === "lines" ? "lines" : splitBy === "words" ? "words" : "chars",
        autoSplit: true,
        aria: "auto",
      });

      const targets =
        splitBy === "lines" ? split.lines : splitBy === "words" ? split.words : split.chars;

      if (reduced) {
        gsap.set(targets, { yPercent: 0, opacity: 1 });
        onComplete?.();
        return () => split.revert();
      }

      gsap.set(targets, { yPercent: 110, opacity: 0 });
      gsap.to(targets, {
        yPercent: 0,
        opacity: 1,
        duration,
        delay,
        stagger,
        ease: "power4.out",
        onComplete,
        scrollTrigger: immediate
          ? undefined
          : { trigger: ref.current, start, once: true },
      });

      return () => split.revert();
    },
    { dependencies: [reduced, text], scope: ref },
  );

  return (
    <Tag ref={ref} className={cn("inline-block", className)}>
      {text}
    </Tag>
  );
}
