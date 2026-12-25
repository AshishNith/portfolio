import { Fragment, useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode, type RefObject } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger, SplitText);

let active: Lenis | null = null;

/** Scroll to a page offset, through the smooth scroller when it runs. */
export const scrollToY = (y: number) => (active ? active.scrollTo(y, { duration: 1.4 }) : window.scrollTo(0, y));

/** Hold the page still under an open menu. */
export const lockScroll = (on: boolean) => {
  document.documentElement.style.overflow = on ? "hidden" : "";
  if (on) active?.stop();
  else active?.start();
};

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Smooth scrolling for the whole app, plus scroll position on navigation. */
export const SmoothScroll = () => {
  const lenis = useRef<Lenis | null>(null);
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (reducedMotion()) return;
    const l = new Lenis({ lerp: 0.11 });
    lenis.current = active = l;
    l.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      lenis.current = active = null;
    };
  }, []);

  useEffect(() => {
    // Wait a frame so the new page has laid out before measuring it.
    const id = requestAnimationFrame(() => {
      const target = hash ? document.getElementById(hash.slice(1)) : null;
      if (lenis.current) lenis.current.scrollTo(target ?? 0, { immediate: !target, force: true });
      else if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(id);
  }, [pathname, hash, key]);

  return null;
};

interface RevealProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  /** Seconds to wait; use on content visible at load. */
  delay?: number;
  /** Lines also widen from condensed to their full width. For headings. */
  stretch?: boolean;
  id?: string;
}

/** Text that rises line by line out of its own baseline. */
export const Reveal = ({ as: Tag = "p", className, children, delay = 0, stretch, id }: RevealProps) => {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (reducedMotion()) return;
    const split = SplitText.create(ref.current!, {
      type: "lines",
      mask: "lines",
      linesClass: "reveal-line",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 110,
          // The split lines must not re-wrap while their letters change width.
          ...(stretch && { fontStretch: "75%", whiteSpace: "nowrap" }),
          duration: stretch ? 1.5 : 1.1,
          ease: "expo.out",
          stagger: 0.09,
          delay,
          scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
        }),
    });
    return () => split.revert();
  }, [delay, stretch]);
  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
};

/** Which step of a pinned section is showing. `marks` are fractions of its scroll. */
export const useStep = (ref: RefObject<HTMLElement>, marks: number[]) => {
  const [step, setStep] = useState(0);
  const key = marks.join();
  useEffect(() => {
    const at = key.split(",").map(Number);
    const st = ScrollTrigger.create({
      trigger: ref.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (s) => setStep(at.filter((m) => s.progress >= m).length),
    });
    return () => st.kill();
  }, [ref, key]);
  return step;
};

export const stepState = (i: number, step: number) => (i === step ? "on" : i < step ? "after" : "before");

/** Put inside an element with `data-step`; see `.words-w` in index.css. */
export const Words = ({ children }: { children: string }) => (
  <>
    {children.split(" ").map((w, i) => (
      <Fragment key={i}>
        <span className="words-w" style={{ "--i": i } as CSSProperties}>
          <span>{w}</span>
        </span>{" "}
      </Fragment>
    ))}
  </>
);
