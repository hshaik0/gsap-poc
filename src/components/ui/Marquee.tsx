import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/gsap/gsap.config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { clamp, cn } from "@/lib/utils";

interface MarqueeProps {
  items: readonly string[];
  /** Base loop duration in seconds (lower = faster). */
  speed?: number;
  /** Base travel direction. */
  direction?: 1 | -1;
  className?: string;
  itemClassName?: string;
}

/**
 * ============================================================================
 * Marquee — a seamless, scroll-velocity-reactive kinetic strip
 * ----------------------------------------------------------------------------
 * The track holds two identical copies of the content and loops via a
 * `xPercent: -50` infinite tween (perfectly seamless). A ScrollTrigger reads
 * scroll velocity on every update and tweens the loop's `timeScale` — so the
 * strip surges and flips direction with the scroll, then eases back to its
 * resting drift. Frozen under reduced-motion.
 * ============================================================================
 */
export function Marquee({
  items,
  speed = 22,
  direction = 1,
  className,
  itemClassName,
}: MarqueeProps) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (!root.current || reduced) return;
      const track = root.current.querySelector<HTMLElement>(".mq-track");
      if (!track) return;

      const loop = gsap.to(track, {
        xPercent: -50,
        ease: "none",
        duration: speed,
        repeat: -1,
      });
      loop.timeScale(direction);

      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = self.getVelocity();
          const dir = v < 0 ? -direction : direction;
          const boosted = dir * clamp(1 + Math.abs(v) / 200, 1, 6);
          // Surge with the scroll, then settle back to the base drift.
          gsap.to(loop, {
            timeScale: boosted,
            duration: 0.3,
            overwrite: true,
            onComplete: () => {
              gsap.to(loop, { timeScale: direction, duration: 0.8, overwrite: true });
            },
          });
        },
      });

      return () => {
        st.kill();
        loop.kill();
      };
    },
    { dependencies: [reduced, speed, direction], scope: root },
  );

  const Group = ({ ariaHidden }: { ariaHidden?: boolean }) => (
    <div className="mq-group flex shrink-0 items-center" aria-hidden={ariaHidden}>
      {items.map((item, i) => (
        <span key={i} className={cn("flex shrink-0 items-center", itemClassName)}>
          {item}
          <span className="mx-8 text-plasma" aria-hidden="true">
            ✶
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div ref={root} className={cn("w-full overflow-hidden", className)}>
      <div className="mq-track flex w-max flex-nowrap will-change-transform">
        <Group />
        <Group ariaHidden />
      </div>
    </div>
  );
}
