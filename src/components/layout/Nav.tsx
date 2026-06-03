import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/gsap/gsap.config";
import { BRAND, NAV_ITEMS } from "@/data/content";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { scrollToTarget } from "@/gsap/scroll";
import { cn } from "@/lib/utils";

interface NavProps {
  /** Becomes true after the preloader exits, fading the nav in. */
  ready: boolean;
}

/**
 * Fixed top navigation. Fades in after the entrance, then condenses into a
 * compact "pill" once the user scrolls past the hero (driven by ScrollTrigger,
 * not scroll listeners, so it stays in lockstep with the rest of the page).
 */
export function Nav({ ready }: NavProps) {
  const root = useRef<HTMLElement>(null);
  const [condensed, setCondensed] = useState(false);

  useGSAP(
    () => {
      if (!root.current) return;

      gsap.to(root.current, {
        opacity: ready ? 1 : 0,
        y: ready ? 0 : -20,
        duration: 1,
        delay: ready ? 0.2 : 0,
        ease: "power3.out",
      });

      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => setCondensed(self.scroll() > 120),
      });
    },
    { dependencies: [ready], scope: root },
  );

  const handleJump = (target: string) => scrollToTarget(target);

  return (
    <header
      ref={root}
      className="fixed inset-x-0 top-0 z-50 opacity-0"
      style={{ transform: "translateY(-20px)" }}
    >
      <nav
        className={cn(
          "mx-auto flex items-center justify-between gap-6 px-6 transition-all duration-500 md:px-10",
          condensed ? "py-3" : "py-6",
        )}
      >
        <button
          onClick={() => scrollToTarget(0)}
          data-cursor-target
          className="flex items-baseline gap-2 text-sm font-semibold uppercase tracking-[0.18em]"
        >
          {BRAND.name}
          <span className="text-plasma">{BRAND.suffix}</span>
        </button>

        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.target}>
              <button
                onClick={() => handleJump(item.target)}
                data-cursor-target
                className="group relative text-xs uppercase tracking-[0.2em] text-bone-dim transition-colors hover:text-bone"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-plasma transition-all duration-300 group-hover:w-full" />
              </button>
            </li>
          ))}
        </ul>

        <MagneticButton
          onClick={() => handleJump("#final")}
          strength={0.5}
          className="border border-bone/20 bg-bone/5 text-bone backdrop-blur-md hover:border-plasma/60"
        >
          Contact
        </MagneticButton>
      </nav>
    </header>
  );
}
