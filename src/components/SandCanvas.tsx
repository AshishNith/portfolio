import { useEffect, useRef, useState } from "react";
import { SandEngine, type Palette, type Stage } from "@/sand/engine";
import { imageShape, loadStipple, textShape, waveShape, type Shape } from "@/sand/shapes";

const FONT = '"Mona Sans Variable"';

const palettes: Record<"light" | "dark", Palette> = {
  light: { ink: [0.075, 0.082, 0.09], tint: [0.42, 0.33, 0.2], gold: [0.89, 0.62, 0.05] },
  dark: { ink: [0.93, 0.92, 0.89], tint: [0.86, 0.74, 0.52], gold: [0.97, 0.76, 0.2] },
};

const theme = () => (document.documentElement.classList.contains("dark") ? "dark" : "light");
const clamp = (v: number) => Math.max(0, Math.min(1, v));

/**
 * One body of sand behind the whole page. Any element with `data-sand="name"`
 * becomes a stop: the sand takes that shape inside that element as it scrolls in.
 *
 * Inside a `data-sand-scope` (a tall, pinned section) use `data-sand-range="a,b"`
 * to form the shape between those fractions of the section's scroll.
 */
const SandCanvas = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = ref.current!;
    const small = window.innerWidth < 768;
    const count = small ? 26000 : 72000;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let engine: SandEngine;
    try {
      engine = new SandEngine(canvas, count, palettes[theme()], calm);
    } catch {
      setFailed(true);
      return;
    }

    const cache = new Map<string, Promise<Shape>>();
    const build = (name: string): Promise<Shape> => {
      const tone = theme() === "dark" ? "d" : "l";
      const size = small ? "_m" : "";
      if (name === "suit") return loadStipple(`/sand/suit_${tone}${size}.bin`, 0.967);
      if (name === "face") return loadStipple(`/sand/face_${tone}${size}.bin`, 1.417);
      if (name === "ridge") return loadStipple(`/sand/ridge_${tone}${size}.bin`, 620 / 1500);
      if (name === "wave") return Promise.resolve(waveShape(count, small ? 34 : 84, small ? 0.6 : 0.24));
      if (name === "mark") return imageShape("/sand/goran-mark.png", count);
      const aspect = small ? 1 : 0.5;
      if (/^20\d\d$/.test(name)) {
        // Each year stands on a little more ground than the last.
        const n = Number(name) - 2020;
        return textShape([name], count, { aspect, scale: small ? 0.94 : 0.8, spill: 0.16 + n * 0.055, dune: 0.45 + n * 0.17, font: FONT });
      }
      return name === "hours"
        ? textShape(small ? ["4", "hours"] : ["4 hours"], count, { aspect, scale: 0.96, font: FONT })
        : textShape(["4 seconds"], count, {
            aspect,
            scale: small ? 0.62 : 0.34,
            spill: 0.62,
            font: FONT,
          });
    };
    const shape = (name: string) => {
      const key = ["suit", "face", "ridge"].includes(name) ? `${name}-${theme()}` : name;
      if (!cache.has(key)) cache.set(key, build(name));
      return cache.get(key)!;
    };

    const nodes = [...document.querySelectorAll<HTMLElement>("[data-sand]")];
    const stages: (Stage & { name: string })[] = nodes.map((el) => {
      const scope = el.closest<HTMLElement>("[data-sand-scope]");
      const [a, b] = (el.dataset.sandRange ?? "0,1").split(",").map(Number);
      const [x, y] = (el.dataset.sandAlign ?? "0.5,0.5").split(",").map(Number);
      return {
        el,
        name: el.dataset.sand!,
        shape: null,
        align: { x, y },
        pulse: () => Number(el.dataset.sandPulse ?? 0),
        enter: () => {
          const vh = window.innerHeight;
          if (!scope) return clamp((vh * 0.92 - el.getBoundingClientRect().top) / (vh * 0.72));
          const r = scope.getBoundingClientRect();
          return clamp((-r.top / (r.height - vh) - a) / (b - a));
        },
      };
    });

    let alive = true;
    const fill = () =>
      stages.reduce(
        (chain, stage) =>
          chain.then(async () => {
            const next = await shape(stage.name);
            // Building a shape takes a few dozen ms; let the page draw in between.
            await new Promise((r) => setTimeout(r, 60));
            if (alive) stage.shape = next;
          }),
        Promise.resolve(),
      );
    engine.setStages(stages);
    engine.covered = () => document.documentElement.hasAttribute("data-covered");
    fill().catch(() => alive && !stages[0]?.shape && setFailed(true));
    engine.start();

    const move = (e: PointerEvent) => engine.pointer(e.clientX, e.clientY);
    const down = (e: PointerEvent) => {
      if (!calm && !(e.target as Element).closest("a, button, input, textarea")) {
        engine.press(e.clientX, e.clientY);
      }
    };
    const gone = () => engine.pointerGone();
    const up = (e: PointerEvent) => e.pointerType !== "mouse" && gone();
    const resize = () => engine.resize();
    const visible = () => (document.hidden ? engine.stop() : engine.start());
    const lost = (e: Event) => {
      e.preventDefault();
      engine.stop();
      setFailed(true);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", gone);
    document.documentElement.addEventListener("pointerleave", gone);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", visible);
    canvas.addEventListener("webglcontextlost", lost);

    let tone = theme();
    const watcher = new MutationObserver(() => {
      if (theme() === tone) return;
      tone = theme();
      engine.setPalette(palettes[tone]);
      engine.stir(0.8);
      fill();
    });
    watcher.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      alive = false;
      watcher.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", gone);
      document.documentElement.removeEventListener("pointerleave", gone);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", visible);
      canvas.removeEventListener("webglcontextlost", lost);
      engine.destroy();
    };
  }, []);

  if (failed) {
    return (
      <img
        src="/photos/ashish-ranjan.webp"
        alt=""
        className="absolute right-0 top-0 z-0 h-svh w-full object-cover object-top opacity-25 md:w-1/2 md:opacity-100"
      />
    );
  }
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 h-full w-full" />;
};

export default SandCanvas;
