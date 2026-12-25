import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import Run from "@/components/Run";
import { featured as clients, type Project } from "@/data/projects";
import { reducedMotion, Reveal, scrollToY, stepState, Words } from "@/lib/motion";
import { BLOW, WorkStage, type Position, type RGB } from "@/work/stage";

/** Scroll per client, and in total, in screens. */
const SCENE = 1.5;
const TRAVEL = (clients.length + 0.1) * SCENE;
/** Where in a scene its steps start. The words are gone before the grains come. */
const MARKS = [0, 0.13, 0.28, 0.43];
const WORDS = { on: -0.02, off: 1 + BLOW.from - 0.05 };
/** The stage needs this much height to show every step at once. */
const TOO_SHORT = "(max-height: 599px)";

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as RGB;
const colours = (p: Project) => ({ "--ground": p.ground, "--ink": p.ink }) as CSSProperties;
const clamp = (v: number) => Math.max(0, Math.min(1, v));

const Facts = ({ project: p }: { project: Project }) => (
  <dl className="flex gap-x-10">
    {p.result && (
      <div className="max-w-[20ch]">
        <dt className="sr-only">Result</dt>
        <dd>
          <span className="title block">{p.result.value}</span>
          <span className="mt-1 block text-[15px] leading-snug">{p.result.label}</span>
        </dd>
      </div>
    )}
    {p.days && (
      <div>
        <dt className="sr-only">Delivered in</dt>
        <dd>
          <span className="title block">{p.days} days</span>
          <span className="mt-1 block text-[15px] leading-snug">to build and launch</span>
        </dd>
      </div>
    )}
  </dl>
);

const More = ({ project: p }: { project: Project }) => (
  <Link to={`/projects/${p.id}`} className="btn !bg-[var(--ink)] !text-[var(--ground)] before:hidden">
    How we built it<span className="sr-only">: {p.name}</span>
  </Link>
);

/** The same clients without the pinned stage: reduced motion, no WebGL, or a very short screen. */
const PlainList = () => (
  <ul>
    {clients.map((p) => (
      <li key={p.id} style={colours(p)} className="bg-[var(--ground)] py-16 text-[var(--ink)] md:py-24">
        <div className="wrap grid gap-12 md:grid-cols-12 md:items-center">
          <div className="space-y-6 md:col-span-5">
            <h3 className="display">{p.name}</h3>
            <p className="lede max-w-[34ch]">{p.line}</p>
            {(p.result || p.days) && <Facts project={p} />}
            <More project={p} />
          </div>
          <Run steps={p.run} at={p.run.length} className="gap-10 md:col-span-7" />
        </div>
      </li>
    ))}
  </ul>
);

