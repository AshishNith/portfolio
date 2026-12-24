import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { personal } from "@/data/personal";
import { reducedMotion } from "@/lib/motion";

const REST = 112;

const Hero = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion()) return;
    const root = ref.current!;
    const letters = gsap.utils.toArray<HTMLElement>(".hero-letter", root);
    const ctx = gsap.context(() => {
      gsap.from(letters, { yPercent: 110, duration: 1.4, ease: "expo.out", stagger: 0.035, delay: 0.1 });
      gsap.from(".hero-late", { autoAlpha: 0, y: 18, duration: 0.9, ease: "power3.out", stagger: 0.1, delay: 0.8 });
      gsap.to(".hero-name", {
        yPercent: -28,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
    }, ref);

    // Letters lean on the font's width axis: wide near the pointer, narrow beside it.
    const width = letters.map(() => 78);
    const mouse = { x: -9999, y: -9999 };
    let raf = 0;
    const tick = () => {
      let moving = false;
      const boxes = letters.map((l) => l.getBoundingClientRect());
      letters.forEach((l, i) => {
        const b = boxes[i];
        const d = Math.hypot(mouse.x - (b.left + b.width / 2), (mouse.y - (b.top + b.height / 2)) * 1.3);
        const pull = Math.exp(-((d / (b.height * 0.85)) ** 2));
        const row = letters.some((_, j) => boxes[j].top === b.top && Math.abs(mouse.x - boxes[j].left) < b.height * 1.6);
        const near = row && Math.abs(mouse.y - (b.top + b.height / 2)) < b.height * 0.7;
        const goal = near ? 84 + 41 * pull : REST;
        width[i] += (goal - width[i]) * 0.1;
        if (Math.abs(goal - width[i]) > 0.15) moving = true;
        l.style.fontStretch = `${width[i].toFixed(1)}%`;
      });
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || window.scrollY > window.innerHeight) return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      wake();
    };
    wake();
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={ref} className="relative h-svh min-h-[620px] overflow-hidden">
      <div
        data-sand="suit"
        data-sand-align="0.5,1"
        className="absolute inset-x-[-14%] top-[8%] h-[56%] md:inset-x-auto md:bottom-0 md:right-[-4%] md:top-[7%] md:h-auto md:w-[70%]"
      />
      <div className="wrap relative z-10 flex h-full flex-col justify-end pb-8 md:pb-12">
        <h1
          aria-label={personal.name}
          className="hero-name text-[clamp(3.6rem,11.4vw,12.4rem)] font-[600] leading-[0.86] tracking-[-0.055em]"
          style={{ fontStretch: `${REST}%` }}
        >
          {personal.name.split(" ").map((w) => (
            <span key={w} aria-hidden className="-mb-[0.18em] block overflow-hidden whitespace-nowrap pb-[0.18em]">
              {[...w].map((c, i) => (
                <span key={i} className="hero-letter inline-block">
                  {c}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <div className="mt-6 flex flex-col gap-6 md:mt-10 md:flex-row md:items-end md:justify-between">
          <p className="hero-late lede max-w-[36ch]">
            Founder of GoRan AI. I build AI agents that answer the calls, reply on WhatsApp and run the follow-ups.
          </p>
          <div className="hero-late flex flex-wrap gap-3">
            <a href={personal.booking} target="_blank" rel="noopener noreferrer" className="btn">
              Book a call
            </a>
            <Link to="/#work" className="btn btn-quiet bg-background">
              See the work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
