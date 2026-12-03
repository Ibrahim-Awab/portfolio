export const profile = {
  name: "Ibrahim Awab",
  initials: "IA",
  title: "Full Stack Engineer",
  subtitle: "Backend-Focused Software Engineer",
  location: "Islamabad, Pakistan",
  availability: "Open to remote work",
  email: "ibrahimawab50@gmail.com",
  phone: "+92-304-5144125",
  phoneHref: "tel:+923045144125",
  linkedin: "https://www.linkedin.com/in/ibrahim-awab/",
  github: "https://github.com/Ibrahim-Awab",
  cv: "/Ibrahim_Awab_Resume.pdf",
  /** Set NEXT_PUBLIC_SITE_URL to the deployed domain so canonical and OG URLs are absolute. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  intro: [
    "I'm a Full Stack Engineer with 3+ years of professional experience building scalable web applications, backend systems, APIs, and business automation solutions.",
    "My core expertise lies in backend engineering, system design, API development, third-party integrations, and developing reliable applications that solve real-world business problems.",
  ],
  focusAreas: [
    "Backend Engineering",
    "System Design & Architecture",
    "API Development & Integrations",
    "Automation & AI Applications",
  ],
} as const;

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  paragraphs: [
    "I'm a full stack engineer with a backend focus. For 3+ years at Vizz Web Solutions I've designed and shipped production systems for clients in the United States and the UAE, from Node.js services and REST APIs to the admin panels and storefronts built on top of them.",
    "Most of my work sits where business processes meet code: CRM-style management systems, Shopify and Odoo customization, product synchronization pipelines, and scheduled jobs that remove manual work. I build them in modules so they can be reused across client platforms.",
    "More recently I've been building AI features: Retrieval-Augmented Generation pipelines with embeddings, vector search in ChromaDB, and LLM integration, tested and deployed like any other production service.",
  ],
  highlights: [
    { label: "Professional experience", value: "3+ years" },
    { label: "Client markets", value: "US · UAE" },
    { label: "Current role", value: "Backend Engineer" },
    { label: "Education", value: "B.S. Computer Science" },
  ],
  pillars: [
    "Scalable backend applications",
    "REST APIs & third-party integrations",
    "CRM & ERP customization",
    "E-commerce development & automation",
    "AI & RAG applications",
    "International client delivery",
  ],
} as const;
