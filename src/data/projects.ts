export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  challenge: string;
  solution: string;
  results: string[];
  techStack: string[];
  category: string;
  metrics?: { label: string; value: string }[];
  images?: {
    hero: string;
    gallery?: string[];
  };
  client?: {
    name: string;
    industry: string;
    testimonial?: string;
  };
  keyFeatures?: string[];
}

export const projects: Project[] = [
  {
    id: "ai-calling-agent",
    title: "AI Calling Agent for Service Businesses",
    shortDescription:
      "Automated outbound and inbound voice agent handling 500+ calls/day with 40% conversion rate.",
    fullDescription:
      "Built an end-to-end AI voice agent system for service businesses that handles both inbound and outbound calls. The system uses advanced NLP to understand customer intent, qualify leads, and book appointments — all without human intervention.",
    challenge:
      "Service businesses were losing 60% of inbound leads due to missed calls and slow follow-ups. Manual outbound calling was expensive and inconsistent.",
    solution:
      "Designed a multi-agent voice system powered by LLMs with real-time speech processing, intelligent call routing, and CRM integration. The agent handles objections, answers FAQs, and seamlessly transfers complex cases to humans.",
    results: [
      "500+ calls handled per day automatically",
      "40% conversion rate on outbound campaigns",
      "60% reduction in missed leads",
      "3x ROI within the first month",
    ],
    techStack: ["Voice AI", "LLMs", "Python", "FastAPI", "Twilio", "CRM APIs"],
    category: "Voice AI",
    metrics: [
      { label: "Calls/Day", value: "500+" },
      { label: "Conversion", value: "40%" },
      { label: "ROI", value: "3x" },
    ],
    images: {
      hero: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=500&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1579389083078-4e7018379f7e?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=600&h=400&fit=crop",
      ],
    },
    client: {
      name: "ServicePro Solutions",
      industry: "Home Services",
      testimonial:
        "This AI agent transformed our business. We went from missing half our calls to capturing every single lead. The ROI was instant.",
    },
    keyFeatures: [
      "Natural conversation flow with contextual understanding",
      "Real-time CRM integration and appointment booking",
      "Intelligent escalation to human agents when needed",
      "Multi-language support for diverse customer base",
    ],
  },
  {
    id: "lead-generation-agent",
    title: "Lead Generation AI Agent",
    shortDescription:
      "LinkedIn + Email automation system generating qualified leads on autopilot for B2B companies.",
    fullDescription:
      "Created an intelligent lead generation system that combines LinkedIn outreach with personalized email campaigns. The AI agent identifies ideal prospects, crafts personalized messages, and nurtures leads through the funnel automatically.",
    challenge:
      "B2B companies were spending 20+ hours per week on manual prospecting with inconsistent results and low response rates.",
    solution:
      "Built a multi-channel AI agent that scrapes and enriches prospect data, generates hyper-personalized outreach sequences, and intelligently follows up based on engagement signals.",
    results: [
      "300+ qualified leads generated monthly",
      "45% open rate on cold outreach",
      "12% response rate (3x industry average)",
      "20 hours/week saved per sales rep",
    ],
    techStack: ["Python", "LLMs", "LinkedIn API", "Email APIs", "PostgreSQL"],
    category: "Automation",
    metrics: [
      { label: "Leads/Month", value: "300+" },
      { label: "Open Rate", value: "45%" },
      { label: "Time Saved", value: "20h/wk" },
    ],
    images: {
      hero: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&h=400&fit=crop",
      ],
    },
    client: {
      name: "TechGrowth Partners",
      industry: "B2B SaaS",
      testimonial:
        "Our pipeline increased 3x in the first quarter. The personalization is so good, prospects think each message was written by hand.",
    },
    keyFeatures: [
      "AI-powered prospect research and enrichment",
      "Hyper-personalized message generation at scale",
      "Multi-touch sequences across LinkedIn and email",
      "Engagement tracking and intelligent follow-up timing",
    ],
  },
  {
    id: "clinic-automation",
    title: "Clinic Automation System",
    shortDescription:
      "End-to-end patient booking, follow-up, and CRM automation for healthcare providers.",
    fullDescription:
      "Developed a comprehensive automation system for healthcare clinics that handles patient scheduling, automated reminders, follow-up sequences, and complete CRM management. The system reduced no-shows by 50% and freed up staff for patient care.",
    challenge:
      "Clinics were drowning in administrative tasks — manual scheduling, reminder calls, follow-ups, and patient data management consumed 30+ hours per week.",
    solution:
      "Created an integrated system with AI-powered scheduling, automated WhatsApp/SMS reminders, intelligent follow-up sequences, and a unified patient CRM dashboard.",
    results: [
      "50% reduction in no-shows",
      "30 hours/week saved in admin work",
      "95% patient satisfaction score",
      "Automated follow-ups for 2000+ patients",
    ],
    techStack: [
      "Node.js",
      "React",
      "WhatsApp API",
      "Twilio",
      "PostgreSQL",
      "n8n",
    ],
    category: "Healthcare",
    metrics: [
      { label: "No-show ↓", value: "50%" },
      { label: "Hours Saved", value: "30/wk" },
      { label: "Patients", value: "2000+" },
    ],
    images: {
      hero: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=500&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=600&h=400&fit=crop",
      ],
    },
    client: {
      name: "WellCare Clinics",
      industry: "Healthcare",
      testimonial:
        "Our staff can finally focus on patient care instead of answering phones. No-shows dropped dramatically, and our patients love the automated reminders.",
    },
    keyFeatures: [
      "Smart scheduling with conflict detection",
      "Automated WhatsApp/SMS appointment reminders",
      "Intelligent patient follow-up workflows",
      "Unified dashboard for patient history and communications",
    ],
  },
  {
    id: "ai-customer-support",
    title: "AI-Powered Customer Support",
    shortDescription:
      "WhatsApp + web chat agent reducing support tickets by 70% for an e-commerce brand.",
    fullDescription:
      "Built a multi-channel AI support agent for a growing e-commerce brand. The agent handles order inquiries, returns, product recommendations, and FAQs across WhatsApp and web chat — escalating only the most complex issues to human agents.",
    challenge:
      "The e-commerce brand was receiving 500+ support tickets daily, with an average response time of 4 hours. Customer satisfaction was declining and support costs were rising.",
    solution:
      "Deployed an AI agent trained on the brand's knowledge base with RAG capabilities, connected to order management and inventory systems. The agent resolves issues in real-time with contextual, personalized responses.",
    results: [
      "70% reduction in support tickets",
      "Average response time: under 30 seconds",
      "92% customer satisfaction score",
      "$15K/month saved in support costs",
    ],
    techStack: [
      "LLMs",
      "RAG",
      "WhatsApp API",
      "Node.js",
      "Vector DB",
      "React",
    ],
    category: "Customer Support",
    metrics: [
      { label: "Tickets ↓", value: "70%" },
      { label: "Response", value: "<30s" },
      { label: "Savings", value: "$15K/mo" },
    ],
    images: {
      hero: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop",
      ],
    },
    client: {
      name: "StyleHub Commerce",
      industry: "E-commerce",
      testimonial:
        "Our customers get instant answers 24/7, and our support team can focus on complex issues. Customer satisfaction went up, costs went down.",
    },
    keyFeatures: [
      "Real-time order tracking and status updates",
      "Product recommendations based on customer history",
      "RAG-powered knowledge base for accurate responses",
      "Seamless handoff to human agents when needed",
    ],
  },
];
