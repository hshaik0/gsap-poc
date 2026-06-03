import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, ScrollSmoother, useGSAP } from "@/gsap/gsap.config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { clamp } from "@/lib/utils";

import { GrainOverlay } from "@/components/layout/GrainOverlay";
import { CursorGlow } from "@/components/layout/CursorGlow";
import { Preloader } from "@/components/layout/Preloader";
import { Nav } from "@/components/layout/Nav";
import { ProgressRail } from "@/components/layout/ProgressRail";

import { HeroSection } from "@/components/sections/HeroSection";
import { BetterWaySection } from "@/components/sections/BetterWaySection";
import { MarqueeBand } from "@/components/sections/MarqueeBand";
import { DisciplinesSection } from "@/components/sections/DisciplinesSection";
import { WorkShowcaseSection } from "@/components/sections/WorkShowcaseSection";
import { StatsBand } from "@/components/sections/StatsBand";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { AIFuturesSection } from "@/components/sections/AIFuturesSection";
import { FinalRevealSection } from "@/components/sections/FinalRevealSection";

/**
 * Root composition.
 *
 * Orchestrates the entrance (preloader → `ready`) and owns the page-level
 * GSAP rig:
 *   • ScrollSmoother — inertia smooth-scroll + `data-speed` parallax (effects),
 *     paused until the experience is staged. Skipped under reduced-motion.
 *   • A global scroll-velocity skew applied to `[data-skew]` display elements
 *     for that signature "the page has weight" feel.
 *
 * Fixed overlays (Nav, ProgressRail, cursor, grain, preloader) live OUTSIDE
 * the smooth-wrapper because ScrollSmoother transforms its content and would
 * otherwise break `position: fixed`.
 */
export default function App() {
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();
  const appRef = useRef<HTMLDivElement>(null);

  // Build the smoother + velocity skew once. `ScrollSmoother.get()` then makes
  // the instance available to nav/CTA scroll helpers anywhere in the tree.
  useGSAP(
    () => {
      if (reduced) return;

      const smoother = ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1.15,
        smoothTouch: 0.1,
        effects: true,
        normalizeScroll: true,
      });
      smoother.paused(true); // released once the preloader exits

      // Scroll-velocity skew: faster scroll → more shear, easing back to flat.
      const skewSetter = gsap.quickTo("[data-skew]", "skewY", {
        duration: 0.5,
        ease: "power3",
      });
      const skewTrigger = ScrollTrigger.create({
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          skewSetter(clamp(velocity / -260, -6, 6));
        },
      });

      return () => {
        skewTrigger.kill();
        smoother.kill();
      };
    },
    { dependencies: [reduced], scope: appRef },
  );

  // Lock native scroll while the preloader is up (reduced-motion path only;
  // when the smoother runs we pause it instead).
  useEffect(() => {
    if (reduced) {
      document.body.style.overflow = ready ? "" : "hidden";
      if (!ready) window.scrollTo(0, 0);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [ready, reduced]);

  // Release the experience once staged, then refresh after fonts/layout settle.
  useEffect(() => {
    if (!ready) return;

    ScrollSmoother.get()?.paused(false);

    const refresh = () => ScrollTrigger.refresh();
    if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(() => {});
    const t = window.setTimeout(refresh, 350);
    window.addEventListener("load", refresh);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("load", refresh);
    };
  }, [ready]);

  return (
    <div ref={appRef}>
      <GrainOverlay />
      <CursorGlow />
      <Preloader onComplete={() => setReady(true)} />

      <Nav ready={ready} />
      <ProgressRail ready={ready} />

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <HeroSection start={ready} />
            <BetterWaySection />
            <MarqueeBand />
            <DisciplinesSection />
            <WorkShowcaseSection />
            <StatsBand />
            <TimelineSection />
            <AIFuturesSection />
            <FinalRevealSection />
          </main>
        </div>
      </div>
    </div>
  );
}
