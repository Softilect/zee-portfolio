export const siteConfig = {
  name: "Zeeshan Arshad",
  role: "Product Delivery Partner",
  tagline:
    "Building AI, SaaS, Web2, Web3 & Enterprise Products from Idea → Launch.",
  email: "za793984@gmail.com",
  phone: "+923097913843",
  linkedin: "https://linkedin.com/in/zeeshan-jutt",
  location: "Lahore, Pakistan",
  resumePath: "/Zeeshan-Arshad-TPM-Resume.pdf",
  logoPath: "/za-logo.png",
};

export function projectLogo(domain: string) {
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
}

export type Project = {
  id: string;
  name: string;
  categoryLabel: string;
  oneLiner: string;
  caseStudy: string;
  url: string;
  domain: string;
  image: string;
  hasFullCaseStudy: boolean;
  /** 12-column grid span on md+ (featured tiles only) */
  gridColSpan?: 8 | 4;
};

export const featuredProjects: Project[] = [
  {
    id: "zakat",
    name: "ZakatCoin / ZakPay",
    categoryLabel: "Web3 · Fintech",
    oneLiner:
      "Blockchain-based Islamic charity platform automating Zakat calculation and distribution via smart contracts, with a companion cross-platform payments app.",
    caseStudy:
      "ZakatCoin set out to solve a specific trust problem in charitable giving: donors want to know their Zakat actually reaches its recipients, and NGOs need an auditable trail without exposing donor privacy. The platform automates Zakat calculation against Islamic finance rules and settles distribution through smart contracts, giving both sides a transparent, on-chain record. As TPM I coordinated the blockchain engineers, mobile team, and full-stack developers building both the core web platform and the ZakPay companion app across the project's requirement, sprint, and release cycles.",
    url: "https://zktcoin.com/",
    domain: "zktcoin.com",
    image: "/projects/zakatcoin.png",
    hasFullCaseStudy: true,
    gridColSpan: 8,
  },
  {
    id: "kleenup",
    name: "KLEENUP",
    categoryLabel: "Marketplace · Web2 + Mobile",
    oneLiner:
      "On-demand cleaning marketplace where customers post a job and vetted local cleaners bid in real time — web platform, iOS/Android apps, and the cleaner-vetting backend.",
    caseStudy:
      "KLEENUP set out to flip the standard cleaning-service model: instead of fixed hourly rates, customers post a job and watch vetted local cleaners compete with locked-in bids, cutting booking time by a claimed 90%. Delivering that meant building a real two-sided marketplace — a bidding engine, a cleaner-vetting and profile system, a referral/earn program, and native iOS and Android apps so customers could manage bookings on the go.",
    url: "https://kleenup.com/",
    domain: "kleenup.com",
    image: "/projects/kleenup.png",
    hasFullCaseStudy: true,
    gridColSpan: 4,
  },
  {
    id: "savo",
    name: "Savo Prep Center",
    categoryLabel: "E-commerce Ops",
    oneLiner:
      "Internal management system + client-facing platform for a multichannel Amazon/Walmart/eBay fulfillment center — inventory, shipping, and real-time client reporting.",
    caseStudy:
      "Savo Prep Center runs product prep, storage, and direct-to-customer shipping for e-commerce sellers across Amazon, Walmart, eBay, and TikTok Shop from a facility near Indianapolis' major logistics hubs. The business needed to move off spreadsheets entirely — sellers needed real-time inventory visibility, shipment notifications, and platform integrations without calling in for updates. I managed the build of the internal system alongside the client-facing site, prioritizing the reporting and notification layer sellers actually check daily.",
    url: "https://savoprep.com/",
    domain: "savoprep.com",
    image: "/projects/savo.png",
    hasFullCaseStudy: true,
    gridColSpan: 4,
  },
  {
    id: "yana",
    name: "YANA Meals",
    categoryLabel: "Healthcare · Web2",
    oneLiner:
      "Patient portal + cross-platform meal-subscription app with HIPAA-compliant messaging, PERS device integration (fall detection, GPS), and RCM billing — led as TPM end-to-end.",
    caseStudy:
      "YANA Medical needed to unify three moving parts under one roof: a patient-facing web portal, a cross-platform meal-delivery app with dietary-specific plans (Keto, Diabetic-friendly, Vegan), and integration with wearable Personal Emergency Response devices (the Stride smartwatch and Gemini alert device) that needed real-time GPS tracking and fall detection to actually work in the field. As Technical Project Manager, I ran requirement-gathering for HIPAA-compliant messaging and lab-result access, coordinated backend/API teams to connect the patient portal with third-party insurance verification and Revenue Cycle Management systems, and validated acceptance criteria on the modules that couldn't afford to fail — e-prescriptions, telehealth stability, and secure payment processing.",
    url: "https://meal.yanamedical.org/",
    domain: "meal.yanamedical.org",
    image: "/projects/yana-meals.png",
    hasFullCaseStudy: true,
    gridColSpan: 8,
  },
];

