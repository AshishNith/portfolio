import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Project, RunStep } from "@/data/projects";
import { reducedMotion } from "@/lib/motion";

const GOLD = "#f6c744";
/** Seconds the grains need to carry the job to the next step. */
const CARRY = 0.5;
const GRAINS = 340;

const Leaf = () => (
  <svg viewBox="0 0 48 48" aria-hidden className="h-9 w-9 shrink-0 md:h-14 md:w-14 md:short:h-9 md:short:w-9">
    <path d="M7 41C4 20 18 6 42 6c1 24-12 38-31 34" fill="currentColor" opacity=".32" />
    <path d="M7 42C14 30 22 22 33 15M17 28l-1-10M24 22l11 3M12 34l13 1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    {[[30, 11, 3], [21, 15, 2], [35, 19, 2.4], [26, 30, 3]].map(([x, y, r]) => (
      <circle key={x} cx={x} cy={y} r={r} fill={GOLD} />
    ))}
  </svg>
);

const Rows = ({ rows, form }: { rows: [string, string][]; form?: boolean }) => (
  <dl className="flex gap-2 md:gap-3">
    {rows.map(([k, v], i) => (
      <div
        key={k}
        style={{ "--i": i } as CSSProperties}
        className={`flex-1 border-current py-1.5 md:min-w-[8.5rem] md:py-3 ${
          form ? "rounded-md border-[1.5px] px-2.5 md:px-4" : "border-t-[3px] pr-1.5 md:pr-3"
        }`}
      >
        <dt className="text-[12px] leading-tight md:text-sm">{k}</dt>
        <dd className="run-fill mt-0.5 text-[14px] font-semibold leading-tight md:text-lg">{v}</dd>
      </div>
    ))}
  </dl>
);

/** What this step looks like to the person who meets it. */
const Object = ({ step: s }: { step: RunStep }) => {
  switch (s.kind) {
    case "ask":
      return (
        <div className="run-text flex items-center gap-3 rounded-[18px] rounded-tl-[3px] border-[1.5px] border-current px-4 py-2 md:gap-4 md:px-5 md:py-3.5 md:short:py-2">
          {s.photo && <Leaf />}
          <p>{s.text}</p>
        </div>
      );
    case "reply":
      return <p className="run-text run-solid rounded-[18px] rounded-tr-[3px] px-4 py-2.5 md:px-6 md:py-4 md:short:py-2.5">{s.text}</p>;
    case "call":
      return (
        <div className="run-text run-solid flex items-center gap-4 rounded-full py-2 pl-5 pr-6 md:gap-5 md:py-3.5 md:pl-7 md:pr-9">
          <span aria-hidden className="flex h-8 shrink-0 items-center gap-[3px] md:h-11">
            {[0.35, 0.7, 1, 0.55, 0.85, 0.4, 0.65].map((h, i) => (
              <span key={i} className="run-bar w-[3px] rounded-full bg-[#f6c744] md:w-1" style={{ height: `${h * 100}%`, "--i": i } as CSSProperties} />
            ))}
          </span>
          <p>{s.text}</p>
        </div>
      );
    case "form":
    case "record":
      return <Rows rows={s.rows} form={s.kind === "form"} />;
    case "count":
      return (
        <p className="flex items-end gap-3 md:gap-4">
          <span className="run-count text-[3.2rem] font-[600] leading-[0.9] tracking-[-0.05em] [font-stretch:118%] md:text-[5.5rem]">
            <span aria-hidden>{s.from}</span>
            <span>{s.to}</span>
          </span>
          <span className="pb-1 text-[15px] font-semibold leading-tight md:pb-2 md:text-lg">
            {s.unit}
            <span className="block font-normal">{s.item}</span>
          </span>
        </p>
      );
    case "ticket":
      return (
        <div className="run-solid run-ticket px-6 py-2.5 md:px-9 md:py-4">
          <p className="run-text font-semibold">{s.title}</p>
          <p className="text-[14px] md:text-[17px]">{s.text}</p>
        </div>
      );
    case "track":
      return (
        <ol className="flex w-[19rem] max-w-full md:w-[30rem]">
          {s.stages.map((x, i) => (
            <li key={x} style={{ "--i": i } as CSSProperties} className="flex-1">
              <span aria-hidden className="relative block h-[6px] md:h-2">
                <span className="absolute inset-0 bg-current opacity-25" />
                <span className="run-track absolute inset-0 bg-current" />
              </span>
              <span className="run-fill mt-2 block text-[13px] font-semibold md:text-[17px]">{x}</span>
            </li>
          ))}
        </ol>
      );
    case "slot":
      return (
        <div className="flex gap-1.5 md:gap-2">
          {s.days.map((d, i) => (
            <div
              key={d}
              className={`min-h-[3.1rem] rounded-md px-2.5 py-1.5 text-[13px] md:min-h-[4.6rem] md:px-4 md:py-2.5 md:text-[17px] ${
                i === s.pick ? "run-solid min-w-[4.6rem] font-semibold md:min-w-[7rem]" : "border-[1.5px] border-current"
              }`}
            >
              {d}
              {i === s.pick && <span className="block text-[15px] md:text-xl">{s.time}</span>}
            </div>
          ))}
        </div>
      );
  }
};

interface RunProps {
  steps: RunStep[];
  /** How many steps have happened. The grains catch up one step at a time. */
  at: number;
  className?: string;
}

/**
 * One job moving through a client's automation. The steps never move; a stream
 * of sand carries the job from each one to the next.
 */
