import { useEffect, useRef, useState } from "react";

const services = [
  {
    title: "AI Calling Agents",
    description: "Automated voice agents for sales, support, and follow-ups that handle conversations naturally.",
  },
  {
    title: "AI Chat & WhatsApp Agents",
    description: "Lead qualification, customer support, and booking automation across messaging platforms.",
  },
  {
    title: "Business Automation",
    description: "CRM integrations, lead pipelines, and workflow automation that eliminate repetitive tasks.",
  },
  {
    title: "Startup & MVP Development",
    description: "From idea to launch using modern AI stacks. Fast iteration, production-ready systems.",
  },
];

const ServicesSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="py-32 bg-secondary/50">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-8">
          What I Do
        </p>
        <h2 className="text-3xl md:text-4xl font-light tracking-tighter mb-16">
          Core Offerings
        </h2>
        <div className="grid md:grid-cols-2 gap-px bg-border">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="bg-background p-8 md:p-10 group hover:bg-accent/50 transition-colors duration-300"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <h3 className="text-lg font-medium tracking-tight mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground font-light leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
