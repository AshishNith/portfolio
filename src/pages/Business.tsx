import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    ArrowRight,
    Zap,
    TrendingUp,
    Clock,
    DollarSign,
    Users,
    BarChart3,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { clients } from "@/data/clients";

gsap.registerPlugin(ScrollTrigger);

const solutions = [
    {
        icon: Zap,
        title: "AI Voice Agents",
        description:
            "Automated calling systems that handle sales, support, and appointment booking 24/7. Never miss a lead again.",
        results: "500+ calls/day, 40% conversion rate",
    },
    {
        icon: TrendingUp,
        title: "Lead Generation Automation",
        description:
            "Multi-channel outreach systems that generate qualified leads on autopilot through LinkedIn and email.",
        results: "300+ leads/month, 45% open rate",
    },
    {
        icon: Clock,
        title: "Customer Support AI",
        description:
            "Intelligent chatbots that resolve 70% of customer inquiries instantly across WhatsApp, web, and email.",
        results: "70% ticket reduction, <30s response time",
    },
    {
        icon: Users,
        title: "Sales & CRM Automation",
        description:
            "End-to-end automation of lead qualification, follow-ups, and pipeline management so your team focuses on closing.",
        results: "20 hours/week saved per rep",
    },
    {
        icon: DollarSign,
        title: "Operations Automation",
        description:
            "Process automation for scheduling, invoicing, reminders, and admin tasks that drain your team's productivity.",
        results: "30+ hours/week saved",
    },
    {
        icon: BarChart3,
        title: "Custom AI Solutions",
        description:
            "Tailored AI systems designed specifically for your business challenges, from forecasting to workflow optimization.",
        results: "Custom ROI per project",
    },
];

const benefits = [
    {
        stat: "3-5x",
        label: "Average ROI",
        description: "Most systems pay for themselves within 30-60 days",
    },
    {
        stat: "70%",
        label: "Cost Reduction",
        description: "On average across customer support and operations",
    },
    {
        stat: "24/7",
        label: "Availability",
        description: "AI agents work while you sleep",
    },
    {
        stat: "30d",
        label: "Time to Deploy",
        description: "From kickoff to production in under a month",
    },
];

const process = [
    {
        step: "01",
        title: "Discovery Call",
        description:
            "We analyze your bottlenecks and identify the highest ROI automation opportunities.",
    },
    {
        step: "02",
        title: "Custom Strategy",
        description:
            "You get a detailed plan showing exactly what we'll build, timelines, and projected ROI.",
    },
    {
        step: "03",
        title: "Build & Deploy",
        description:
            "We build, test, and deploy your AI systems with full integration into your existing tools.",
    },
    {
        step: "04",
        title: "Scale & Optimize",
        description:
            "Ongoing monitoring, optimization, and scaling to maximize your ROI over time.",
    },
];

