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
        ".about-num",
        { opacity: 0, x: -40 },
        {
          opacity: 1, x: 0, duration: 0.8,
          scrollTrigger: { trigger: ".about-num", start: "top 85%" },
        }
      );
      gsap.fromTo(
        ".about-heading",
        { opacity: 0, clipPath: "inset(0 100% 0 0)" },
        {
          opacity: 1, clipPath: "inset(0 0% 0 0)", duration: 1.2,
          scrollTrigger: { trigger: ".about-heading", start: "top 85%" },
        }
      );
      gsap.fromTo(
        ".about-paragraph",
        { opacity: 0, x: 30 },
        {
          opacity: 1, x: 0, duration: 0.7, stagger: 0.15,
          scrollTrigger: { trigger: ".about-paragraph", start: "top 85%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={ref} className="py-28 lg:py-36">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left — large heading */}
          <div className="lg:col-span-2">
            <span className="about-num block text-7xl lg:text-8xl font-bold text-muted-foreground/20 tracking-tighter mb-4 select-none">
              01
            </span>
            <h2 className="about-heading text-3xl md:text-4xl font-bold tracking-tighter leading-tight">
              Engineering
              <br />
              <span className="font-medium">AI-first</span> businesses.
            </h2>
          </div>

          {/* Right — body text */}
          <div className="lg:col-span-3 space-y-5 text-muted-foreground leading-relaxed">
            {personal.about.map((p, i) => (
              <p key={i} className="about-paragraph text-[15px]">
                {p}
              </p>
            ))}
            <div className="about-paragraph pt-4 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-medium text-foreground">
                Currently available for projects
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
