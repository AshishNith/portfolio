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
        ".services-heading",
        { opacity: 0, clipPath: "inset(0 0 100% 0)" },
        {
          opacity: 1, clipPath: "inset(0 0 0% 0)", duration: 1,
          scrollTrigger: { trigger: ".services-heading", start: "top 85%" },
        }
      );
      gsap.fromTo(
        ".service-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.12,
          scrollTrigger: { trigger: ".service-card", start: "top 88%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={ref} className="py-28 lg:py-36 relative">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="flex items-end justify-between mb-16">
          <div>
            <span className="text-7xl lg:text-8xl font-bold text-muted-foreground/20 tracking-tighter select-none">
              02
            </span>
            <h2 className="services-heading text-3xl md:text-4xl font-bold tracking-tighter -mt-2">
              What I build
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {services.map((service, index) => (
            <Link
              key={service.id}
              to={`/services/${service.id}`}
              className="service-card group relative bg-card border border-border rounded-xl p-7 md:p-8 hover:border-foreground/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
            >
              {/* Number */}
              <span className="text-5xl font-bold text-muted-foreground/10 group-hover:text-muted-foreground/20 transition-colors absolute top-6 right-6 select-none">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Accent left border */}
              <div className="absolute top-6 left-0 w-1 h-8 bg-foreground rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                <h3 className="text-lg font-semibold tracking-tight mb-3 pr-16">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {service.shortDescription}
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground group-hover:text-foreground group-hover:gap-3 transition-all duration-200">
                <span>Explore</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
