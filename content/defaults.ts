import type { SiteContent } from "./schema";

/**
 * The original site content. Used until the first save from /admin, and by
 * "Restore defaults". Everything here is editable in the admin.
 */
export const defaultContent: SiteContent = {
  seo: {
    title: "Ibrahim Awab | Full Stack Engineer, Backend-Focused",
    description:
      "Full Stack Engineer with 3+ years of experience in backend engineering, system design, REST APIs, third-party integrations, automation and RAG-based AI applications. Node.js, Python, TypeScript, Next.js.",
    keywords: [
      "Ibrahim Awab",
      "Full Stack Engineer",
      "Backend Engineer",
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "TypeScript",
      "Next.js",
      "MongoDB",
      "REST API",
      "System Design",
      "RAG",
      "Shopify",
      "Odoo",
    ],
  },

  profile: {
    name: "Ibrahim Awab",
    initials: "IA",
    title: "Full Stack Engineer",
    subtitle: "Backend-Focused Software Engineer",
    location: "Islamabad, Pakistan",
    availability: "Open to remote work",
    email: "ibrahimawab50@gmail.com",
    phone: "+92-304-5144125",
    linkedin: "https://www.linkedin.com/in/ibrahim-awab/",
    github: "https://github.com/Ibrahim-Awab",
    cv: "/Ibrahim_Awab_Resume.pdf",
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
  },

  about: {
    eyebrow: "about",
    title: "Backend engineer who ships *complete products*.",
    description: "",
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
    pillarsTitle: "what I bring",
    pillars: [
      "Scalable backend applications",
      "REST APIs & third-party integrations",
      "CRM & ERP customization",
      "E-commerce development & automation",
      "AI & RAG applications",
      "International client delivery",
    ],
  },

  specializations: {
    eyebrow: "specialization",
    title: "What I specialize in",
    description:
      "The kinds of problems I'm usually brought in to solve, from the data layer up to the integrations around it.",
    items: [
      {
        title: "Backend Engineering",
        body: "Maintainable, scalable backend applications and the business logic behind them.",
        tags: ["Node.js", "Express", "FastAPI"],
        glyph: "backend",
      },
      {
        title: "System Design",
        body: "Modular architecture that stays easy to extend and maintain as products grow.",
        tags: ["Modules", "Boundaries", "Caching"],
        glyph: "system-design",
      },
      {
        title: "API Development",
        body: "Reliable REST APIs and service integrations with clear contracts.",
        tags: ["REST", "Validation", "Auth"],
        glyph: "api",
      },
      {
        title: "Third-Party Integrations",
        body: "Connecting external platforms, APIs and business systems into one workflow.",
        tags: ["Shopify", "Dockmaster", "Stripe"],
        glyph: "integrations",
      },
      {
        title: "Automation",
        body: "Background jobs, scheduled tasks and automated workflows that remove manual work.",
        tags: ["Cron", "Redis", "Sync"],
        glyph: "automation",
      },
      {
        title: "AI Engineering",
        body: "RAG applications, embedding pipelines, vector search and AI-powered features.",
        tags: ["RAG", "ChromaDB", "LLMs"],
        glyph: "ai",
      },
    ],
  },

  experience: {
    eyebrow: "experience",
    title: "Where I've been building",
    description: "",
    jobs: [
      {
        role: "Backend Engineer",
        company: "Vizz Web Solutions Pvt. Ltd",
        location: "Islamabad, Pakistan",
        period: "Aug 2023 – Present",
        current: true,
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
        ],
      },
    ],
    education: [
      {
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
        extraRole: "Teaching Assistant, Database Management Systems",
        extraDetail:
          "Supported students in database design, SQL queries and normalization through lab sessions and assignment reviews.",
      },
    ],
  },

  projects: {
    eyebrow: "featured work",
    title: "Real systems, in production",
    description:
      "A RAG application, a multi-site dealership platform, an e-commerce sync engine and an ERP build. Every screenshot below is from the live product.",
    docqa: {
      visible: true,
      category: "AI Engineering",
      name: "DocQA",
      tagline: "AI-powered RAG document Q&A system",
      liveUrl: "https://16.179.250.86.sslip.io/",
      username: "demo",
      password: "docqa-7658",
      overview:
        "Upload documents and ask questions about their content. DocQA extracts and chunks the text, embeds each chunk, and stores the vectors in ChromaDB. A question is embedded the same way, matched by cosine similarity, and the best passages are passed to an LLM that writes a context-aware answer with citations.",
      role: "Designed and built the full system, from ingestion pipeline and FastAPI backend to Next.js interface, test suite and AWS deployment.",
      pipeline: [
        { step: "Upload", detail: "PDF, DOCX, PPTX, XLSX, TXT" },
        { step: "Extract", detail: "Text extraction per format" },
        { step: "Chunk", detail: "Overlapping, token-aware chunks" },
        { step: "Embed", detail: "all-MiniLM-L6-v2 · 384-dim" },
        { step: "Store", detail: "ChromaDB + metadata" },
        { step: "Retrieve", detail: "Cosine similarity · top-k" },
        { step: "Answer", detail: "OpenAI LLM, grounded" },
      ],
      features: [
        "Document upload with background processing and status tracking",
        "Text chunking with configurable size and overlap",
        "Embeddings generated locally with Sentence Transformers",
        "Vector storage and semantic search in ChromaDB",
        "Context-aware answers with numbered, inspectable citations",
        "Tunable retrieval: top-k, similarity threshold, context budget",
      ],
      quality: [
        { value: "341", label: "pytest tests" },
        { value: "E2E", label: "Playwright suite" },
        { value: "Eval", label: "Retrieval evaluation" },
      ],
      stack: [
        "Python",
        "FastAPI",
        "Sentence Transformers",
        "ChromaDB",
        "OpenAI",
        "SQLite",
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Tailwind CSS",
        "shadcn/ui",
        "Docker Compose",
        "AWS EC2",
        "Caddy",
      ],
      screenshots: [
        {
          src: "/projects/docqa/dashboard.webp",
          fullSrc: "",
          alt: "DocQA dashboard showing indexed documents, chunk counts, recent activity and the RAG pipeline steps",
          label: "Dashboard",
          url: "16.179.250.86.sslip.io",
        },
        {
          src: "/projects/docqa/documents.webp",
          fullSrc: "",
          alt: "DocQA documents library with upload area and a processed document showing its status and chunk count",
          label: "Documents",
          url: "16.179.250.86.sslip.io/documents",
        },
        {
          src: "/projects/docqa/chat.webp",
          fullSrc: "",
          alt: "DocQA AI chat screen with suggested questions generated from the uploaded document",
          label: "AI Chat",
          url: "16.179.250.86.sslip.io/chat",
        },
        {
          src: "/projects/docqa/settings.webp",
          fullSrc: "",
          alt: "DocQA settings for chunk size, chunk overlap, top-k retrieval and cosine similarity threshold",
          label: "Retrieval settings",
          url: "16.179.250.86.sslip.io/settings",
        },
      ],
    },
    marine: {
      visible: true,
      category: "Client platform · United States",
      name: "US Marine & Yacht Dealer Platforms",
      tagline: "Full-stack development for a US dealership group",
      overview:
        "A long-running engagement with a US client that manages several marine and yacht dealership websites. I started on dynamic functionality and backend work, then took over the full lifecycle: turning Figma designs into production websites backed by reusable modules and a central admin system.",
      contributions: [
        "Converted Figma designs into dynamic, responsive websites",
        "Built reusable website modules shared across dealerships",
        "Lead management and dynamic form management systems",
        "Boat inventory management with search and filtering",
        "Admin panels for website content and business operations",
        "API and third-party service integrations",
        "AWS-based deployment and infrastructure",
      ],
      stack: ["Node.js", "Express.js", "MongoDB", "Handlebars", "JavaScript", "HTML", "CSS", "AWS"],
      sites: [
        {
          name: "Tom George Yacht Group",
          location: "Clearwater, FL",
          url: "https://www.tgyg.com/",
          screenshots: [
            {
              src: "/projects/tgyg/home.webp",
              fullSrc: "/projects/tgyg/home-full.webp",
              alt: "Tom George Yacht Group homepage with a video hero and links to new and pre-owned boats",
              label: "Homepage",
              url: "tgyg.com",
            },
            {
              src: "/projects/tgyg/inventory.webp",
              fullSrc: "",
              alt: "Tom George Yacht Group new boat inventory with filters for condition, make and store",
              label: "Inventory",
              url: "tgyg.com/search/condition-new",
            },
          ],
        },
        {
          name: "Water World",
          location: "Durham, NC",
          url: "https://waterworldinc.com/",
          screenshots: [
            {
              src: "/projects/waterworld/home.webp",
              fullSrc: "/projects/waterworld/home-full.webp",
              alt: "Water World homepage presenting the dive shop and boat dealership with partner brands",
              label: "Homepage",
              url: "waterworldinc.com",
            },
            {
              src: "/projects/waterworld/inventory.webp",
              fullSrc: "",
              alt: "Water World boat inventory listing with filters, prices and financing actions",
              label: "Inventory",
              url: "waterworldinc.com/boats-for-sale",
            },
          ],
        },
        {
          name: "Singleton Marine",
          location: "Georgia",
          url: "https://www.singletonmarine.com/",
          screenshots: [
            {
              src: "/projects/singleton/home.webp",
              fullSrc: "/projects/singleton/home-full.webp",
              alt: "Singleton Marine homepage with a wakeboarding video hero and shop new or pre-owned buttons",
              label: "Homepage",
              url: "singletonmarine.com",
            },
            {
              src: "/projects/singleton/inventory.webp",
              fullSrc: "",
              alt: "Singleton Marine used boat inventory showing listing cards with pricing breakdown",
              label: "Inventory",
              url: "singletonmarine.com/search/condition-used",
            },
          ],
        },
      ],
    },
    buywakeworks: {
      visible: true,
      category: "Automation & integration · United States",
      name: "BuyWakeWorks",
      tagline: "Shopify automation & Dockmaster integration",
      liveUrl: "https://buywakeworks.com/",
      overview:
        "A US Shopify store where my main work was the backend behind it. I built an automated product synchronization system that pulls product data from the Dockmaster API, refines and transforms it, and keeps the Shopify catalog up to date without manual edits.",
      scheduleLabel: "every 15 min",
      flow: [
        { step: "Dockmaster API", detail: "Fetch product data" },
        { step: "Transform", detail: "Clean & map fields" },
        { step: "Redis", detail: "Cache & compare" },
        { step: "Conditional update", detail: "Only what changed" },
        { step: "Shopify Admin API", detail: "Create / update products" },
      ],
      contributions: [
        "Integrated the Dockmaster API with Shopify",
        "Automated product fetching and processing scripts",
        "Product data transformation and refinement",
        "Scheduled cron jobs running every 15 minutes",
        "Redis for caching and backend processing",
        "Conditional updates to avoid unnecessary writes and manual work",
        "Shopify theme customization in Liquid",
      ],
      stack: ["Node.js", "MongoDB", "Redis", "Shopify", "Shopify Admin API", "Liquid", "REST APIs", "Cron Jobs"],
      screenshots: [
        {
          src: "/projects/buywakeworks/home.webp",
          fullSrc: "/projects/buywakeworks/home-full.webp",
          alt: "BuyWakeWorks storefront homepage with the Winter Works campaign hero",
          label: "Storefront",
          url: "buywakeworks.com",
        },
        {
          src: "/projects/buywakeworks/collection.webp",
          fullSrc: "",
          alt: "BuyWakeWorks Hyperlite and Ronix wakeboards collection with synced products and sale prices",
          label: "Synced collection",
          url: "buywakeworks.com/collections/hyperlite-ronix-wakeboards",
        },
      ],
    },
    toursbayt: {
      visible: true,
      category: "ERP & website · United Arab Emirates",
      name: "ToursBayt",
      tagline: "Odoo ERP & website development",
      liveUrl: "https://www.toursbayt.com/",
      overview:
        "A customized Odoo solution for a UAE company in the tours and holidays industry. I built the business website on Odoo and adapted existing Odoo modules to fit how the company sells tours, packages and attractions.",
      contributions: [
        "Developed and customized the Odoo website",
        "Modified built-in Odoo modules",
        "Implemented business-specific booking functionality",
        "Customized workflows to client requirements",
        "Odoo.sh deployment, hosting, DNS and domain setup",
        "Frontend templates and repository handover",
      ],
      note: "Also worked with Odoo Online for other small and medium-sized clients.",
      stack: ["Python", "Odoo", "Odoo.sh", "XML", "JavaScript", "HTML", "CSS"],
      screenshots: [
        {
          src: "/projects/toursbayt/home.webp",
          fullSrc: "",
          alt: "ToursBayt homepage with search and navigation for attractions, holiday packages, hotels and yacht services",
          label: "Homepage",
          url: "toursbayt.com",
        },
        {
          src: "/projects/toursbayt/packages.webp",
          fullSrc: "",
          alt: "ToursBayt holiday packages listing page",
          label: "Holiday packages",
          url: "toursbayt.com/holiday-packages",
        },
        {
          src: "/projects/toursbayt/tour.webp",
          fullSrc: "",
          alt: "ToursBayt Dubai Luxury Package detail page with rating and starting price in AED",
          label: "Tour detail",
          url: "toursbayt.com/tour/dubai-luxury-package",
        },
      ],
    },
    shopifyThemes: {
      visible: true,
      category: "Storefront development",
      name: "Shopify Theme Development",
      tagline: "Figma to production storefronts",
      overview:
        "Additional Shopify projects focused on turning Figma designs into fully functional, responsive themes, including 3 stores delivered from design to production.",
      workflow: [
        { step: "Figma", detail: "Design specs, spacing, states" },
        { step: "Sections", detail: "Reusable, merchant-editable blocks" },
        { step: "Liquid", detail: "Templates & custom logic" },
        { step: "Storefront", detail: "Responsive, tested, live" },
      ],
      contributions: [
        "Figma-to-Shopify development",
        "Custom Shopify theme development",
        "Liquid template customization",
        "Responsive frontend implementation",
        "Custom sections and reusable components",
        "Storefront UI and UX improvements",
        "Stripe and PayPal payment workflows",
      ],
      stack: ["Shopify", "Liquid", "JavaScript", "HTML5", "CSS3"],
    },
  },

  skills: {
    eyebrow: "skills",
    title: "Technical toolkit",
    description: "Core technologies I use daily, then the wider set I've applied on client and personal projects.",
    core: [
      { name: "Node.js", note: "Services, scripts, background jobs" },
      { name: "Express.js", note: "REST APIs & modular backends" },
      { name: "MongoDB", note: "Data modeling for client platforms" },
      { name: "Python", note: "FastAPI, RAG pipelines, Odoo" },
      { name: "TypeScript", note: "Typed full stack code" },
      { name: "Next.js", note: "Dashboards & product frontends" },
    ],
    groups: [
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
    ],
    practicesTitle: "Engineering practices",
    practices: ["System Design", "Modular Architecture", "Workflow Automation", "Caching", "Automated Testing", "Production Reliability"],
  },

  contact: {
    eyebrow: "contact",
    headingLine1: "Have a project in mind?",
    headingLine2: "Let's build something great.",
    text: "I'm open to full-time roles and freelance work with international teams, especially backend, integration and AI projects. The fastest way to reach me is email.",
  },
};
