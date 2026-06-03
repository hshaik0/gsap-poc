import { useScrollProgress } from "@/hooks/useScrollProgress";

interface ProgressRailProps {
  ready: boolean;
}

/**
 * A slim vertical scroll-progress rail anchored to the right edge, plus a
 * percentage readout. Reads from the shared document ScrollTrigger so it is
 * perfectly synced with the experience. Hidden on small screens.
 */
export function ProgressRail({ ready }: ProgressRailProps) {
  const progress = useScrollProgress();
  const pct = Math.round(progress * 100);

  return (
    <div
      aria-hidden="true"
      className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 transition-opacity duration-700 md:flex"
      style={{ opacity: ready ? 1 : 0 }}
    >
      <span className="font-mono text-[10px] tracking-[0.3em] text-bone-dim">
        {String(pct).padStart(3, "0")}
      </span>
      <div className="relative h-40 w-px overflow-hidden bg-bone/15">
        <div
          className="absolute left-0 top-0 w-full bg-plasma"
          style={{ height: `${pct}%` }}
        />
      </div>
      <span className="font-mono text-[10px] tracking-[0.3em] text-bone-faint">100</span>
    </div>
  );
}
