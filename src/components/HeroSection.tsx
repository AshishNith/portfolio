import { ArrowDown } from "lucide-react";
import portrait from "@/assets/portrait.jpg";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center pt-14">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="order-2 lg:order-1">
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6 animate-fade-up">
              Full Stack • AI Agent Developer
            </p>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-light tracking-tighter mb-6 animate-fade-up-delay-1">
              Hello.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-lg mb-10 animate-fade-up-delay-2">
              I build AI systems that work while you sleep. AI Agent Developer &
              Founder building automation-first businesses.
            </p>

            {/* Stats */}
            <div className="flex gap-12 mb-10 animate-fade-up-delay-2">
              <div>
                <p className="text-3xl font-light tracking-tighter">50+</p>
                <p className="text-xs text-muted-foreground mt-1">AI Agents Built</p>
              </div>
              <div>
                <p className="text-3xl font-light tracking-tighter">100+</p>
                <p className="text-xs text-muted-foreground mt-1">Projects Delivered</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex items-center gap-6 animate-fade-up-delay-3">
              <a
                href="#contact"
                className="px-6 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:opacity-90 transition-opacity duration-200"
              >
                Book a Call
              </a>
              <a
                href="#work"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 link-underline"
              >
                View Work
              </a>
            </div>
          </div>

          {/* Right portrait */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end animate-fade-up-delay-1">
            <div className="w-72 md:w-80 lg:w-96 aspect-[3/4] overflow-hidden rounded-lg">
              <img
                src={portrait}
                alt="Portrait"
                className="w-full h-full object-cover grayscale"
              />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-16 animate-fade-up-delay-3">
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
