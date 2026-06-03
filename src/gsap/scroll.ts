import { ScrollSmoother } from "@/gsap/gsap.config";

/**
 * Programmatic scroll that routes through ScrollSmoother when it is active
 * (so jumps respect the inertia layer), and falls back to native smooth
 * scrolling otherwise (reduced-motion / touch where the smoother is off).
 */
export function scrollToTarget(target: string | number): void {
  const smoother = ScrollSmoother.get();

  if (smoother) {
    smoother.scrollTo(target, true, "top top");
    return;
  }

  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
    return;
  }

  document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
}