export const secondaryProjects: Project[] = [
  {
    id: "duh",
    name: "The DUH",
    categoryLabel: "Web3 · Sports-tech",
    oneLiner:
      "Fantasy sports platform enabling users to mint, burn, and trade liquid athlete assets tied to real-world performance.",
    caseStudy: "",
    url: "https://fantasyfunduhmentals.com/",
    domain: "fantasyfunduhmentals.com",
    image: "",
    hasFullCaseStudy: false,
  },
  {
    id: "plism",
    name: "PLISM Art",
    categoryLabel: "Web3 · Creative",
    oneLiner:
      "Web3 creative platform — coordinated the product build ahead of its public token launch.",
    caseStudy: "",
    url: "https://plism.kryptomind.net/dashboard",
    domain: "plism.kryptomind.net",
    image: "/projects/plism.png",
    hasFullCaseStudy: false,
  },
  {
    id: "peeksta",
    name: "Peeksta AI",
    categoryLabel: "SaaS · AI",
    oneLiner:
      "SaaS platform + website for an AI workforce product — automations and AI employees that plug into existing business workflows.",
    caseStudy: "",
    url: "https://peeksta.com/",
    domain: "peeksta.com",
    image: "",
    hasFullCaseStudy: false,
  },
  {
    id: "adsells",
    name: "Adsells",
    categoryLabel: "Enterprise · B2B",
    oneLiner:
      "Custom internal marketing-campaign planning and execution system for a multi-division advertising group spanning trade marketing, out-of-home media, and digital.",
    caseStudy: "",
    url: "https://adsells.biz/",
    domain: "adsells.biz",
    image: "/projects/adsells.png",
    hasFullCaseStudy: false,
  },
];

export const heroStats = [
  "5+ yrs product delivery",
  "UAE · USA · UK clients",
  "60% faster with AI-assisted tooling",
];

export const sprintSections = [
  {
    id: "backlog",
    label: "BACKLOG",
    headline:
      "Hiring a stranger to run your build is a real risk. Here's how I remove it.",
    body: "You've been burned before — vague scopes, missed updates, a \"developer\" who disappears mid-sprint. I run projects the way enterprise teams do: documented requirements, visible sprints, and a single point of accountability from kickoff to release.",
    visual: "backlog" as const,
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&q=80&auto=format&fit=crop",
    storyBeat: "Chapter 00 — The doubt you already feel before the first standup.",
    imageLeft: false,
  },
  {
    id: "scope",
    label: "SPRINT 01 · SCOPE",
    headline: 'We define exactly what "done" means before anyone writes a line of code.',
    body: "Every engagement starts with a BRD, SRS, and user journey map — not a guess. You'll know the timeline, the milestones, and the risks before you commit a dollar.",
    visual: "scope" as const,
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=900&q=80&auto=format&fit=crop",
    storyBeat: "The plot twist: clarity arrives before code — not after the invoice.",
    imageLeft: true,
  },
  {
    id: "build",
    label: "SPRINT 02 · BUILD",
    headline: "Daily visibility. No black-box weeks.",
    body: "Sprint planning, daily standups, and backlog refinement — run for you, not just for the dev team. I track velocity, defect rate, and cycle time so you always know if we're ahead or behind, and why.",
    visual: "build" as const,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80&auto=format&fit=crop",
    storyBeat: "Mid-story tension: you see every sprint move in real time.",
    imageLeft: false,
  },
  {
    id: "ship",
    label: "SPRINT 03 · SHIP",
    headline: "Quality gates before anything reaches your users.",
    body: "I validate acceptance criteria, release notes, and test coverage myself before sign-off — QA is part of how I manage, not an afterthought I hope the dev team handles.",
    visual: "ship" as const,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80&auto=format&fit=crop",
    storyBeat: "The climax: nothing ships until the acceptance criteria say yes.",
    imageLeft: true,
  },
  {
    id: "support",
    label: "SPRINT 04 · SUPPORT",
    headline: "Shipped isn't the finish line.",
    body: "Post-launch monitoring, feedback cycles, and roadmap planning for what's next — the same accountability that got you to launch, kept through growth.",
    visual: "support" as const,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80&auto=format&fit=crop",
    storyBeat: "Epilogue: launch day is act one of growth, not the end credits.",
    imageLeft: false,
  },
];

