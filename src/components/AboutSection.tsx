import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { personal } from "@/data/personal";

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-label",
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, duration: 0.6,
          scrollTrigger: { trigger: ".about-label", start: "top 85%" },
        }
      );
      gsap.fromTo(
        ".about-heading",
        { opacity: 0, y: 40, clipPath: "inset(0 0 100% 0)" },
        {
          opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 1,
          scrollTrigger: { trigger: ".about-heading", start: "top 85%" },
        }
      );
      gsap.fromTo(
        ".about-paragraph",
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.2,
          scrollTrigger: { trigger: ".about-paragraph", start: "top 85%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={ref} className="py-32">
      <div className="max-w-3xl mx-auto px-6">
        <p className="about-label text-xs tracking-[0.3em] uppercase text-muted-foreground mb-8">
          About
        </p>
        <h2 className="about-heading text-3xl md:text-4xl font-light tracking-tighter mb-8">
          Engineering AI-first businesses.
        </h2>
        <div className="space-y-6 text-muted-foreground font-light leading-relaxed">
          {personal.about.map((p, i) => (
            <p key={i} className="about-paragraph">{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
