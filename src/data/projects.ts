export interface Project {
  id: string;
  name: string;
  sector: string;
  /** One sentence for the homepage. */
  line: string;
  challenge: string;
  solution: string;
  built: string[];
  tech: string[];
  url: string;
  /** File stem of the site captures in /public/work: `-desk` and `-phone`. */
  shots: string;
  /** Colours of the project's scene, taken from the client's own site. */
  ground: string;
  ink: string;
  /** Delivery time, from GoRan AI's own case studies. */
  days: number;
  /** Only numbers the client has stated themselves. */
  result?: { value: string; label: string };
  quote?: { text: string; author: string; role: string };
}

export const projects: Project[] = [
  {
    id: "anaaj-ai",
    name: "Anaaj AI",
    sector: "Agriculture",
    line: "A farming assistant that answers crop questions in the farmer's own language.",
    challenge:
      "Farmers were waiting days for advice on crop disease, planting and mandi prices. The apps already out there were complicated and rarely spoke their language.",
    solution:
      "We built a multilingual assistant that takes questions by text or voice, reads crop disease from a photo, and keeps every farmer in one CRM so the team can follow up.",
    built: [
      "Multilingual crop assistant",
      "Disease check from a photo",
      "Mobile app",
      "Farmer CRM and seasonal alerts",
    ],
    tech: ["React Native", "Node.js", "Gemini", "MongoDB", "Firebase"],
    url: "https://anaaj.ai/",
    shots: "/work/anaaj-ai",
    ground: "#c9de7a",
    ink: "#14240f",
    days: 45,
    result: { value: "12,000+", label: "farmer queries resolved without a manual advisor" },
    quote: {
      text: "GoRan AI built our multilingual crop assistant and CRM in 45 days. Farmers now get answers in their own language, and more than 12,000 queries have been resolved without a manual advisor.",
      author: "Prashant Jain",
      role: "Founder, Anaaj AI",
    },
  },
  {
    id: "hadoti-farms",
    name: "Hadoti Farms",
    sector: "Farm to doorstep",
    line: "A produce store where stock moves with every order and WhatsApp handles the updates.",
    challenge:
      "Stock lived in spreadsheets, so fresh produce was oversold and customers kept calling to ask where their order was.",
    solution:
      "We built a store that syncs stock with every order, sends tickets straight to dispatch, and messages customers on WhatsApp from harvest to doorstep.",
    built: ["Online store", "Live stock sync", "Dispatch tickets", "WhatsApp delivery updates"],
    tech: ["React", "Node.js", "MongoDB", "WhatsApp Cloud API"],
    url: "https://hadotifarms.anaaj.ai/",
    shots: "/work/hadoti-farms",
    ground: "#7a4526",
    ink: "#fbefdc",
    days: 30,
    result: { value: "3.5x", label: "monthly orders within 60 days of launch" },
    quote: {
      text: "Our monthly orders grew 3.5x within 60 days of launch. Stock now syncs with every order in real time, and the WhatsApp updates handle most of the delivery questions our customers used to call about.",
      author: "Mukul Khandelwal",
      role: "Founder, Hadoti Farms",
    },
  },
  {
    id: "herbsera",
    name: "HerbsEra",
    sector: "Herbal skincare",
    line: "A skincare store with an AI agent that talks customers through the products.",
    challenge:
      "Orders, product questions and abandoned carts were scattered across separate tools, and the same few questions kept coming back.",
    solution:
      "We brought customers into one CRM, built the storefront, and added WhatsApp and voice agents that answer questions and call customers back.",
    built: ["Storefront", "Central CRM", "WhatsApp support agent", "AI voice agent"],
    tech: ["Next.js", "PostgreSQL", "LiveKit", "Gemini Realtime", "WhatsApp Cloud API"],
    url: "https://herbsera.in/",
    shots: "/work/herbsera",
    ground: "#0b3b2d",
    ink: "#e9f3e4",
    days: 40,
  },
  {
    id: "greenwrench",
    name: "GreenWrench",
    sector: "Vehicle recycling",
    line: "Old vehicles valued, booked and picked up from one short form.",
    challenge:
      "Selling an old vehicle for scrap usually means calling around for a rate, then chasing someone to collect it.",
    solution:
      "We built a site where an owner enters the vehicle, asks for a valuation and books a free pickup in a single step.",
    built: ["Valuation form", "Pickup booking", "Service site"],
    tech: ["React", "Node.js", "PostgreSQL"],
    url: "https://greenwrenchsolutions.in/",
    shots: "/work/greenwrench",
    ground: "#bfe9d2",
    ink: "#062b1e",
    days: 28,
  },
  {
    id: "a-robotics",
    name: "A Robotics Services",
    sector: "Industrial automation",
    line: "Robot service and spare parts, requested online instead of over long email chains.",
    challenge:
      "Arranging a robot repair meant long email threads just to establish the brand, the model and the fault.",
    solution:
      "We built the company site around a guided request that collects those details up front, so an engineer starts with the full picture.",
    built: ["Company site", "Guided service request", "Spare parts pages"],
    tech: ["React", "Vite", "Node.js", "MongoDB"],
    url: "https://aroboticservices.com/",
    shots: "/work/arobotics",
    ground: "#f5822a",
    ink: "#1a0e04",
    days: 35,
  },
  {
    id: "codewave",
    name: "Codewave",
    sector: "IT consulting",
    line: "A consulting firm's site, rebuilt to load fast and show what they can do.",
    challenge: "The old site was slow and dated, and it said little about the firm's technical work.",
    solution:
      "We rebuilt it from scratch with quick loads, considered motion and a structure that search engines can read.",
    built: ["Site design and build", "Motion", "Technical SEO"],
    tech: ["React", "Vite", "GSAP", "Tailwind CSS"],
    url: "https://codewave.it.com/",
    shots: "/work/codewave",
    ground: "#0b2c8a",
    ink: "#eaf1ff",
    days: 20,
  },
];
