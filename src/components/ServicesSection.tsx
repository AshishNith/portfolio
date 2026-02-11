import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "@/data/services";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ServicesSection = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".services-label",
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, duration: 0.6,
          scrollTrigger: { trigger: ".services-label", start: "top 85%" },
        }
      );
      gsap.fromTo(
        ".services-heading",
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8,
          scrollTrigger: { trigger: ".services-heading", start: "top 85%" },
        }
      );
      gsap.fromTo(
        ".service-card",
        { opacity: 0, y: 40, scale: 0.98 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.15,
          scrollTrigger: { trigger: ".service-card", start: "top 85%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={ref} className="py-32 bg-secondary/50">
      <div className="max-w-6xl mx-auto px-6">
        <p className="services-label text-xs tracking-[0.3em] uppercase text-muted-foreground mb-8">
          What I Do
        </p>
        <h2 className="services-heading text-3xl md:text-4xl font-light tracking-tighter mb-16">
          Core Offerings
        </h2>
        <div className="grid md:grid-cols-2 gap-px bg-border">
          {services.map((service) => (
            <Link
              key={service.id}
              to={`/services/${service.id}`}
              className="service-card bg-background p-8 md:p-10 group hover:bg-accent/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-medium tracking-tight mb-3">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground font-light leading-relaxed mb-4">
                  {service.shortDescription}
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground group-hover:text-foreground transition-colors duration-200">
                <span>Learn more</span>
                <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform duration-200" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
