import { useEffect, useRef, useState } from "react";

const stacks = [
  { category: "Frontend", items: "React, Next.js, Tailwind" },
  { category: "Backend", items: "Node.js, Python, FastAPI" },
  { category: "AI", items: "LLMs, Voice AI, Agents, RAG" },
  { category: "Infra", items: "APIs, Webhooks, Databases, Cloud" },
];

const TechSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-32 bg-secondary/50">
      <div
        ref={ref}
        className={`max-w-3xl mx-auto px-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-8">
          Tech & Stack
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stacks.map((stack) => (
            <div key={stack.category}>
              <h3 className="text-sm font-medium mb-2">{stack.category}</h3>
              <p className="text-sm text-muted-foreground font-light leading-relaxed">
                {stack.items}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechSection;
