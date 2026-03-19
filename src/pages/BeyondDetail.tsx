import { useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import gsap from "gsap";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { beyond } from "@/data/beyond";

const allItems = [
    ...beyond.interests,
    ...beyond.hobbies,
    ...beyond.travel.map((t) => ({
        ...t,
        label: t.city,
        emoji: "📍",
        description: t.note,
        favorite: undefined,
    })),
];

const BeyondDetail = () => {
    const { id } = useParams();
    const item = allItems.find((i) => i.id === id);
    const pageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        window.scrollTo(0, 0);
        if (!pageRef.current) return;
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".bdd-animate",
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" }
            );
            gsap.fromTo(
                ".bdd-hero-img",
                { opacity: 0, scale: 1.05 },
                { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" }
            );
            gsap.fromTo(
                ".bdd-story-p",
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, delay: 0.4, ease: "power3.out" }
            );
        }, pageRef);
        return () => ctx.revert();
    }, [id]);

    if (!item) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-muted-foreground">Not found.</p>
            </div>
        );
    }

    const isTravel = item.type === "travel";
    const travelItem = isTravel
        ? beyond.travel.find((t) => t.id === id)
        : null;

    return (
        <div ref={pageRef} className="min-h-screen">
            <Navbar />
            <main className="pt-16 pb-32">
                {/* Full-width hero image */}
                <div className="relative w-full h-[40vh] md:h-[50vh] overflow-hidden mb-12">
                    <img
                        src={item.image}
                        alt={item.label}
                        className="bdd-hero-img w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                </div>

                <div className="max-w-3xl mx-auto px-6">
                    <Link
                        to="/beyond"
                        className="bdd-animate inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to beyond
                    </Link>

                    {/* Title area */}
                    <div className="bdd-animate mb-3">
                        <span className="text-3xl">{item.emoji}</span>
                    </div>
                    <h1 className="bdd-animate text-4xl md:text-5xl font-light tracking-tighter mb-4">
                        {item.label}
                    </h1>
                    {isTravel && travelItem && (
                        <p className="bdd-animate text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">
                            {travelItem.country}
                        </p>
                    )}
                    <p className="bdd-animate text-lg text-muted-foreground font-light leading-relaxed mb-12">
                        {item.description}
                    </p>

                    {/* Divider */}
                    <div className="bdd-animate w-12 h-px bg-border mb-12" />

                    {/* Story paragraphs */}
                    <div className="space-y-6 mb-16">
                        {item.story.map((p, i) => (
                            <p
                                key={i}
                                className="bdd-story-p text-[15px] text-muted-foreground leading-relaxed"
                            >
                                {p}
                            </p>
                        ))}
                    </div>

                    {/* Favorite / quote callout */}
                    {"favorite" in item && item.favorite && (
                        <div className="bdd-animate border-l-2 border-foreground pl-6 py-2 mb-16">
                            <p className="text-sm font-medium italic">
                                {item.favorite}
                            </p>
                        </div>
                    )}

                    {/* Navigation between items */}
                    <div className="bdd-animate pt-8 border-t border-border flex items-center justify-between">
                        {(() => {
                            const currentIdx = allItems.findIndex((i) => i.id === id);
                            const prev = currentIdx > 0 ? allItems[currentIdx - 1] : null;
                            const next =
                                currentIdx < allItems.length - 1
                                    ? allItems[currentIdx + 1]
                                    : null;
                            return (
                                <>
                                    {prev ? (
                                        <Link
                                            to={`/beyond/${prev.id}`}
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            ← {prev.label}
                                        </Link>
                                    ) : (
                                        <span />
                                    )}
                                    {next ? (
                                        <Link
                                            to={`/beyond/${next.id}`}
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            {next.label} →
                                        </Link>
                                    ) : (
                                        <span />
                                    )}
                                </>
                            );
                        })()}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default BeyondDetail;
