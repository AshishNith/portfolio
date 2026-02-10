import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    title: "AI Calling Agent for Service Businesses",
    description: "Automated outbound and inbound voice agent handling 500+ calls/day with 40% conversion rate.",
  },
  {
    title: "Lead Generation AI Agent",
    description: "LinkedIn + Email automation system generating qualified leads on autopilot for B2B companies.",
  },
  {
    title: "Clinic Automation System",
    description: "End-to-end patient booking, follow-up, and CRM automation for healthcare providers.",
  },
  {
    title: "AI-Powered Customer Support",
    description: "WhatsApp + web chat agent reducing support tickets by 70% for an e-commerce brand.",
  },
];

const WorkSection = () => {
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
    <section id="work" className="py-32">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-8">
          Selected Work
        </p>
        <h2 className="text-3xl md:text-4xl font-light tracking-tighter mb-16">
          Projects
        </h2>
        <div className="divide-y divide-border">
          {projects.map((project) => (
            <a
              key={project.title}
              href="#"
              className="group flex items-start md:items-center justify-between py-8 hover:px-4 transition-all duration-300"
            >
              <div className="flex-1">
                <h3 className="text-lg font-medium tracking-tight mb-1 group-hover:text-foreground transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground font-light">
                  {project.description}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all duration-200 mt-1 md:mt-0 ml-4 flex-shrink-0" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
