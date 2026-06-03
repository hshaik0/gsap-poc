import { useEffect, useState } from "react";
import { ScrollTrigger } from "@/gsap/gsap.config";

/**
 * Returns overall document scroll progress (0..1). Used by the global
 * progress rail. Driven by a single document-level ScrollTrigger that stays
 * in sync with every other ScrollTrigger refresh.
 */
export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => setProgress(self.progress),
    });
    return () => st.kill();
  }, []);

  return progress;
}
