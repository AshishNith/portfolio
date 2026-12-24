import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { journey } from "@/data/journey";
import { scrollToY, stepState, useStep, Words } from "@/lib/motion";

// Everything below is in svh of scroll inside the pinned section.
const HOLD = 78;
const MORPH = 50;
const GAP = 88;

/** Where each sand shape starts and finishes forming. */
const spans = journey.map((_, i) => {
  if (i === 0) return [-72, 14];
  const start = HOLD + (i - 1) * GAP;
  return [start, start + MORPH];
});
const TRAVEL = spans[spans.length - 1][1] + 40;
const years = [...new Set(journey.map((m) => m.year))];

const Journey = () => {
  const ref = useRef<HTMLElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const marks = useMemo(() => spans.slice(1).map(([a, b]) => (a + (b - a) * 0.5) / TRAVEL), []);
  const step = useStep(ref, marks);
  const year = journey[step].year;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom bottom", scrub: true },
      });
      // The line only moves while a year is turning over.
      years.slice(1).forEach((y, n) => {
        const [a, b] = spans[journey.findIndex((m) => m.year === y)];
        tl.fromTo(
          line.current,
          { scaleX: n / (years.length - 1) },
          { scaleX: (n + 1) / (years.length - 1), duration: b - a, immediateRender: n === 0 },
          a,
        );
      });
      tl.to({}, { duration: 0.001 }, TRAVEL);
    }, ref);
    return () => ctx.revert();
  }, []);

  const jump = (y: number) => {
    const at = spans[journey.findIndex((m) => m.year === y)][1] + 6;
    const top = ref.current!.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + (at / 100) * window.innerHeight);
  };

  return (
    <section
      ref={ref}
      id="journey"
      data-sand-scope
      className="relative"
      style={{ height: `${TRAVEL + 100}svh` }}
      aria-labelledby="journey-title"
    >
      <h2 id="journey-title" className="sr-only">
        From one script in 2020 to GoRan AI in 2025
      </h2>
      <div className="sticky top-0 h-svh overflow-hidden">
        {journey.map((m, i) => (
          <div
            key={m.sand}
            data-sand={m.sand}
            data-sand-range={spans[i].map((v) => v / TRAVEL).join()}
            className="absolute inset-x-[5%] bottom-[38%] top-[10%] md:bottom-[33%]"
          />
        ))}
        <div className="wrap absolute inset-x-0 bottom-5 z-10 md:bottom-8">
          <div className="grid">
            {journey.map((m, i) => (
              <div
                key={m.sand}
                data-step={stepState(i, step)}
                className="col-start-1 row-start-1 grid content-end gap-x-12 gap-y-3 md:grid-cols-12 md:items-end"
              >
                <h3 className="title md:col-span-6">
                  <Words>{m.title}</Words>
                </h3>
                <p className="lede max-w-[44ch] md:col-span-5 md:col-start-8">
                  <Words>{m.text}</Words>
                </p>
              </div>
            ))}
          </div>
          <div className="relative mt-7 md:mt-10">
            <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-border" />
            <span ref={line} aria-hidden className="absolute inset-x-0 -top-px h-[3px] origin-left scale-x-0 bg-accent" />
            <ol className="flex justify-between">
              {years.map((y) => (
                <li key={y}>
                  <button
                    type="button"
                    onClick={() => jump(y)}
                    aria-current={y === year ? "step" : undefined}
                    className="min-h-11 pt-3 text-[15px] text-muted-foreground transition-[color,font-stretch,font-weight] duration-500 [font-stretch:90%] hover:text-foreground aria-[current]:font-bold aria-[current]:text-foreground aria-[current]:[font-stretch:120%]"
                  >
                    {y}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
