import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import portrait from "@/assets/portrait-nobg.png";
import { personal } from "@/data/personal";

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-label",
        { opacity: 0, y: 30, skewY: 2 },
        { opacity: 1, y: 0, skewY: 0, duration: 0.8 }
      )
        .fromTo(
          ".hero-heading",
          { opacity: 0, y: 60, clipPath: "inset(100% 0 0 0)" },
          { opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)", duration: 1.2 },
          "-=0.4"
        )
        .fromTo(
          ".hero-tagline",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          ".hero-stat",
          { opacity: 0, y: 20, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.15 },
          "-=0.4"
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
          "-=0.3"
        )
        .fromTo(
          portraitRef.current,
          { opacity: 0, scale: 0.9, x: 40 },
          { opacity: 1, scale: 1, x: 0, duration: 1.2, ease: "power2.out" },
          0.3
        )
        .fromTo(
          ".hero-portrait-glow",
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 1.5, ease: "power2.out" },
          0.5
        )
        .fromTo(
          scrollRef.current,
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.3"
        );

      // Floating animation for portrait
      gsap.to(portraitRef.current, {
        y: -12,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="min-h-screen flex items-center pt-14 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/[0.02] rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] bg-primary/[0.03] rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left content */}
          <div ref={textRef} className="order-2 lg:order-1">
            <p className="hero-label text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">
              Full Stack • AI Agent Developer
            </p>
            <h1 className="hero-heading text-6xl md:text-7xl lg:text-8xl font-light tracking-tighter mb-4">
              Hello.
            </h1>
            <p className="hero-tagline text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-lg mb-10">
              I'm <span className="text-foreground font-medium">{personal.name}</span>, {personal.description}
            </p>

            {/* Stats */}
            <div ref={statsRef} className="flex gap-12 mb-10">
              {personal.stats.map((stat) => (
                <div key={stat.label} className="hero-stat">
                  <p className="text-3xl font-light tracking-tighter">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div ref={ctaRef} className="flex items-center gap-6">
              <Link
                to="/contact"
                className="hero-cta px-6 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:opacity-90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5"
              >
                Book a Call
              </Link>
              <a
                href="#work"
                className="hero-cta text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 link-underline"
              >
                View Work
              </a>
            </div>
          </div>

          {/* Right portrait */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end relative">
            {/* Glow behind portrait */}
            <div className="hero-portrait-glow absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 md:w-72 md:h-72 rounded-full bg-gradient-to-br from-primary/10 to-primary/5 blur-2xl" />
            </div>
            <div
              ref={portraitRef}
              className="w-72 md:w-80 lg:w-[400px] relative z-10"
            >
              <img
                src={portrait}
                alt={`${personal.name} portrait`}
                className="w-full h-auto drop-shadow-2xl"
              />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div ref={scrollRef} className="flex justify-center mt-16">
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
