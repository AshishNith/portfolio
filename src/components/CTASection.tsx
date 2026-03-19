import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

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
    <section id="contact" ref={ref} className="relative overflow-hidden">
      <div className="bg-primary text-primary-foreground py-28 lg:py-36 relative">
        {/* Subtle decorative blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-foreground/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary-foreground/3 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        </div>

        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <h2 className="cta-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-6">
            Let's build something <em className="not-italic font-light">intelligent</em>.
          </h2>
          <p className="cta-sub text-primary-foreground/60 text-lg font-light mb-12">
            Ready to automate your business with AI? Let's talk.
          </p>
          <div className="flex items-center justify-center gap-5 flex-wrap">
            <Link
              to="/contact"
              className="cta-btn inline-flex items-center gap-2 px-8 py-3.5 bg-primary-foreground text-primary text-sm font-semibold rounded-lg hover:opacity-90 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
            >
              Book a Call
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="cta-btn text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors duration-200 font-medium border border-primary-foreground/20 px-6 py-3.5 rounded-lg hover:border-primary-foreground/40"
            >
              Send a Message
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
