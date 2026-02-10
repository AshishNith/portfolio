import { useEffect, useRef, useState } from "react";

const CTASection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="py-32">
      <div
        ref={ref}
        className={`max-w-3xl mx-auto px-6 text-center transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <h2 className="text-4xl md:text-5xl font-light tracking-tighter mb-6">
          Let's build something intelligent.
        </h2>
        <p className="text-muted-foreground font-light mb-10">
          Ready to automate your business with AI? Let's talk.
        </p>
        <div className="flex items-center justify-center gap-6">
          <a
            href="#"
            className="px-8 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:opacity-90 transition-opacity duration-200"
          >
            Book a Call
          </a>
          <a
            href="mailto:hello@example.com"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 link-underline"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
