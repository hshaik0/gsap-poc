import { Counter } from "@/components/ui/Counter";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { STATS } from "@/data/content";

/**
 * A quiet numeric primer before the evolution story — animated count-up
 * figures that resolve as they scroll into view. Each figure rises in with a
 * stagger; the numbers themselves count up via the Counter primitive.
 */
export function StatsBand() {
  return (
    <section className="relative bg-ink px-6 py-28 md:py-36">
      <RevealOnScroll
        staggerChildren
        stagger={0.12}
        y={50}
        className="mx-auto grid max-w-5xl grid-cols-2 gap-y-12 md:grid-cols-4"
      >
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center text-center">
            <Counter
              to={stat.value}
              suffix={stat.suffix}
              duration={2.2}
              className="text-giant font-bold leading-none tracking-tighter text-plasma"
            />
            <p className="mt-4 max-w-[12rem] text-xs uppercase tracking-[0.2em] text-bone-dim">
              {stat.label}
            </p>
          </div>
        ))}
      </RevealOnScroll>
    </section>
  );
}
