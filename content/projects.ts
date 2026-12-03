export type Screenshot = {
  src: string;
  /** Full-page capture shown in the lightbox, when available. */
  fullSrc?: string;
  alt: string;
  label: string;
  /** Path shown in the browser-frame URL bar. */
  url: string;
};

export const docqa = {
  id: "docqa",
  name: "DocQA",
  tagline: "AI-powered RAG document Q&A system",
  liveUrl: "https://16.179.250.86.sslip.io/",
  credentials: { username: "demo", password: "docqa-7658" },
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
      alt: "DocQA dashboard showing indexed documents, chunk counts, recent activity and the RAG pipeline steps",
      label: "Dashboard",
      url: "16.179.250.86.sslip.io",
    },
    {
      src: "/projects/docqa/documents.webp",
      alt: "DocQA documents library with upload area and a processed document showing its status and chunk count",
      label: "Documents",
      url: "16.179.250.86.sslip.io/documents",
    },
    {
      src: "/projects/docqa/chat.webp",
      alt: "DocQA AI chat screen with suggested questions generated from the uploaded document",
      label: "AI Chat",
      url: "16.179.250.86.sslip.io/chat",
    },
    {
      src: "/projects/docqa/settings.webp",
      alt: "DocQA settings for chunk size, chunk overlap, top-k retrieval and cosine similarity threshold",
      label: "Retrieval settings",
      url: "16.179.250.86.sslip.io/settings",
    },
  ] satisfies Screenshot[],
};

export const marine = {
  id: "marine",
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
          alt: "Singleton Marine used boat inventory showing listing cards with pricing breakdown",
          label: "Inventory",
          url: "singletonmarine.com/search/condition-used",
        },
      ],
    },
  ],
};

export const buywakeworks = {
  id: "buywakeworks",
  name: "BuyWakeWorks",
  tagline: "Shopify automation & Dockmaster integration",
  liveUrl: "https://buywakeworks.com/",
  overview:
    "A US Shopify store where my main work was the backend behind it. I built an automated product synchronization system that pulls product data from the Dockmaster API, refines and transforms it, and keeps the Shopify catalog up to date without manual edits.",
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
      alt: "BuyWakeWorks Hyperlite and Ronix wakeboards collection with synced products and sale prices",
      label: "Synced collection",
      url: "buywakeworks.com/collections/hyperlite-ronix-wakeboards",
    },
  ] satisfies Screenshot[],
};

export const toursbayt = {
  id: "toursbayt",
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
      alt: "ToursBayt homepage with search and navigation for attractions, holiday packages, hotels and yacht services",
      label: "Homepage",
      url: "toursbayt.com",
    },
    {
      src: "/projects/toursbayt/packages.webp",
      alt: "ToursBayt holiday packages listing page",
      label: "Holiday packages",
      url: "toursbayt.com/holiday-packages",
    },
    {
      src: "/projects/toursbayt/tour.webp",
      alt: "ToursBayt Dubai Luxury Package detail page with rating and starting price in AED",
      label: "Tour detail",
      url: "toursbayt.com/tour/dubai-luxury-package",
    },
  ] satisfies Screenshot[],
};

export const shopifyThemes = {
  id: "shopify-themes",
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
};
