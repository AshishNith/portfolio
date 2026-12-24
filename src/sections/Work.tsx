import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import Devices from "@/components/Devices";
import { projects, type Project } from "@/data/projects";
import { reducedMotion, Reveal, scrollToY, stepState, Words } from "@/lib/motion";
import { WorkStage, type Position } from "@/work/stage";

/** Scroll per project, and in total, in screens. */
const SCENE = 1.1;
const TRAVEL = (projects.length + 0.1) * SCENE;

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number];
const colours = (p: Project) => ({ "--ground": p.ground, "--ink": p.ink }) as CSSProperties;
const clamp = (v: number) => Math.max(0, Math.min(1, v));

const Facts = ({ project: p }: { project: Project }) => (
  <dl className="flex gap-x-8 md:gap-x-10">
    {p.result && (
      <div className="max-w-[20ch]">
        <dt className="sr-only">Result</dt>
        <dd>
          <span className="title block">{p.result.value}</span>
          <span className="mt-1 block text-[15px] leading-snug">{p.result.label}</span>
        </dd>
      </div>
    )}
    <div>
      <dt className="sr-only">Delivered in</dt>
      <dd>
        <span className="title block">{p.days} days</span>
        <span className="mt-1 block text-[15px] leading-snug">to build and launch</span>
      </dd>
    </div>
  </dl>
);

const Links = ({ project: p }: { project: Project }) => (
  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
    <Link to={`/projects/${p.id}`} className="btn !bg-[var(--ink)] !text-[var(--ground)] before:hidden">
      How we built it<span className="sr-only">: {p.name}</span>
    </Link>
    <a href={p.url} target="_blank" rel="noopener noreferrer" className="sweep py-1 font-semibold">
      Live site<span className="sr-only">: {p.name}</span>
    </a>
  </div>
);

/** The same projects without the pinned stage: reduced motion, or no WebGL. */
const PlainList = () => (
  <ul>
    {projects.map((p) => (
      <li key={p.id} style={colours(p)} className="bg-[var(--ground)] py-16 text-[var(--ink)] md:py-24">
        <div className="wrap grid gap-12 md:grid-cols-12 md:items-center">
          <div className="space-y-6 md:col-span-5">
            <h3 className="display">{p.name}</h3>
            <p className="lede max-w-[34ch]">{p.line}</p>
            <Facts project={p} />
            <Links project={p} />
          </div>
          <div className="md:col-span-7">
            <Devices project={p} />
          </div>
        </div>
      </li>
    ))}
  </ul>
);

const Stage = ({ onFail }: { onFail: () => void }) => {
  const scope = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(-1);

  useEffect(() => {
    const el = scope.current!;
    const root = document.documentElement;
    let shown = -1;
    const show = (i: number) => {
      if (i === shown) return;
      shown = i;
      setStep(i);
      // The header sits on the scene, so it borrows its colours.
      const p = projects[i];
      root.style.setProperty("--bar", p ? p.ground : "");
      root.style.setProperty("--bar-ink", p ? p.ink : "");
    };
    const where = (): Position => {
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top / vh;
      const at = Math.max(0, -top) / SCENE;
      const enter = clamp((0.5 - top) / 0.68);
      const leave = clamp((at - (projects.length - 0.42)) / 0.4);
      root.toggleAttribute("data-covered", enter >= 1 && leave <= 0 && top <= 0 && at <= TRAVEL / SCENE);
      show(enter < 0.8 ? -1 : leave > 0.12 ? projects.length : Math.min(projects.length - 1, Math.floor(at + 0.18)));
      return { enter, at, leave };
    };

    let stage: WorkStage;
    try {
      stage = new WorkStage(
        canvas.current!,
        projects.map((p) => ({ shots: p.shots, ground: rgb(p.ground) })),
        where,
      );
    } catch {
      onFail();
      return;
    }
    // Fetch the captures early; draw only while the stage is on screen.
    const early = new IntersectionObserver(([e]) => e.isIntersecting && stage.load(), { rootMargin: "250% 0px" });
    let near = false;
    const run = () => (near && !document.hidden ? stage.start() : stage.stop());
    const seen = new IntersectionObserver(([e]) => {
      near = e.isIntersecting;
      if (!near) root.removeAttribute("data-covered");
      if (!near) show(el.getBoundingClientRect().top > 0 ? -1 : projects.length);
      run();
    });
    early.observe(el);
    seen.observe(el);
    const move = (e: PointerEvent) => e.pointerType === "mouse" && stage.pointer(e.clientX, e.clientY);
    const resize = () => stage.resize();
    const lost = (e: Event) => {
      e.preventDefault();
      onFail();
    };
    const c = canvas.current!;
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", run);
    c.addEventListener("webglcontextlost", lost);
    return () => {
      early.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", run);
      c.removeEventListener("webglcontextlost", lost);
      show(-1);
      root.removeAttribute("data-covered");
      stage.destroy();
    };
  }, [onFail]);

  const jump = (i: number) => {
    const top = scope.current!.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + (i + 0.16) * SCENE * window.innerHeight);
  };

  return (
    <div ref={scope} style={{ height: `${(TRAVEL + 1) * 100}svh`, marginBottom: "-78svh" }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <canvas ref={canvas} aria-hidden className="absolute inset-0 h-full w-full" />
        {projects.map((p, i) => (
          <div
            key={p.id}
            data-step={stepState(i, step)}
            style={colours(p)}
            className={`absolute inset-0 text-[var(--ink)] ${i === step ? "" : "pointer-events-none"}`}
          >
            <div className="wrap flex h-full flex-col justify-end pb-6 md:justify-center md:pb-10 md:pt-16">
              <div className="space-y-4 md:w-[37%] md:space-y-7">
                <h3 className="text-[clamp(2.1rem,4.3vw,4.5rem)] font-[560] leading-[1.02] tracking-[-0.045em] [font-stretch:116%]">
                  <Words>{p.name}</Words>
                </h3>
                <p className="lede max-w-[30ch]">
                  <Words>{p.line}</Words>
                </p>
                <div className={`step-fade space-y-5 md:space-y-8 ${i === step ? "visible" : "invisible"}`}>
                  <Facts project={p} />
                  <Links project={p} />
                </div>
              </div>
            </div>
          </div>
        ))}
        <ol
          style={projects[step] && colours(projects[step])}
          className={`wrap absolute inset-x-0 bottom-0 hidden justify-between pb-5 text-[var(--ink)] transition-opacity duration-500 md:flex ${
            projects[step] ? "" : "invisible opacity-0"
          }`}
        >
          {projects.map((p, i) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => jump(i)}
                aria-current={i === step ? "step" : undefined}
                className="min-h-11 text-[15px] opacity-70 transition-[opacity,font-stretch] duration-500 [font-stretch:92%] hover:opacity-100 aria-[current]:font-bold aria-[current]:opacity-100 aria-[current]:[font-stretch:116%]"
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
  const [plain, setPlain] = useState(reducedMotion);
  const [fail] = useState(() => () => setPlain(true));
  return (
    <section id="work" className="relative z-10 pt-[14svh]">
      <div className="wrap pb-[10svh]">
        <Reveal as="h2" stretch className="display max-w-[13ch]">
          Six businesses that run on it.
        </Reveal>
        <Reveal className="lede mt-6 max-w-[46ch] text-muted-foreground">
          These are the live sites and systems we built for them. Keep scrolling and they scroll too.
        </Reveal>
      </div>
      {plain ? <PlainList /> : <Stage onFail={fail} />}
    </section>
  );
};

export default Work;
