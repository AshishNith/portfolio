import { useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import gsap from "gsap";
import { services } from "@/data/services";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ServiceDetail = () => {
  const { id } = useParams();
  const service = services.find((s) => s.id === id);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".sd-animate",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" }
      );
    }, pageRef);
    return () => ctx.revert();
  }, [id]);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Service not found.</p>
      </div>
    );
  }

  return (
    <div ref={pageRef} className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-32">
        <div className="max-w-3xl mx-auto px-6">
          <Link
            to="/#services"
            className="sd-animate inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-12"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to services
          </Link>

          <h1 className="sd-animate text-4xl md:text-5xl font-light tracking-tighter mb-6">
            {service.title}
          </h1>
          <p className="sd-animate text-lg text-muted-foreground font-light leading-relaxed mb-16">
            {service.fullDescription}
          </p>

          {/* Features */}
          <div className="sd-animate mb-12">
            <h2 className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">
              Features
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {service.features.map((f) => (
                <div key={f} className="flex items-start gap-3">
                  <Check className="h-4 w-4 text-foreground mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground font-light">{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Use Cases */}
          <div className="sd-animate mb-12">
            <h2 className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">
              Use Cases
            </h2>
            <div className="space-y-3">
              {service.useCases.map((uc) => (
                <div key={uc} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground mt-2 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground font-light">{uc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Deliverables */}
          <div className="sd-animate mb-16">
            <h2 className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">
              What You Get
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {service.deliverables.map((d) => (
                <div key={d} className="p-4 bg-secondary/50 rounded-lg border border-border">
                  <span className="text-sm font-light">{d}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="sd-animate text-center py-12 border-t border-border">
            <p className="text-xl font-light tracking-tight mb-4">
              Interested in {service.title.toLowerCase()}?
            </p>
            <Link
              to="/contact"
              className="inline-block px-8 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:opacity-90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ServiceDetail;
