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
        ".tech-heading",
        { opacity: 0, clipPath: "inset(0 100% 0 0)" },
        {
          opacity: 1, clipPath: "inset(0 0% 0 0)", duration: 1,
          scrollTrigger: { trigger: ".tech-heading", start: "top 85%" },
        }
      );
      gsap.fromTo(
        ".tech-category",
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, duration: 0.6, stagger: 0.08,
          scrollTrigger: { trigger: ".tech-category", start: "top 88%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="py-28 lg:py-36 relative">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="mb-16">
          <span className="text-7xl lg:text-8xl font-bold text-muted-foreground/20 tracking-tighter select-none">
            04
          </span>
          <h2 className="tech-heading text-3xl md:text-4xl font-bold tracking-tighter -mt-2">
            Tech & tools
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-10">
          {skills.map((skill) => (
            <div key={skill.category} className="tech-category">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-5 h-px bg-foreground" />
                <h3 className="text-sm font-semibold tracking-tight">
                  {skill.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item, itemIdx) => (
                  <span
                    key={item}
                    className={`text-xs px-3 py-1.5 rounded-lg border transition-colors duration-200 cursor-default ${itemIdx === 0
                        ? "bg-primary text-primary-foreground border-primary font-medium"
                        : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-foreground/20"
                      }`}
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
