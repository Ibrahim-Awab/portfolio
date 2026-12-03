export type CoreSkill = { name: string; note: string };
export type SkillGroup = { title: string; items: string[] };

/** Primary technologies, given the most visual weight. */
export const coreSkills: CoreSkill[] = [
  { name: "Node.js", note: "Services, scripts, background jobs" },
  { name: "Express.js", note: "REST APIs & modular backends" },
  { name: "MongoDB", note: "Data modeling for client platforms" },
  { name: "Python", note: "FastAPI, RAG pipelines, Odoo" },
  { name: "TypeScript", note: "Typed full stack code" },
  { name: "Next.js", note: "Dashboards & product frontends" },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend Development",
    items: ["Node.js", "Express.js", "Python", "FastAPI", "REST APIs", "TypeScript", "PHP", "Microservices"],
  },
  {
    title: "Databases & Storage",
    items: ["MongoDB", "MySQL", "PostgreSQL", "Redis", "ChromaDB", "SQLite", "SQL"],
  },
  {
    title: "Frontend Development",
    items: ["JavaScript", "TypeScript", "React", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Handlebars", "Bootstrap", "jQuery"],
  },
  {
    title: "AI & LLM Systems",
    items: [
      "Retrieval-Augmented Generation",
      "Sentence Transformers",
      "Embeddings",
      "Vector Search",
      "Cosine Similarity",
      "OpenAI API",
      "Gemini",
      "Ollama",
      "Prompt Engineering",
    ],
  },
  {
    title: "Platforms & Integrations",
    items: ["Shopify (Liquid, Admin API)", "Odoo (Odoo.sh, Odoo Online)", "Stripe", "PayPal", "Third-Party APIs"],
  },
  {
    title: "Cloud, DevOps & Tools",
    items: ["AWS", "Docker", "Git", "GitHub", "CI/CD", "DNS Configuration", "Postman", "Playwright", "pytest"],
  },
];

export const practices = [
  "System Design",
  "Modular Architecture",
  "Workflow Automation",
  "Caching",
  "Automated Testing",
  "Production Reliability",
];