const Stage = ({ onFail }: { onFail: () => void }) => {
  const scope = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  /** Whole numbers show a client; halves are the change between two. */
  const [step, setStep] = useState(-1);
  /** How many steps of that client's run have happened. */
  const [done, setDone] = useState(0);
  const current = Math.round(step) === step ? clients[step] : undefined;

  useEffect(() => {
    const el = scope.current!;
    const root = document.documentElement;
    const n = clients.length;
    let bar = -1;
    // The header sits on the scene, so it borrows its colours.
    const paint = (i: number) => {
      if (i === bar) return;
      bar = i;
      root.style.setProperty("--bar", clients[i]?.ground ?? "");
      root.style.setProperty("--bar-ink", clients[i]?.ink ?? "");
    };
    const where = (): Position => {
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top / vh;
      const at = Math.max(0, -top) / SCENE;
      const enter = clamp((0.5 - top) / 0.68);
      const leave = clamp((at - (n + BLOW.from)) / (BLOW.to - BLOW.from));
      root.toggleAttribute("data-covered", enter >= 1 && leave <= 0 && top <= 0 && at <= TRAVEL / SCENE);

      const i = Math.min(n - 1, Math.max(0, Math.floor(at - WORDS.on)));
      const t = at - i;
      const shown = enter < 0.8 ? -1 : t < WORDS.off ? i : i + 0.5;
      setStep(shown);
      setDone(shown === i ? MARKS.filter((m) => t >= m - 0.02).length : 0);
      paint(enter < 0.8 || leave > 0.3 ? -1 : Math.min(n - 1, Math.floor(at + 0.1)));
      return { enter, at, leave };
    };

    let stage: WorkStage;
    try {
      stage = new WorkStage(canvas.current!, clients.map((p) => rgb(p.ground)), where);
    } catch {
      onFail();
      return;
    }
    let near = false;
    const run = () => (near && !document.hidden ? stage.start() : stage.stop());
    const seen = new IntersectionObserver(([e]) => {
      near = e.isIntersecting;
      if (!near) {
        root.removeAttribute("data-covered");
        setStep(el.getBoundingClientRect().top > 0 ? -1 : n);
        setDone(0);
        paint(-1);
      }
      run();
    });
    seen.observe(el);
    const resize = () => stage.resize();
    const lost = (e: Event) => {
      e.preventDefault();
      onFail();
    };
    const c = canvas.current!;
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", run);
    c.addEventListener("webglcontextlost", lost);
    return () => {
      seen.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", run);
      c.removeEventListener("webglcontextlost", lost);
      paint(-1);
      root.removeAttribute("data-covered");
      stage.destroy();
    };
  }, [onFail]);

  const jump = (i: number) => {
    const top = scope.current!.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + (i + MARKS[3] + 0.04) * SCENE * window.innerHeight);
  };

  return (
    <div ref={scope} style={{ height: `${(TRAVEL + 1) * 100}svh`, marginBottom: "-52svh" }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <canvas ref={canvas} aria-hidden className="absolute inset-0 h-full w-full" />
        {clients.map((p, i) => (
          <div
            key={p.id}
            data-step={stepState(i, step)}
            style={colours(p)}
            className={`absolute inset-0 text-[var(--ink)] ${i === step ? "" : "pointer-events-none"}`}
          >
            <div className="wrap flex h-full flex-col gap-4 pb-6 pt-[4.5rem] md:flex-row md:items-stretch md:gap-[5%] md:pb-20 md:pt-24 md:short:pb-16 md:short:pt-20">
              <div className="space-y-2 md:w-[36%] md:shrink-0 md:space-y-7 md:self-center">
                <h3 className="text-[clamp(2.1rem,4.3vw,4.5rem)] font-[560] leading-[1.02] tracking-[-0.045em] [font-stretch:116%]">
                  <Words>{p.name}</Words>
                </h3>
                <p className="max-w-[40ch] text-[15px] leading-snug md:max-w-[32ch] md:text-[clamp(1.0625rem,1.3vw,1.3rem)] md:leading-[1.5]">
                  <Words>{p.line}</Words>
                </p>
                <div className={`step-fade hidden space-y-8 md:block ${i === step ? "visible" : "invisible"}`}>
                  {(p.result || p.days) && <Facts project={p} />}
                  <More project={p} />
                </div>
              </div>
              <Run
                steps={p.run}
                at={i === step ? done : 0}
                className="min-h-0 flex-1 gap-3 md:h-full md:max-h-[700px] md:self-center"
              />
              <div className={`step-fade md:hidden short:hidden ${i === step ? "visible" : "invisible"}`}>
                <More project={p} />
              </div>
            </div>
          </div>
        ))}
        <ol
          style={current && colours(current)}
          className={`wrap absolute inset-x-0 bottom-0 hidden justify-between pb-4 text-[var(--ink)] transition-opacity duration-300 md:flex ${
            current ? "" : "invisible opacity-0"
          }`}
        >
          {clients.map((p, i) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => jump(i)}
                aria-current={i === step ? "step" : undefined}
                className="min-h-11 text-[15px] transition-[font-stretch] duration-500 [font-stretch:92%] hover:underline hover:underline-offset-4 aria-[current]:font-bold aria-[current]:[font-stretch:116%]"
              >
                {p.name}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

const Work = () => {
  const [plain, setPlain] = useState(() => reducedMotion() || window.matchMedia(TOO_SHORT).matches);
  const [fail] = useState(() => () => setPlain(true));
  return (
    <section id="work" className="relative z-10 pt-[14svh]">
      <div className="wrap pb-[10svh]">
        <Reveal as="h2" stretch className="display max-w-[17ch]">
          Work these businesses no longer do by hand.
        </Reveal>
        <Reveal className="lede mt-6 max-w-[46ch] text-muted-foreground">
          Follow one job through each system we built. The messages are examples. The steps are real.
        </Reveal>
      </div>
      {plain ? <PlainList /> : <Stage onFail={fail} />}
    </section>
  );
};

export default Work;