const Business = () => {
    const pageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        window.scrollTo(0, 0);
        if (!pageRef.current) return;
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".biz-hero",
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" }
            );
            gsap.fromTo(
                ".biz-solution",
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    stagger: 0.1,
                    scrollTrigger: { trigger: ".biz-solution", start: "top 88%" },
                }
            );
            gsap.fromTo(
                ".biz-benefit",
                { opacity: 0, scale: 0.95 },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.5,
                    stagger: 0.08,
                    scrollTrigger: { trigger: ".biz-benefit", start: "top 88%" },
                }
            );
            gsap.fromTo(
                ".biz-process",
                { opacity: 0, x: -30 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.6,
                    stagger: 0.12,
                    scrollTrigger: { trigger: ".biz-process", start: "top 88%" },
                }
            );
            gsap.fromTo(
                ".biz-testimonial",
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    stagger: 0.1,
                    scrollTrigger: { trigger: ".biz-testimonial", start: "top 88%" },
                }
            );
        }, pageRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={pageRef} className="min-h-screen">
            <Navbar />

            {/* Hero */}
            <section className="pt-32 pb-20 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <p className="biz-hero text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">
                        For Business Leaders
                    </p>
                    <h1 className="biz-hero text-5xl md:text-6xl lg:text-7xl font-light tracking-tighter mb-8">
                        Scale your business with{" "}
                        <span className="font-medium">AI automation</span>
                    </h1>
                    <p className="biz-hero text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl mx-auto mb-12">
                        I build AI systems that eliminate bottlenecks, reduce costs, and let
                        your team focus on what humans do best — while AI handles the rest.
                    </p>
                    <div className="biz-hero flex items-center justify-center gap-5 flex-wrap">
                        <Link
                            to="/contact"
                            className="px-8 py-3.5 bg-primary text-primary-foreground text-sm font-semibold rounded-lg hover:opacity-90 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                        >
                            Book a Strategy Call
                        </Link>
                        <a
                            href="#solutions"
                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                            See Solutions
                        </a>
                    </div>
                </div>
            </section>

            {/* Benefits Stats */}
            <section className="py-16 px-6 bg-secondary/30">
                <div className="max-w-5xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {benefits.map((b, i) => (
                            <div key={i} className="biz-benefit text-center">
                                <p className="text-4xl md:text-5xl font-light tracking-tighter mb-2">
                                    {b.stat}
                                </p>
                                <p className="text-xs font-medium uppercase tracking-wider mb-2">
                                    {b.label}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {b.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Solutions Grid */}
            <section id="solutions" className="py-28 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-light tracking-tighter mb-4">
                            What we build
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Proven AI automation solutions that deliver measurable ROI
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {solutions.map((solution, i) => (
                            <div
                                key={i}
                                className="biz-solution bg-card border border-border rounded-xl p-6 hover:border-foreground/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5"
                            >
                                <solution.icon className="h-8 w-8 text-muted-foreground mb-4" />
                                <h3 className="text-lg font-medium tracking-tight mb-3">
                                    {solution.title}
                                </h3>
                                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                                    {solution.description}
                                </p>
                                <p className="text-xs bg-secondary text-muted-foreground px-3 py-1.5 rounded-full inline-block">
                                    {solution.results}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="py-28 px-6 bg-secondary/30">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-light tracking-tighter mb-4">
                            How we work
                        </h2>
                        <p className="text-muted-foreground">
                            From strategy to scale in 4 steps
                        </p>
                    </div>
                    <div className="space-y-8">
                        {process.map((p, i) => (
                            <div key={i} className="biz-process flex gap-6 items-start">
                                <span className="text-5xl font-light text-muted-foreground/30 tracking-tighter flex-shrink-0">
                                    {p.step}
                                </span>
                                <div className="pt-2">
                                    <h3 className="text-xl font-medium tracking-tight mb-2">
                                        {p.title}
                                    </h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {p.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Client Testimonials */}
            <section className="py-28 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-light tracking-tighter mb-4">
                            Client results
                        </h2>
                        <p className="text-muted-foreground">
                            Real businesses, real impact
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        {clients.slice(0, 4).map((client) => (
                            <div
                                key={client.id}
                                className="biz-testimonial bg-card border border-border rounded-xl p-6"
                            >
                                <p className="text-sm text-muted-foreground leading-relaxed mb-4 italic">
                                    "{client.testimonial}"
                                </p>
                                <div className="border-t border-border pt-4">
                                    <p className="text-sm font-medium">{client.author}</p>
                                    <p className="text-xs text-muted-foreground mb-2">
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

            {/* Final CTA */}
            <section className="py-20 px-6">
                <div className="max-w-3xl mx-auto bg-primary text-primary-foreground rounded-2xl p-12 text-center">
                    <h2 className="text-3xl md:text-4xl font-light tracking-tighter mb-6">
                        Ready to scale with AI?
                    </h2>
                    <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
                        Book a 30-minute strategy call. We'll analyze your bottlenecks and
                        show you exactly where AI can deliver the highest ROI.
                    </p>
                    <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary-foreground text-primary text-sm font-semibold rounded-lg hover:opacity-90 transition-all duration-300"
                    >
                        Schedule Your Call
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Business;
