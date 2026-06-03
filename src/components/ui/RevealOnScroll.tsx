import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP } from "@/gsap/gsap.config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface RevealOnScrollProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Initial vertical offset (px). */
  y?: number;
  /** Stagger when revealing direct children instead of the element itself. */
  stagger?: number;
  duration?: number;
  delay?: number;
  start?: string;
  /** When true, animate each direct child in sequence. */
  staggerChildren?: boolean;
}

/**
 * Lightweight, declarative "fade + rise on enter" wrapper used for body copy,
 * eyebrows and UI clusters throughout the experience. Wraps the generic
 * pattern so individual sections stay focused on their signature motion.
 */
export function RevealOnScroll({
  children,
  as: Tag = "div",
  className,
  y = 40,
  stagger = 0.08,
  duration = 1,
  delay = 0,
  start = "top 85%",
  staggerChildren = false,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (!ref.current) return;
      const targets = staggerChildren
        ? (ref.current.children as unknown as HTMLElement[])
        : ref.current;

      if (reduced) {
        gsap.set(targets, { opacity: 1, y: 0 });
        return;
      }

      gsap.from(targets, {
        opacity: 0,
        y,
        duration,
        delay,
        stagger: staggerChildren ? stagger : 0,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start, once: true },
      });
    },
    { dependencies: [reduced], scope: ref },
  );

  return (
    <Tag ref={ref} className={cn(className)}>
      {children}
    </Tag>
  );
}
