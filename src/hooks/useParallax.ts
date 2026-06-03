import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/gsap/gsap.config";

export interface ParallaxOptions {
  /** Vertical travel in pixels across the full scroll range. Negative = up. */
  y?: number;
  /** Horizontal travel in pixels. */
  x?: number;
  /** Scale delta applied across the range (e.g. 0.15 → grows by 15%). */
  scale?: number;
  /** ScrollTrigger start. */
  start?: string;
  /** ScrollTrigger end. */
  end?: string;
  /** Scrub smoothing (true | number seconds). */
  scrub?: boolean | number;
  /** Disable on reduced-motion / small screens. */
  enabled?: boolean;
}

/**
 * Generic scroll-linked parallax. Attach the returned ref to any element and
 * it drifts on the scrub timeline. Built on a single ScrollTrigger so it is
 * cheap and fully cleaned up by `useGSAP`'s scope on unmount.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(
  options: ParallaxOptions = {},
) {
  const ref = useRef<T>(null);
  const {
    y = -120,
    x = 0,
    scale = 0,
    start = "top bottom",
    end = "bottom top",
    scrub = true,
    enabled = true,
  } = options;

  useGSAP(
    () => {
      if (!enabled || !ref.current) return;

      gsap.to(ref.current, {
        yPercent: 0,
        y,
        x,
        scale: scale ? 1 + scale : 1,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start,
          end,
          scrub,
        },
      });
    },
    { dependencies: [enabled], scope: ref },
  );

  return ref;
}

export { ScrollTrigger };
