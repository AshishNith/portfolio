import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

const WorkSection = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".work-label",
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, duration: 0.6,
          scrollTrigger: { trigger: ".work-label", start: "top 85%" },
        }
      );
      gsap.fromTo(
        ".work-heading",
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8,
          scrollTrigger: { trigger: ".work-heading", start: "top 85%" },
        }
      );
      gsap.fromTo(
        ".work-item",
        { opacity: 0, x: -20 },
        {
          opacity: 1, x: 0, duration: 0.6, stagger: 0.12,
          scrollTrigger: { trigger: ".work-item", start: "top 85%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={ref} className="py-32">
      <div className="max-w-6xl mx-auto px-6">
        {/* <p className="work-label text-xs tracking-[0.3em] uppercase text-muted-foreground mb-8">
          Selected Work
        </p>
        <h2 className="work-heading text-3xl md:text-4xl font-light tracking-tighter mb-16">
          Projects
        </h2> */}
        <div className="flex items-end justify-between mb-16">
          <div>
            <span className="text-7xl lg:text-8xl font-bold text-muted-foreground/20 tracking-tighter select-none">
              03
            </span>
            <h2 className="services-heading text-3xl md:text-4xl font-bold tracking-tighter -mt-2">
              Selected Work
            </h2>
          </div>
        </div>

        <div className="divide-y divide-border">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="work-item group flex items-start md:items-center justify-between py-8 hover:px-4 transition-all duration-300"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-lg font-medium tracking-tight group-hover:text-foreground transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-[10px] tracking-wider uppercase text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
                    {project.category}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground font-light">
                  {project.shortDescription}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all duration-200 mt-1 md:mt-0 ml-4 flex-shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