const Run = ({ steps, at, className = "" }: RunProps) => {
  const root = useRef<HTMLOListElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const goal = useRef(at);
  const wake = useRef<() => void>();

  useEffect(() => {
    goal.current = at;
    wake.current?.();
  }, [at]);

  useEffect(() => {
    const el = root.current!;
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    const nodes = [...el.querySelectorAll<HTMLElement>("[data-node]")];
    const still = reducedMotion();
    const ink = getComputedStyle(el).color;
    // Each grain keeps its own place in the stream.
    const grains = Array.from({ length: GRAINS }, () => ({
      s: Math.random(),
      v: 0.2 + Math.random() * 0.16,
      off: (Math.random() + Math.random() + Math.random() - 1.5) / 1.5,
      size: 1.4 + Math.random() * 1.6,
      gold: Math.random() < 0.28,
    }));
    /** How far each stream has reached, 0 to 1. */
    const front = steps.slice(1).map(() => 0);
    let paths: number[][] = [];
    let visible = false;
    let raf = 0;
    let last = 0;

    const measure = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const box = el.getBoundingClientRect();
      c.width = Math.round(box.width * dpr);
      c.height = Math.round(box.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const rect = (n: Element) => {
        const r = n.getBoundingClientRect();
        return { l: r.left - box.left, r: r.right - box.left, t: r.top - box.top, b: r.bottom - box.top };
      };
      paths = nodes.slice(1).map((n, i) => {
        const from = rect(nodes[i].lastElementChild!);
        const to = rect(n.lastElementChild!);
        const label = rect(n.firstElementChild!);
        const right = i % 2 === 0;
        const x0 = right ? from.r + 10 : from.l - 10;
        const y0 = (from.t + from.b) / 2;
        const mid = (to.l + to.r) / 2;
        const x1 = right ? Math.min(Math.max(mid, x0 + 34), box.width - 10) : Math.max(Math.min(mid, x0 - 34), 10);
        const y1 = (x1 > label.l - 10 && x1 < label.r + 10 ? label.t : to.t) - 8;
        return [x0, y0, x1, y0, x1, y0, x1, y1];
      });
    };

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, c.width, c.height);
      paths.forEach(([x0, y0, x1, y1, , , x3, y3], i) => {
        if (front[i] <= 0) return;
        for (const g of grains) {
          g.s = (g.s + (g.v * dt) / paths.length) % 1;
          if (g.s > front[i]) continue;
          const t = g.s;
          const u = 1 - t;
          const a = u * u * u;
          const b = 3 * u * t; // both control points sit on the corner
          const d = t * t * t;
          const x = a * x0 + b * x1 + d * x3;
          const y = a * y0 + b * y1 + d * y3;
          // Sideways spread: across the flow, and pinched where it lands.
          const dx = u * u * (x1 - x0) + t * t * (x3 - x1);
          const dy = u * u * (y1 - y0) + t * t * (y3 - y1);
          const len = Math.hypot(dx, dy) || 1;
          const wide = g.off * (3 + 10 * Math.sin(Math.PI * t));
          ctx.fillStyle = g.gold ? GOLD : ink;
          ctx.fillRect(x - (dy / len) * wide, y + (dx / len) * wide, g.size, g.size);
        }
      });
    };

    const show = () => {
      const waiting = front.findIndex((f) => f < 0.96);
      const count = goal.current <= 0 ? 0 : waiting < 0 ? nodes.length : waiting + 1;
      nodes.forEach((n, i) => (n.dataset.on = String(i < count)));
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (goal.current <= 0) front.fill(0);
      front.forEach((f, i) => {
        const open = i + 1 < goal.current && (i === 0 || front[i - 1] >= 1);
        front[i] = Math.max(0, Math.min(1, f + ((open ? 1 : -2) * dt) / CARRY));
      });
      show();
      draw(dt);
      raf = visible && goal.current > 0 ? requestAnimationFrame(loop) : 0;
    };
    const start = () => {
      if (raf || still) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    wake.current = start;

    const settle = () => {
      measure();
      if (!still) return;
      front.fill(1);
      nodes.forEach((n) => (n.dataset.on = "true"));
      draw(0);
    };
    const size = new ResizeObserver(settle);
    size.observe(el);
    nodes.forEach((n) => size.observe(n.lastElementChild!));
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    seen.observe(el);
    settle();
    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
      seen.disconnect();
      wake.current = undefined;
    };
  }, [steps]);

  return (
    <ol ref={root} className={`run relative flex flex-col justify-between ${className}`}>
      <li aria-hidden className="pointer-events-none absolute inset-0">
        <canvas ref={canvas} className={`h-full w-full ${at ? "" : "invisible"}`} />
      </li>
      {steps.map((s, i) => (
        <li key={s.label} data-node className={`run-node max-w-[86%] md:max-w-[74%] md:short:max-w-[88%] ${i % 2 ? "self-end" : "self-start"}`}>
          <p className="mb-1.5 text-[14px] font-medium leading-snug md:mb-2.5 md:text-[17px] md:short:mb-1.5 md:short:text-[15px]">{s.label}</p>
          <div className="w-fit" lang={"en" in s && s.en ? undefined : ["ask", "reply", "call"].includes(s.kind) ? "hi-Latn" : undefined}>
            <Object step={s} />
          </div>
        </li>
      ))}
    </ol>
  );
};

/** A client's run on their own colour, played once as it comes into view. */
export const RunPanel = ({ project }: { project: Project & { run: RunStep[] } }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => e.isIntersecting && setOn(true), { threshold: 0.25 });
    seen.observe(ref.current!);
    return () => seen.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ "--ground": project.ground, "--ink": project.ink } as CSSProperties}
      className="-mx-5 bg-[var(--ground)] px-5 py-12 text-[var(--ink)] md:-mx-10 md:px-[12%] md:py-20"
    >
      <Run steps={project.run} at={on ? project.run.length : 0} className="gap-12 md:gap-14" />
    </div>
  );
};

export default Run;
