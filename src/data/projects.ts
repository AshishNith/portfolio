/** One step of an automation, drawn by `components/Run.tsx`. The messages are examples. */
export type RunStep = { label: string } & (
  | { kind: "ask"; text: string; photo?: boolean; en?: boolean }
  | { kind: "reply"; text: string; en?: boolean }
  | { kind: "call"; text: string; en?: boolean }
  | { kind: "form" | "record"; rows: [string, string][] }
  | { kind: "count"; item: string; from: string; to: string; unit: string }
  | { kind: "ticket"; title: string; text: string }
  | { kind: "track"; stages: string[] }
  | { kind: "slot"; days: string[]; pick: number; time: string }
);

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
  /** One job followed through the system, start to finish. */
  run?: RunStep[];
  /** File stem of the site captures in /public/work: `-desk` and `-phone`. */
  shots?: string;
  /** Colours of the project's scene, taken from the client's own site. */
  ground: string;
  ink: string;
  /** Delivery time, from GoRan AI's own case studies. */
  days?: number;
  /** Only numbers the client has stated themselves, or that anyone can count. */
  result?: { value: string; label: string };
  quote?: { text: string; author: string; role: string };
}

export const projects: Project[] = [
  {
    id: "sasteghar",
    name: "SasteGhar",
    sector: "Real estate",
    line: "A voice agent calls every new lead, finds out what they need and books the site visit.",
    challenge:
      "Property leads go cold quickly. Someone who fills in a form tonight is talking to another agent by tomorrow, and a sales team cannot ring everyone the moment they arrive.",
    solution:
      "We built a voice agent that speaks Hindi and switches to the caller's language. It asks about budget, area, home size, timeline and loan, matches real projects from the catalogue, books a site visit and shares the brochure on WhatsApp. Negotiation, payments and legal questions go straight to a person.",
    built: ["AI voice agent", "Lead routing from ads", "Site visit booking", "WhatsApp follow-up", "Calling dashboard"],
    run: [
      { kind: "form", label: "A lead comes in from an ad", rows: [["Source", "Instagram"], ["Wants", "2 BHK"], ["City", "Mohali"]] },
      { kind: "call", label: "The voice agent calls", text: "Namaste! Aap Mohali mein ghar dekh rahe hain?" },
      { kind: "record", label: "It fills in the lead while it talks", rows: [["Budget", "Noted"], ["Loan", "Needed"], ["Move in", "March"]] },
      { kind: "slot", label: "It books the site visit", days: ["Wed", "Thu", "Fri", "Sat", "Sun"], pick: 3, time: "11 am" },
    ],
    tech: ["Gemini Live", "Python", "React", "MongoDB", "n8n"],
    url: "https://sasteghar.com/",
    ground: "#12305c",
    ink: "#eaf2ff",
  },
  {
    id: "anaaj-ai",
    name: "Anaaj AI",
    sector: "Agriculture",
    line: "An AI agent answers farmers in their own language, and the team can follow up with everyone.",
    challenge:
      "Farmers were waiting days for advice on crop disease, planting and mandi prices. The apps already out there were complicated and rarely spoke their language.",
    solution:
      "We built a multilingual assistant that takes questions by text or voice, reads crop disease from a photo, and keeps every farmer in one CRM so the team can follow up.",
    run: [
      { kind: "ask", label: "A farmer sends a photo", text: "Patte peele ho rahe hain. Kya karun?", photo: true },
      { kind: "reply", label: "The agent checks it and answers", text: "Photo dekh li. Rog aur ilaaj, dono Hindi mein bata raha hoon." },
      { kind: "record", label: "The CRM remembers the farmer", rows: [["From", "Kota"], ["Crop", "Soybean"], ["Problem", "Leaf spots"]] },
      { kind: "reply", label: "Next season, the alert goes out by itself", text: "Buvai ka samay aa gaya hai. Aapka crop plan taiyaar hai." },
    ],
    built: ["Multilingual AI assistant", "Disease check from a photo", "Farmer CRM", "Automatic seasonal alerts", "Mobile app"],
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
    id: "solidstate",
    name: "solidstate.ip",
    sector: "AI products",
    line: "Three AI products, and we handle all of the technology: apps, websites, servers and admin.",
    challenge:
      "The team had ideas for AI tools that ordinary people could use, and needed one partner to take every technical part off their hands.",
    solution:
      "We are that partner, end to end. We built Tekkie, a voice assistant for Windows, Android and Chrome. We built the Trading Indicator, which reads a chart, and Photo Studio, which makes product photos and listings in English and Arabic. Each has its own site, server and database, and one admin panel looks after them all.",
    built: ["Tekkie voice assistant", "Trading Indicator", "Photo Studio", "Websites in English and Arabic", "Admin panel", "Hosting and upkeep"],
    run: [
      { kind: "call", label: "Tekkie listens and talks back", text: "Explain this bill to me.", en: true },
      { kind: "ask", label: "Trading Indicator reads any chart", text: "What is this chart telling me?", en: true },
      { kind: "ticket", label: "Photo Studio turns a phone photo into a listing", title: "White background, ready to sell", text: "Listing in English and Arabic" },
      { kind: "record", label: "One admin panel runs all three", rows: [["See", "Customers"], ["Change", "Plans"], ["Edit", "Pages"]] },
    ],
    tech: ["React", "Python", "MongoDB", "Chrome extension", "Android", "Windows"],
    url: "https://solidstateip.com/",
    ground: "#f3e3bd",
    ink: "#13213f",
    result: { value: "3", label: "AI products, one technical team" },
  },
  {
    id: "hadoti-farms",
    name: "Hadoti Farms",
    sector: "Farm to doorstep",
    line: "One order moves the stock, alerts dispatch and keeps the customer posted. Nobody types it twice.",
    challenge:
      "Stock lived in spreadsheets, so fresh produce was oversold and customers kept calling to ask where their order was.",
    solution:
      "We connected the store to the stock and the dispatch desk. Each order updates the stock, sends a ticket to dispatch, and messages the customer on WhatsApp from harvest to doorstep.",
    run: [
      { kind: "ask", label: "An order comes in", text: "Chana dal, 5 kg. Deliver to Kota.", en: true },
      { kind: "count", label: "The stock corrects itself", item: "Chana dal", from: "48", to: "43", unit: "kg left" },
      { kind: "ticket", label: "Dispatch gets the ticket", title: "Pack 5 kg chana dal", text: "Kota, today" },
      { kind: "track", label: "WhatsApp tells the customer", stages: ["Harvested", "Packed", "Shipped", "At the door"] },
    ],
    built: ["Live stock sync", "Automatic dispatch tickets", "WhatsApp delivery updates", "Online store"],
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
    line: "One agent replies on WhatsApp, another makes the calls, and both write to the same CRM.",
    challenge:
      "Orders, product questions and abandoned carts were scattered across separate tools, and the same few questions kept coming back.",
    solution:
      "We brought every customer into one CRM. A WhatsApp agent answers the common questions, and a voice agent calls customers back and follows up on abandoned carts.",
    run: [
      { kind: "ask", label: "A customer asks on WhatsApp", text: "Oily skin ke liye kaunsa soap sahi rahega?" },
      { kind: "reply", label: "The chat agent answers", text: "Activated Charcoal soap dekhiye. Cart mein add kar doon?" },
      { kind: "call", label: "Cart left behind? The voice agent calls", text: "Aapka order cart mein hai. Kuch poochna tha?" },
      { kind: "record", label: "One CRM keeps it all", rows: [["Chat", "Skin type"], ["Call", "Order confirmed"], ["Next", "Send tracking"]] },
    ],
    built: ["WhatsApp support agent", "AI voice agent", "Abandoned cart follow-up", "Central CRM", "Storefront"],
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
    line: "One short form starts the valuation, finds the right person and books the pickup.",
    challenge:
      "Selling an old vehicle for scrap usually means calling around for a rate, then chasing someone to collect it.",
    solution:
      "We turned it into one short form. It starts the valuation, sends the job to the nearest available person on WhatsApp, and books a free pickup.",
    run: [
      { kind: "form", label: "The owner fills one form", rows: [["Vehicle", "Car, 2009"], ["City", "Delhi"], ["Pickup", "Needed"]] },
      { kind: "record", label: "The request logs itself", rows: [["Status", "New"], ["To do", "Valuation"], ["Then", "Pickup"]] },
      { kind: "ticket", label: "The nearest person gets it on WhatsApp", title: "New pickup in Delhi", text: "Car, 2009. Details inside." },
      { kind: "slot", label: "The pickup is booked", days: ["Mon", "Tue", "Wed", "Thu", "Fri"], pick: 3, time: "11 am" },
    ],
    built: ["Valuation requests", "Job routing", "WhatsApp job alerts", "Pickup booking", "Service site"],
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
    line: "The request collects the fault details by itself, so the engineer starts with the full picture.",
    challenge:
      "Arranging a robot repair meant long email threads just to establish the brand, the model and the fault.",
    solution:
      "We built a guided fault check that asks for those details up front, logs them in the CRM and schedules the service visit.",
    run: [
      { kind: "form", label: "The customer runs a fault check", rows: [["Robot", "Welding arm"], ["Fault", "Axis 3 error"], ["Line", "Stopped"]] },
      { kind: "record", label: "The CRM logs the fault", rows: [["Status", "Open"], ["Priority", "High"], ["Parts", "To check"]] },
      { kind: "ticket", label: "The engineer gets a report", title: "Axis 3 error, welding arm", text: "Line stopped. Bring a servo tester." },
      { kind: "slot", label: "The visit schedules itself", days: ["Mon", "Tue", "Wed", "Thu", "Fri"], pick: 1, time: "9 am" },
    ],
    built: ["Guided fault check", "Fault log in the CRM", "Service visit scheduling", "Company site"],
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

/** Projects whose work is an automation, not only a site. */
export const automations = projects.filter((p): p is Project & { run: RunStep[] } => !!p.run);

/** The ones the homepage walks through. */
export const featured = automations.slice(0, 5);

/** Everyone else we have built for. `to` is our own project page. */
export const moreClients: { name: string; to?: string }[] = [
  { name: "Million Flats" },
  { name: "NFTT" },
  { name: "GreenWrench", to: "/projects/greenwrench" },
  { name: "Visvam" },
  { name: "A Robotics Services", to: "/projects/a-robotics" },
  { name: "Codewave", to: "/projects/codewave" },
  { name: "MathEd" },
  { name: "DESE, IISc Bangalore" },
  { name: "Vyomira Tech Solutions" },
];
