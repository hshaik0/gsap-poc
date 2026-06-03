import { Marquee } from "@/components/ui/Marquee";
import { MARQUEE } from "@/data/content";

/**
 * A full-bleed kinetic interlude between acts. Two marquee rows drift in
 * opposite directions and react to scroll velocity, acting as a palate
 * cleanser and reinforcing the brand vocabulary in motion.
 */
export function MarqueeBand() {
  return (
    <section
      aria-label="Barbarian in motion"
      className="relative overflow-hidden border-y border-bone/10 bg-ink-soft py-10 md:py-16"
    >
      <Marquee
        items={MARQUEE}
        direction={1}
        speed={26}
        itemClassName="text-huge font-semibold tracking-tight"
      />
      <Marquee
        items={[...MARQUEE].reverse()}
        direction={-1}
        speed={34}
        className="mt-2 opacity-40"
        itemClassName="text-huge font-light uppercase tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(21,21,27,0.35)]"
      />
    </section>
  );
}
