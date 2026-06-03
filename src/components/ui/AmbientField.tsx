import { useMemo, useRef } from "react";
import { gsap, useGSAP } from "@/gsap/gsap.config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface AmbientFieldProps {
  /** Number of floating particles. */
  count?: number;
  className?: string;
  /** Tailwind color classes applied to particles (cycled). */
  palette?: string[];
}

interface Particle {
  id: number;
  left: number;
  top: number;
  size: number;
  color: string;
  blur: number;
}

/**
 * A drifting field of soft, blurred light orbs that gives sections an
 * atmospheric, in-motion feel. Each particle floats on an independent,
 * randomized loop. Purely decorative, so the whole field is aria-hidden and
 * frozen under reduced-motion.
 */
export function AmbientField({
  count = 14,
  className,
  palette = ["bg-plasma", "bg-cyan", "bg-ember"],
}: AmbientFieldProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: 40 + Math.random() * 220,
      color: palette[i % palette.length],
      blur: 30 + Math.random() * 60,
    }));
  }, [count, palette]);

  useGSAP(
    () => {
      if (reduced || !ref.current) return;
      const orbs = ref.current.querySelectorAll<HTMLElement>(".ambient-orb");
      orbs.forEach((orb) => {
        gsap.to(orb, {
          x: gsap.utils.random(-160, 160),
          y: gsap.utils.random(-160, 160),
          duration: gsap.utils.random(8, 18),
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: gsap.utils.random(0, 4),
        });
      });
    },
    { dependencies: [reduced], scope: ref },
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className={cn("ambient-orb absolute rounded-full opacity-20 gpu", p.color)}
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            filter: `blur(${p.blur}px)`,
          }}
        />
      ))}
    </div>
  );
}
