import { useEffect, useRef, useState } from "react";

const AboutSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-32">
      <div
        ref={ref}
        className={`max-w-3xl mx-auto px-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-8">
          About
        </p>
        <h2 className="text-3xl md:text-4xl font-light tracking-tighter mb-8">
          Engineering AI-first businesses.
        </h2>
        <div className="space-y-6 text-muted-foreground font-light leading-relaxed">
          <p>
            I build AI agents, automation systems, and SaaS products that replace
            manual work with intelligent workflows. My focus is on creating systems
            that scale — not just tools that demo well.
          </p>
          <p>
            From AI calling agents that handle sales conversations to chat systems
            that qualify leads 24/7, I design solutions that let businesses operate
            at a level they couldn't reach with human effort alone.
          </p>
          <p>
            My approach is simple: understand the bottleneck, build the agent,
            deploy the system, measure the impact.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
