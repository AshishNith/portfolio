import { useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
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
      <main className="pt-24 pb-32">
        <div className="max-w-3xl mx-auto px-6">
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
          <h1 className="pd-animate text-4xl md:text-5xl font-light tracking-tighter mb-6">
            {project.title}
          </h1>
          <p className="pd-animate text-lg text-muted-foreground font-light leading-relaxed mb-16">
            {project.fullDescription}
          </p>

          {/* Metrics */}
          {project.metrics && (
            <div className="pd-animate grid grid-cols-3 gap-6 mb-16 py-8 border-y border-border">
              {project.metrics.map((m) => (
                <div key={m.label} className="text-center">
                  <p className="text-3xl font-light tracking-tighter">{m.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{m.label}</p>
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
            <p className="text-muted-foreground font-light leading-relaxed">
              {project.solution}
            </p>
          </div>

          {/* Results */}
          <div className="pd-animate mb-12">
            <h2 className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
              Results
            </h2>
            <ul className="space-y-3">
              {project.results.map((r, i) => (
                <li key={i} className="flex items-start gap-3 text-muted-foreground font-light">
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
