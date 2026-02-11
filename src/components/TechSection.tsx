import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skills } from "@/data/skills";

gsap.registerPlugin(ScrollTrigger);

const TechSection = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".tech-label",
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, duration: 0.6,
          scrollTrigger: { trigger: ".tech-label", start: "top 85%" },
        }
      );
      gsap.fromTo(
        ".tech-category",
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.1,
          scrollTrigger: { trigger: ".tech-category", start: "top 85%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="py-32 bg-secondary/50">
      <div className="max-w-4xl mx-auto px-6">
        <p className="tech-label text-xs tracking-[0.3em] uppercase text-muted-foreground mb-8">
          Tech & Stack
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
          {skills.map((skill) => (
            <div key={skill.category} className="tech-category">
              <h3 className="text-sm font-medium mb-3">{skill.category}</h3>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs text-muted-foreground bg-background border border-border px-2.5 py-1 rounded-full hover:text-foreground hover:border-foreground/20 transition-colors duration-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechSection;
