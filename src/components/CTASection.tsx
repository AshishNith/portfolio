import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CTASection = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cta-heading",
        { opacity: 0, y: 50, scale: 0.97 },
        {
          opacity: 1, y: 0, scale: 1, duration: 1,
          scrollTrigger: { trigger: ".cta-heading", start: "top 85%" },
        }
      );
      gsap.fromTo(
        ".cta-sub",
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.6,
          scrollTrigger: { trigger: ".cta-sub", start: "top 85%" },
        }
      );
      gsap.fromTo(
        ".cta-btn",
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.1,
          scrollTrigger: { trigger: ".cta-btn", start: "top 90%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={ref} className="py-32">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="cta-heading text-4xl md:text-5xl font-light tracking-tighter mb-6">
          Let's build something intelligent.
        </h2>
        <p className="cta-sub text-muted-foreground font-light mb-10">
          Ready to automate your business with AI? Let's talk.
        </p>
        <div className="flex items-center justify-center gap-6">
          <Link
            to="/contact"
            className="cta-btn px-8 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:opacity-90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5"
          >
            Book a Call
          </Link>
          <Link
            to="/contact"
            className="cta-btn text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 link-underline"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
