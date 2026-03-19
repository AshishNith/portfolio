import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { beyond } from "@/data/beyond";

gsap.registerPlugin(ScrollTrigger);

const BeyondSection = () => {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".beyond-heading",
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    scrollTrigger: { trigger: ".beyond-heading", start: "top 85%" },
                }
            );
            gsap.fromTo(
                ".beyond-preview",
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    stagger: 0.1,
                    scrollTrigger: { trigger: ".beyond-preview", start: "top 88%" },
                }
            );
        }, ref);
        return () => ctx.revert();
    }, []);

    // Show first 3 interests as preview
    const preview = beyond.interests.slice(0, 3);

    return (
        <section ref={ref} className="py-28 lg:py-36">
            <div className="max-w-6xl mx-auto px-6">
                {/* Heading */}
                <div className="mb-12">
                    <span className="text-7xl lg:text-8xl font-bold text-muted-foreground/20 tracking-tighter select-none">
                        05
                    </span>
                    <h2 className="beyond-heading text-3xl md:text-4xl font-bold tracking-tighter -mt-2">
                        Beyond the code
                    </h2>
                    <p className="beyond-heading text-muted-foreground mt-4 max-w-lg text-[15px] leading-relaxed">
                        Building is what I do for work. Here's what I do for fun.
                    </p>
                </div>

                {/* Preview cards */}
                <div className="grid md:grid-cols-3 gap-5 mb-10">
                    {preview.map((item) => (
                        <div
                            key={item.label}
                            className="beyond-preview group rounded-xl overflow-hidden border border-border"
                        >
                            <div className="aspect-[3/2] overflow-hidden bg-secondary">
                                <img
                                    src={item.image}
                                    alt={item.label}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                                    loading="lazy"
                                />
                            </div>
                            <div className="p-4">
                                <div className="flex items-center gap-2">
                                    <span className="text-lg">{item.emoji}</span>
                                    <h3 className="text-sm font-semibold tracking-tight">
                                        {item.label}
                                    </h3>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Link to full page */}
                <Link
                    to="/beyond"
                    className="beyond-preview inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
                >
                    See hobbies, travel & more
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
        </section>
    );
};

export default BeyondSection;
