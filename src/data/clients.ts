export interface Client {
    id: string;
    name: string;
    logo?: string;
    industry: string;
    testimonial: string;
    author: string;
    role: string;
    project: string;
    metrics?: string;
}

export const clients: Client[] = [
    {
        id: "servicepro",
        name: "ServicePro Solutions",
        industry: "Home Services",
        testimonial:
            "This AI agent transformed our business. We went from missing half our calls to capturing every single lead. The ROI was instant — we saw 3x returns in the first month.",
        author: "Michael Chen",
        role: "CEO",
        project: "AI Calling Agent",
        metrics: "3x ROI, 500+ calls/day automated",
    },
    {
        id: "techgrowth",
        name: "TechGrowth Partners",
        industry: "B2B SaaS",
        testimonial:
            "Our pipeline increased 3x in the first quarter. The personalization is so good, prospects think each message was written by hand. This system completely changed our outbound game.",
        author: "Sarah Martinez",
        role: "VP of Sales",
        project: "Lead Generation Agent",
        metrics: "300+ leads/month, 45% open rate",
    },
    {
        id: "wellcare",
        name: "WellCare Clinics",
        industry: "Healthcare",
        testimonial:
            "Our staff can finally focus on patient care instead of answering phones. No-shows dropped by 50%, and our patients love the automated reminders. It's been a game-changer.",
        author: "Dr. Priya Sharma",
        role: "Medical Director",
        project: "Clinic Automation System",
        metrics: "50% fewer no-shows, 30 hours/week saved",
    },
    {
        id: "stylehub",
        name: "StyleHub Commerce",
        industry: "E-commerce",
        testimonial:
            "Our customers get instant answers 24/7, and our support team can focus on complex issues. Customer satisfaction went up, costs went down. Exactly what we needed.",
        author: "Rahul Kapoor",
        role: "Head of Operations",
        project: "AI Customer Support",
        metrics: "70% fewer tickets, $15K/month saved",
    },
    {
        id: "urbanspaces",
        name: "UrbanSpaces Realty",
        industry: "Real Estate",
        testimonial:
            "The AI agent handles property inquiries, schedules viewings, and qualifies leads while we sleep. Our agents can now focus on closing deals instead of answering the same questions repeatedly.",
        author: "Anjali Verma",
        role: "Founder",
        project: "Real Estate AI Assistant",
        metrics: "200+ qualified leads/month",
    },
    {
        id: "fitlife",
        name: "FitLife Studios",
        industry: "Fitness",
        testimonial:
            "Membership renewals are now 100% automated. Follow-ups, reminders, payment collection — everything runs on autopilot. Our retention rate increased by 35% in 6 months.",
        author: "Vikram Shah",
        role: "Owner",
        project: "Membership Automation",
        metrics: "35% better retention, 100% automation",
    },
];
