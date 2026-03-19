import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { personal } from "@/data/personal";

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-tagline",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 }
      )
        .fromTo(
          ".hero-heading-line",
          { opacity: 0, y: 80, clipPath: "inset(100% 0 0 0)" },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0% 0 0 0)",
            duration: 1,
            stagger: 0.15,
          },
          "-=0.3"
        )
        .fromTo(
          ".hero-intro",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.3"
        )
        .fromTo(
          ".hero-stat",
          { opacity: 0, y: 20, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.15 },
          "-=0.3"
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
          "-=0.2"
        )
        .fromTo(
          ".hero-scroll",
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.2"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center pt-14 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/[0.02] rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/3 w-[300px] h-[300px] bg-primary/[0.03] rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto mt-10 px-6 w-full relative z-10">
        {/* Role label */}
        {/* <p className="hero-tagline text-xs tracking-[0.3em] uppercase text-muted-foreground mb-8">
          {personal.title}
        </p> */}

        {/* Big statement heading */}
        <h1 className="mb-10">
          <span className="hero-heading-line block text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light tracking-tighter leading-[1.05]">
            I build AI systems
          </span>
          <span className="hero-heading-line block text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light tracking-tighter leading-[1.05]">
            that work while
          </span>
          <span className="hero-heading-line block text-5xl md:text-6xl lg:text-7xl xl:text-8xl tracking-tighter leading-[1.05] font-medium">
            you sleep.
          </span>
        </h1>

        {/* Brief intro */}
        <p className="hero-intro text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-xl mb-12">
          I'm {personal.name} — founder, builder, and automation obsessive.
          I design intelligent systems that let businesses scale
          beyond what human effort alone can achieve.
        </p>

        {/* Stats */}
        <div className="flex gap-12 mb-12">
          {personal.stats.map((stat) => (
            <div key={stat.label} className="hero-stat">
              <p className="text-3xl font-light tracking-tighter">
                {stat.value}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex items-center gap-6">
          <Link
            to="/contact"
            className="hero-cta px-6 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:opacity-90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5"
          >
            Get in Touch
          </Link>
          <a
            href="#work"
            className="hero-cta text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 link-underline"
          >
            See My Work
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="hero-scroll flex justify-center mt-20">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            <span className="text-xs">Scroll down</span>
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
