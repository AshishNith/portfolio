export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  useCases: string[];
  deliverables: string[];
  /** Id of a client project that shows this service at work. */
  example?: string;
}

export const services: Service[] = [
  {
    id: "ai-calling-agents",
    title: "AI Calling Agents",
    shortDescription:
      "Automated voice agents for sales, support, and follow-ups that handle conversations naturally.",
    fullDescription:
      "I build intelligent voice AI agents that handle inbound and outbound calls for your business. These agents can qualify leads, book appointments, handle customer support, and follow up with prospects — all with natural, human-like conversation.",
    features: [
      "Natural language understanding and generation",
      "Real-time speech processing with low latency",
      "Intelligent call routing and escalation",
      "CRM integration and data logging",
      "Custom voice and personality design",
      "Multi-language support",
    ],
    useCases: [
      "Outbound sales campaigns",
      "Appointment booking and confirmation",
      "Customer support and FAQ handling",
      "Lead qualification and scoring",
      "Payment reminders and follow-ups",
    ],
    example: "sasteghar",
    deliverables: [
      "Fully configured voice AI agent",
      "CRM/system integrations",
      "Call analytics dashboard",
      "Training and handoff documentation",
    ],
  },
  {
    id: "ai-chat-agents",
    title: "AI Chat & WhatsApp Agents",
    shortDescription:
      "Lead qualification, customer support, and booking automation across messaging platforms.",
    fullDescription:
      "I design and deploy AI chat agents that work across WhatsApp, web chat, and other messaging platforms. These agents handle customer inquiries, qualify leads, book appointments, and provide personalized recommendations — 24/7 without human intervention.",
    features: [
      "Multi-platform deployment (WhatsApp, Web, Telegram)",
      "Context-aware conversations with memory",
      "RAG-powered knowledge base integration",
      "Seamless human handoff when needed",
      "Rich media support (images, documents, buttons)",
      "Analytics and conversation insights",
    ],
    useCases: [
      "E-commerce customer support",
      "Lead qualification and nurturing",
      "Appointment scheduling",
      "Product recommendations",
      "Order tracking and updates",
    ],
    example: "anaaj-ai",
    deliverables: [
      "Deployed chat agent on chosen platforms",
      "Knowledge base setup and training",
      "Integration with existing systems",
      "Performance monitoring dashboard",
    ],
  },
  {
    id: "business-automation",
    title: "Business Automation",
    shortDescription:
      "CRM integrations, lead pipelines, and workflow automation that eliminate repetitive tasks.",
    fullDescription:
      "I build end-to-end automation systems that connect your tools, streamline workflows, and eliminate manual repetitive tasks. From CRM pipelines to data processing, I create systems that run your business operations on autopilot.",
    features: [
      "Custom workflow design and implementation",
      "Multi-tool integration (CRM, Email, Slack, etc.)",
      "Data pipeline automation",
      "Conditional logic and branching workflows",
      "Error handling and monitoring",
      "Scalable architecture",
    ],
    useCases: [
      "Lead pipeline automation",
      "Client onboarding workflows",
      "Invoice and payment processing",
      "Data entry and reporting automation",
      "Internal communication workflows",
    ],
    example: "hadoti-farms",
    deliverables: [
      "Automated workflow system",
      "Integration documentation",
      "Monitoring and alerting setup",
      "Staff training materials",
    ],
  },
  {
    id: "startup-mvp",
    title: "Startup & MVP Development",
    shortDescription:
      "From idea to launch using modern AI stacks. Fast iteration, production-ready systems.",
    fullDescription:
      "I help founders and startups go from idea to launch with AI-powered MVPs. Using modern tech stacks and AI-first architecture, I build production-ready products that are designed to scale — fast iteration, clean code, and real user feedback loops.",
    features: [
      "Rapid prototyping and MVP development",
      "AI-first product architecture",
      "Full-stack development (React, Node, Python)",
      "Database design and API development",
      "Deployment and CI/CD setup",
      "Post-launch iteration support",
    ],
    useCases: [
      "SaaS product development",
      "AI-powered applications",
      "Marketplace and platform MVPs",
      "Internal tools and dashboards",
      "Proof of concept for investors",
    ],
    deliverables: [
      "Production-ready MVP",
      "Source code and documentation",
      "Deployment and hosting setup",
      "Technical roadmap for scaling",
    ],
  },
];
