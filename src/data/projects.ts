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
  },
];
