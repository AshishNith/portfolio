import { useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Quote } from "lucide-react";
import gsap from "gsap";
import { projects } from "@/data/projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".pd-animate",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" }
      );
      gsap.fromTo(
        ".pd-hero-img",
        { opacity: 0, scale: 1.05 },
        { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" }
      );
      gsap.fromTo(
        ".pd-gallery-img",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          scrollTrigger: { trigger: ".pd-gallery-img", start: "top 90%" },
        }
      );
    }, pageRef);
    return () => ctx.revert();
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Project not found.</p>
      </div>
    );
  }

  return (
    <div ref={pageRef} className="min-h-screen">
      <Navbar />
      <main className="pt-16 pb-32">
        {/* Hero Image */}
        {project.images?.hero && (
          <div className="relative w-full h-[40vh] md:h-[60vh] overflow-hidden mb-16">
            <img
              src={project.images.hero}
              alt={project.title}
              className="pd-hero-img w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          </div>
        )}

        <div className="max-w-4xl mx-auto px-6">
          <Link
            to="/#work"
            className="pd-animate inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-12"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to projects
          </Link>

          <span className="pd-animate block text-[10px] tracking-widest uppercase text-muted-foreground mb-4">
            {project.category}
          </span>
          <h1 className="pd-animate text-4xl md:text-5xl lg:text-6xl font-light tracking-tighter mb-6">
            {project.title}
          </h1>
          <p className="pd-animate text-lg md:text-xl text-muted-foreground font-light leading-relaxed mb-16">
            {project.fullDescription}
          </p>

          {/* Client Info */}
          {project.client && (
            <div className="pd-animate bg-secondary/50 border border-border rounded-xl p-6 md:p-8 mb-16">
              <div className="flex items-start gap-4 mb-4">
                <Quote className="h-6 w-6 text-muted-foreground flex-shrink-0" />
                <div>
                  <p className="text-sm md:text-base italic text-muted-foreground leading-relaxed mb-4">
                    "{project.client.testimonial}"
                  </p>
                  <p className="text-sm font-medium">{project.client.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {project.client.industry}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Metrics */}
          {project.metrics && (
            <div className="pd-animate grid grid-cols-3 gap-6 mb-16 py-8 border-y border-border">
              {project.metrics.map((m) => (
                <div key={m.label} className="text-center">
                  <p className="text-3xl md:text-4xl font-light tracking-tighter">
                    {m.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Challenge */}
          <div className="pd-animate mb-12">
            <h2 className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
              The Challenge
            </h2>
            <p className="text-muted-foreground font-light leading-relaxed">
              {project.challenge}
            </p>
          </div>

          {/* Solution */}
          <div className="pd-animate mb-12">
            <h2 className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
              The Solution
            </h2>
            <p className="text-muted-foreground font-light leading-relaxed mb-6">
              {project.solution}
            </p>
            {/* Key Features */}
            {project.keyFeatures && (
              <ul className="space-y-3 mt-6">
                {project.keyFeatures.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-foreground mt-2 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Gallery Images */}
          {project.images?.gallery && project.images.gallery.length > 0 && (
            <div className="pd-animate grid md:grid-cols-2 gap-4 mb-12">
              {project.images.gallery.map((img, i) => (
                <div
                  key={i}
                  className="pd-gallery-img overflow-hidden rounded-xl"
                >
                  <img
                    src={img}
                    alt={`${project.title} screenshot ${i + 1}`}
                    className="w-full aspect-video object-cover grayscale hover:grayscale-0 transition-all duration-500"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          )}

          {/* Results */}
          <div className="pd-animate mb-12">
            <h2 className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
              Results
            </h2>
            <ul className="space-y-3">
              {project.results.map((r, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-muted-foreground font-light"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground mt-2 flex-shrink-0" />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="pd-animate">
            <h2 className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
              Tech Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((t) => (
                <span
                  key={t}
                  className="text-xs text-muted-foreground bg-secondary px-3 py-1.5 rounded-full border border-border"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProjectDetail;
