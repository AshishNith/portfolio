import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { projects } from "@/data/projects";
import { reducedMotion } from "@/lib/motion";

/** Lines start narrow and faint, then open to full width as they are read. */
const Quote = ({ children }: { children: string }) => {
  const ref = useRef<HTMLQuoteElement>(null);
  useEffect(() => {
    if (reducedMotion()) return;
    const split = SplitText.create(ref.current!, {
      type: "lines",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          fontStretch: "75%",
          opacity: 0.12,
          whiteSpace: "nowrap",
          ease: "none",
          stagger: 0.35,
          scrollTrigger: { trigger: ref.current, start: "top 88%", end: "bottom 52%", scrub: 0.3 },
        }),
    });
    return () => split.revert();
  }, []);
  return (
    <blockquote
      ref={ref}
      className="text-[clamp(1.45rem,2.9vw,3rem)] font-[480] leading-[1.18] tracking-[-0.035em] [font-stretch:108%]"
    >
      {children}
    </blockquote>
  );
};

const Clients = () => (
  <section className="relative z-10 py-[16svh]" aria-label="What clients say">
    <div className="wrap space-y-[18svh]">
      {projects
        .filter((p) => p.quote)
        .map((p, i) => (
          <figure key={p.id} className={`md:w-[74%] ${i % 2 ? "md:ml-auto" : ""}`}>
            <Quote>{p.quote!.text}</Quote>
            <figcaption className="mt-7 text-[17px]">
              <span className="font-semibold">{p.quote!.author}</span>
              <span className="text-muted-foreground">, {p.quote!.role}</span>
            </figcaption>
          </figure>
        ))}
    </div>
  </section>
);

export default Clients;
