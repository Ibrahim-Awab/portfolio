export type ExperienceGroup = { title: string; points: string[] };

export const experience = {
  role: "Backend Engineer",
  company: "Vizz Web Solutions Pvt. Ltd",
  location: "Islamabad, Pakistan",
  period: "Aug 2023 – Present",
  summary:
    "Backend-led full stack work for clients in the United States and UAE, covering service design, integrations, admin systems, and production deployment.",
  groups: [
    {
      title: "Backend & APIs",
      points: [
        "Design and build backend services and REST APIs with Node.js, Express.js, MongoDB and Redis, using a modular architecture reused across client platforms.",
        "Build CRM-style admin systems for lead management, dynamic forms and inventory, so clients run their websites and operations from one place.",
        "Developed a blockchain trading data system that processes user trades across multiple cryptocurrencies, with a class-based backend and a Next.js admin dashboard.",
      ],
    },
    {
      title: "Integrations & Automation",
      points: [
        "Run a US client's automated Shopify store end to end: Node.js scripts sync products from the Dockmaster API through the Shopify Admin API, with Redis caching and 15-minute cron jobs.",
        "Integrate third-party services and payment workflows, including Stripe and PayPal.",
        "Designed an engagement-analysis algorithm that collects LinkedIn connections' posts, comments and likes and surfaces relevant posts from interaction history.",
      ],
    },
    {
      title: "Client Platforms",
      points: [
        "Took US marine and yacht dealership websites from Figma designs to production, with AWS-based deployment and ongoing maintenance.",
        "Delivered 3 Shopify stores from Figma to production with custom Liquid themes.",
        "Built and deployed ToursBayt, an Odoo.sh tours booking platform for a UAE client, covering module integration, DNS and domain setup, frontend templates and repository handover.",
        "Contributed to an internal HRMS in PHP and MySQL for employee records and HR workflows.",
      ],
    },
    {
      title: "AI Engineering",
      points: [
        "Integrate LLM capabilities into business applications, including RAG pipelines with ChromaDB, local models via Ollama and prompt engineering to automate operational workflows.",
      ],
    },
  ] satisfies ExperienceGroup[],
};

export const education = {
  degree: "B.S. in Computer Science",
  school: "Riphah International University",
  location: "Islamabad, Pakistan",
  period: "Sep 2019 – Jun 2023",
  coursework: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "System Design",
    "Advanced Computer Programming",
  ],
  leadership: {
    role: "Teaching Assistant, Database Management Systems",
    detail: "Supported students in database design, SQL queries and normalization through lab sessions and assignment reviews.",
  },
};
