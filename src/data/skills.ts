export interface SkillCategory {
  category: string;
  items: string[];
}

export const skills: SkillCategory[] = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Framer Motion"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Python", "FastAPI", "Express", "PostgreSQL"],
  },
  {
    category: "AI & ML",
    items: ["LLMs", "Voice AI", "AI Agents", "RAG", "Prompt Engineering"],
  },
  {
    category: "Infrastructure",
    items: ["APIs", "Webhooks", "Cloud (AWS/GCP)", "Docker", "CI/CD"],
  },
  {
    category: "Automation",
    items: ["n8n", "Zapier", "Make", "Custom Workflows", "CRM Integration"],
  },
  {
    category: "Tools",
    items: ["Git", "Figma", "Postman", "Notion", "Linear"],
  },
];