export const marqueeItems = [
  "Product Delivery Partner",
  "Idea → Launch",
  "AI · SaaS · Web3",
  "Healthcare · Fintech",
  "Execution · Ownership · Delivery",
  "UAE · USA · UK",
  "Agile · Scrum · Kanban",
  "Cursor · Lovable · v0",
];

export const stackGroups = [
  {
    category: "AI-assisted delivery",
    items: ["Cursor", "Replit", "Lovable", "v0", "Bolt"],
  },
  {
    category: "Project & delivery",
    items: [
      "JIRA",
      "Asana",
      "Trello",
      "Monday.com",
      "OpenProject",
      "Confluence",
      "MS Project",
    ],
  },
  {
    category: "QA & testing",
    items: ["Katalon", "Selenium IDE", "Cypress.io", "Postman"],
  },
  {
    category: "Domains",
    items: [
      "Web3/blockchain",
      "tokenomics",
      "CEX/DEX",
      "AI chatbots",
      "healthcare tech",
      "e-commerce",
      "CRM/CMS",
    ],
  },
];

export type SprintStage = {
  id: string;
  ticketId: string;
  phase: string;
  status: string;
  statusType: "amber" | "teal";
};

export const sprintStages: SprintStage[] = [
  { id: "hero", ticketId: "TICKET-001", phase: "Discovery", status: "In Progress", statusType: "amber" },
  { id: "backlog", ticketId: "TICKET-001", phase: "Backlog Grooming", status: "In Progress", statusType: "amber" },
  { id: "scope", ticketId: "TICKET-001", phase: "Scope", status: "In Progress", statusType: "amber" },
  { id: "build", ticketId: "TICKET-001", phase: "Build", status: "In Progress", statusType: "amber" },
  { id: "ship", ticketId: "TICKET-001", phase: "Ship", status: "In Review", statusType: "amber" },
  { id: "support", ticketId: "TICKET-001", phase: "Support", status: "In Progress", statusType: "amber" },
  { id: "release", ticketId: "TICKET-001", phase: "Release Notes", status: "Delivered", statusType: "teal" },
  { id: "stack", ticketId: "TICKET-001", phase: "Stack Review", status: "In Progress", statusType: "amber" },
  { id: "cta", ticketId: "TICKET-001", phase: "Ready for handoff", status: "Done", statusType: "teal" },
];

export const contactLinks = [
  {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    hint: "Fastest way to reach me for new projects",
    icon: "mail" as const,
  },
  {
    label: "LinkedIn",
    href: siteConfig.linkedin,
    hint: null,
    icon: "linkedin" as const,
  },
  {
    label: "WhatsApp",
    href: `https://wa.me/${siteConfig.phone.replace(/\D/g, "")}`,
    hint: "Fastest way to reach me for new projects",
    icon: "whatsapp" as const,
  },
];
