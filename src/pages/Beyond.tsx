import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, MapPin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { beyond } from "@/data/beyond";

gsap.registerPlugin(ScrollTrigger);

const Beyond = () => {
    const pageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        window.scrollTo(0, 0);
        if (!pageRef.current) return;
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".bd-animate",
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" }
            );

            // Editorial cards — alternate slide direction
            document.querySelectorAll(".bd-editorial").forEach((el, i) => {
                gsap.fromTo(
                    el,
                    { opacity: 0, x: i % 2 === 0 ? -40 : 40 },
                    {
                        opacity: 1,
                        x: 0,
                        duration: 0.8,
                        ease: "power3.out",
                        scrollTrigger: { trigger: el, start: "top 85%" },
                    }
                );
            });

            gsap.fromTo(
                ".bd-hobby",
                { opacity: 0, scale: 0.95 },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.5,
                    stagger: 0.08,
                    scrollTrigger: { trigger: ".bd-hobby", start: "top 88%" },
                }
            );

            gsap.fromTo(
                ".bd-place",
                { opacity: 0, y: 20 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.5,
                    stagger: 0.06,
                    scrollTrigger: { trigger: ".bd-place", start: "top 90%" },
                }
            );
        }, pageRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={pageRef} className="min-h-screen">
            <Navbar />
            <main className="pt-24 pb-32">
                <div className="max-w-5xl mx-auto px-6">
                    {/* Header */}
                    <Link
                        to="/"
                        className="bd-animate inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-12"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back home
                    </Link>

                    <h1 className="bd-animate text-5xl md:text-6xl lg:text-7xl font-light tracking-tighter mb-6">
                        Beyond the code.
                    </h1>
                    <p className="bd-animate text-lg text-muted-foreground font-light leading-relaxed max-w-2xl mb-24">
                        {beyond.intro}
                    </p>

                    {/* ── Things I Love — Editorial Layout ──────────────── */}
                    <section className="mb-32">
                        <p className="bd-animate text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">
                            01
                        </p>
                        <h2 className="bd-animate text-3xl md:text-4xl font-light tracking-tighter mb-16">
                            Things I love
                        </h2>

                        <div className="space-y-16 md:space-y-20">
                            {beyond.interests.map((item, i) => (
                                <Link
                                    key={item.id}
                                    to={`/beyond/${item.id}`}
                                    className={`bd-editorial flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                        } gap-8 md:gap-12 items-center group`}
                                >
                                    {/* Image */}
                                    <div className="w-full md:w-1/2 overflow-hidden rounded-2xl">
                                        <img
                                            src={item.image}
                                            alt={item.label}
                                            className="w-full aspect-[4/3] object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-[1.03]"
                                            loading="lazy"
                                        />
                                    </div>
                                    {/* Text */}
                                    <div className="w-full md:w-1/2">
                                        <span className="text-2xl mb-3 block">{item.emoji}</span>
                                        <h3 className="text-xl font-medium tracking-tight mb-3 group-hover:text-foreground transition-colors">
                                            {item.label}
                                        </h3>
                                        <p className="text-muted-foreground leading-relaxed text-[15px] mb-4">
                                            {item.description}
                                        </p>
                                        <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                                            Read more →
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>

                    {/* ── Hobbies — Bento Grid ──────────────────────────── */}
                    <section className="mb-32">
                        <p className="bd-animate text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">
                            02
                        </p>
                        <h2 className="bd-animate text-3xl md:text-4xl font-light tracking-tighter mb-16">
                            Hobbies
                        </h2>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {beyond.hobbies.map((item, i) => {
                                const isLarge = i === 0 || i === beyond.hobbies.length - 1;
                                return (
                                    <Link
                                        key={item.id}
                                        to={`/beyond/${item.id}`}
                                        className={`bd-hobby group relative overflow-hidden rounded-2xl ${isLarge ? "md:col-span-2" : ""
                                            }`}
                                    >
                                        <img
                                            src={item.image}
                                            alt={item.label}
                                            className={`w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-[1.03] ${isLarge ? "aspect-[2/1]" : "aspect-square"
                                                }`}
                                            loading="lazy"
                                        />
                                        {/* Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-5 md:p-6">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-lg">{item.emoji}</span>
                                                <h3 className="text-white text-sm font-semibold tracking-tight">
                                                    {item.label}
                                                </h3>
                                            </div>
                                            <p className="text-white/70 text-xs leading-relaxed max-w-sm">
                                                {item.description}
                                            </p>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </section>

                    {/* ── Places I've Been — Image + Overlay Grid ────────── */}
                    <section>
                        <p className="bd-animate text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">
                            03
                        </p>
                        <h2 className="bd-animate text-3xl md:text-4xl font-light tracking-tighter mb-16">
                            Places I've been
                        </h2>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                            {beyond.travel.map((place) => (
                                <Link
                                    key={place.id}
                                    to={`/beyond/${place.id}`}
                                    className="bd-place group relative overflow-hidden rounded-xl"
                                >
                                    <img
                                        src={place.image}
                                        alt={place.city}
                                        className="w-full aspect-[4/5] object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-[1.03]"
                                        loading="lazy"
                                    />
                                    {/* Dark overlay with text */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent flex flex-col justify-end p-4">
                                        <div className="flex items-center gap-1.5 mb-0.5">
                                            <MapPin className="h-3 w-3 text-white/70 flex-shrink-0" />
                                            <h3 className="text-white text-sm font-semibold tracking-tight">
                                                {place.city}
                                            </h3>
                                        </div>
                                        <p className="text-white/50 text-[10px] uppercase tracking-wider">
                                            {place.country}
                                        </p>
                                        <p className="text-white/70 text-xs leading-relaxed mt-2 max-h-0 overflow-hidden group-hover:max-h-20 transition-all duration-500">
                                            {place.note}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Beyond;
