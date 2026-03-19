import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Quote } from "lucide-react";
import { clients } from "@/data/clients";

gsap.registerPlugin(ScrollTrigger);

const ClientsSection = () => {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".clients-heading",
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    scrollTrigger: { trigger: ".clients-heading", start: "top 85%" },
                }
            );
            gsap.fromTo(
                ".client-card",
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    stagger: 0.12,
                    scrollTrigger: { trigger: ".client-card", start: "top 88%" },
                }
            );
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={ref} className="py-28 lg:py-36 bg-secondary/30">
            <div className="max-w-6xl mx-auto px-6">
                <div className="mb-16 text-center">
                    <span className="clients-heading block text-7xl lg:text-8xl font-bold text-muted-foreground/20 tracking-tighter select-none">
                        06
                    </span>
                    <h2 className="clients-heading text-3xl md:text-4xl font-bold tracking-tighter -mt-2 mb-4">
                        Trusted by founders
                    </h2>
                    <p className="clients-heading text-muted-foreground max-w-2xl mx-auto">
                        Here's what clients say about working with me
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {clients.map((client) => (
                        <div
                            key={client.id}
                            className="client-card bg-card border border-border rounded-xl p-6 hover:border-foreground/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
                        >
                            <Quote className="h-8 w-8 text-muted-foreground/30 mb-4" />
                            <p className="text-sm text-muted-foreground leading-relaxed mb-6 italic">
                                "{client.testimonial}"
                            </p>
                            <div className="border-t border-border pt-4">
                                <p className="text-sm font-medium">{client.author}</p>
                                <p className="text-xs text-muted-foreground mb-3">
                                    {client.role}, {client.name}
                                </p>
                                {client.metrics && (
                                    <p className="text-xs text-muted-foreground bg-secondary px-3 py-1.5 rounded-full inline-block">
                                        {client.metrics}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ClientsSection;
