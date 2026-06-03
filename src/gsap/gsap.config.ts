/**
 * ============================================================================
 * Central GSAP configuration
 * ----------------------------------------------------------------------------
 * Registering every plugin exactly once (here) avoids duplicate-registration
 * warnings and keeps the rest of the app importing from a single typed surface.
 *
 * Thanks to GSAP being fully free, we lean on the formerly-premium plugins:
 *   • ScrollSmoother  — inertia smooth-scroll + data-speed parallax
 *   • SplitText       — robust line/word/char splitting with masking
 *   • ScrambleText    — "decode" text reveals
 *   • DrawSVG         — stroke-drawing for the timeline rail
 *
 * Usage:
 *   import { gsap, ScrollTrigger, ScrollSmoother, useGSAP } from "@/gsap/gsap.config";
 * ============================================================================
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(
  ScrollTrigger,
  ScrollSmoother,
  SplitText,
  ScrambleTextPlugin,
  DrawSVGPlugin,
  useGSAP,
);

/** House easing — a soft, expensive-feeling deceleration. */
export const EASE = "power3.out";
export const EASE_EXPO = "expo.out";

/** Global tween defaults so every animation feels part of one system. */
gsap.defaults({
  ease: EASE,
  duration: 1,
});

ScrollTrigger.config({
  ignoreMobileResize: true,
});

export {
  gsap,
  ScrollTrigger,
  ScrollSmoother,
  SplitText,
  ScrambleTextPlugin,
  DrawSVGPlugin,
  useGSAP,
};
