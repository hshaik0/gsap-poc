/**
 * ============================================================================
 * Content model
 * ----------------------------------------------------------------------------
 * All copy is *inspired by* publicly stated Barbarian positioning, history and
 * service philosophy (creative + innovation agency, "we exist to find a better
 * way", since 2001, NYC, AI-first adaptive brands). It is reimagined here as an
 * original next-generation narrative — no layouts, components or assets are
 * copied from the source.
 * ============================================================================
 */

export const BRAND = {
  name: "BARBARIAN",
  suffix: "NEXT",
  tagline: "We exist to find a better way",
  since: 2001,
  hq: "1 Penn Plaza, New York",
} as const;

export const HERO = {
  eyebrow: "Creative + Innovation Studio — Est. 2001",
  lines: ["FIND", "A BETTER", "WAY"],
  sub: "We turn emerging technology into brand transformation. Strategy, storytelling, design and engineering — built for the intelligence age.",
  cta: "Enter the experience",
  scrollHint: "Scroll to begin",
} as const;

export const MANIFESTO = {
  /** Phrases that cross-fade in the pinned "better way" narrative. */
  phrases: [
    "Most agencies chase what's next.",
    "We invent it.",
    "Status quo is the enemy.",
    "Relentless creativity is the answer.",
    "We exist to find a better way.",
  ],
  closing:
    "Since 2001, that single instinct has powered industry-changing work — from the first interactive frontiers of the web to the agentic interfaces of the intelligence age.",
} as const;

export interface Discipline {
  index: string;
  title: string;
  kicker: string;
  body: string;
  capabilities: string[];
  accent: "plasma" | "cyan" | "ember" | "acid";
}

export const DISCIPLINES: Discipline[] = [
  {
    index: "01",
    title: "Strategy",
    kicker: "Think beyond the brief",
    body: "We pressure-test ambition against culture, technology and business reality — then chart the route to the never-been-done.",
    capabilities: ["Brand & Innovation Strategy", "AI Advisory", "Experience Architecture", "Adaptive Brand Roadmaps"],
    accent: "cyan",
  },
  {
    index: "02",
    title: "Storytelling",
    kicker: "Move at the speed of culture",
    body: "Ideas that inspire, content that performs. We craft narratives that travel across every channel and outpace cultural change.",
    capabilities: ["Creative Campaigns", "Social & Content", "Brand Films", "Generative Content Systems"],
    accent: "ember",
  },
  {
    index: "03",
    title: "Design",
    kicker: "Interaction-first, always",
    body: "Design thinking across every touchpoint — interfaces that feel inevitable, accessible and unmistakably alive.",
    capabilities: ["Experience Design", "Design Systems", "Motion & Interaction", "Generative Interfaces"],
    accent: "plasma",
  },
  {
    index: "04",
    title: "Technology",
    kicker: "Engineer the foundation",
    body: "From enterprise platforms to bespoke real-time experiences. LLM- and stack-agnostic systems built to adapt and scale.",
    capabilities: ["Platform Engineering", "AI Integration", "Creative Technology", "Barbarian CORE"],
    accent: "acid",
  },
];

export interface WorkItem {
  id: string;
  client: string;
  title: string;
  discipline: string;
  year: string;
  blurb: string;
  metric: string;
  metricLabel: string;
  /** Gradient stops for the panel treatment. */
  gradient: [string, string];
}

export const WORK: WorkItem[] = [
  {
    id: "ge",
    client: "GE",
    title: "Imagination at Work, Reimagined",
    discipline: "Brand Platform · Creative Technology",
    year: "—",
    blurb: "An always-on brand platform translating deep-tech innovation into stories people feel, not just read.",
    metric: "9.4×",
    metricLabel: "engagement lift",
    gradient: ["#38e8ff", "#6d5bff"],
  },
  {
    id: "etihad",
    client: "Etihad",
    title: "The Journey Before the Journey",
    discipline: "Experience Design · Platform",
    year: "—",
    blurb: "A premium, motion-rich booking experience that makes anticipation part of the luxury.",
    metric: "+38%",
    metricLabel: "conversion",
    gradient: ["#ff5e3a", "#6d5bff"],
  },
  {
    id: "samsung",
    client: "Samsung",
    title: "Hardware, Made Human",
    discipline: "Product Storytelling · Motion",
    year: "—",
    blurb: "Launch experiences that turn spec sheets into cinematic, scroll-driven product narratives.",
    metric: "120M",
    metricLabel: "reach",
    gradient: ["#6d5bff", "#38e8ff"],
  },
  {
    id: "jbl",
    client: "JBL",
    title: "Sound You Can See",
    discipline: "Creative Technology · WebGL",
    year: "—",
    blurb: "Audio-reactive visual systems that let the web hear the music and move with it.",
    metric: "Site of",
    metricLabel: "the Day",
    gradient: ["#c9f73c", "#38e8ff"],
  },
  {
    id: "mucinex",
    client: "Mucinex",
    title: "A Brand With Character",
    discipline: "Social · Content · AI",
    year: "—",
    blurb: "A culturally fluent content engine producing on-brand work at the speed of the feed.",
    metric: "2.1B",
    metricLabel: "impressions",
    gradient: ["#ff5e3a", "#c9f73c"],
  },
];

export interface Milestone {
  year: string;
  title: string;
  body: string;
  era: "origin" | "scale" | "transform" | "intelligence";
}

export const TIMELINE: Milestone[] = [
  {
    year: "2001",
    title: "A technology production shop",
    body: "Born as a highly specialized studio exploring new frontiers of brand building — building the interactive experiences other agencies couldn't.",
    era: "origin",
  },
  {
    year: "2004",
    title: "Inventing the next thing",
    body: "Provocative, technology-led ideas put the studio on the map. The instinct: reject the status quo, do the never-been-done.",
    era: "origin",
  },
  {
    year: "2009",
    title: "Boutique, supercharged",
    body: "Global scale and capital investment expanded our capabilities — still boutique in spirit, now with worldwide reach.",
    era: "scale",
  },
  {
    year: "2016",
    title: "Full-service digital agency",
    body: "Famous work for GE, Etihad, Samsung, Mucinex and JBL as our craft spanned strategy, story, design and technology.",
    era: "scale",
  },
  {
    year: "2024",
    title: "Enterprise transformation",
    body: "A specialized enterprise technology partner joined the family — a 20+ year record of modernizing deteriorating systems at scale.",
    era: "transform",
  },
  {
    year: "2025",
    title: "An AI innovation practice",
    body: "New executive leadership, a Hyderabad studio, a new NYC HQ — and a formalized AI innovation practice for the intelligence age.",
    era: "intelligence",
  },
  {
    year: "NEXT",
    title: "Adaptive brands",
    body: "Agentic storefronts, generative interfaces and context engines. Brands that sense, adapt and respond — in real time, on brand.",
    era: "intelligence",
  },
];

export interface AICapability {
  title: string;
  body: string;
}

export const AI_FUTURES = {
  eyebrow: "Adaptive Brand Solutions",
  heading: "Enter the\nintelligence age",
  intro:
    "AI isn't just changing how we work — it's changing how people interact with their worlds and with information. We build at the frontier of intelligent ecosystems and generative interfaces.",
  capabilities: [
    {
      title: "Agentic Commerce",
      body: "Storefronts and discovery engines that meet customers in the moment, orchestrating across every channel.",
    },
    {
      title: "Generative Interfaces",
      body: "Experience engines that compose themselves around each user, grounded in real-time signals and brand intelligence.",
    },
    {
      title: "Content Orchestration",
      body: "Production automated across channels. Modular by design, on-brand by default — without sacrificing integrity.",
    },
    {
      title: "Agentic CRM",
      body: "Systems that let brands truly know customers and stay present, remembered and chosen over time.",
    },
    {
      title: "Brand Intelligence",
      body: "From workflow intelligence to custom brand AI and governance — operating at the speed today's market demands.",
    },
    {
      title: "Barbarian CORE",
      body: "Proprietary, LLM- and stack-agnostic building blocks that deliver adaptive solutions faster and with greater impact.",
    },
  ] satisfies AICapability[],
} as const;

export const FINAL = {
  pre: "Our story will always be",
  emphasis: "in progress",
  line: "We exist to find a better way",
  signoff: "Let's build what's never been built.",
  cta: "Start a conversation",
} as const;

/** Phrases for the velocity-reactive kinetic marquee interlude. */
export const MARQUEE = [
  "Find a better way",
  "Invent the next thing",
  "Strategy",
  "Storytelling",
  "Design",
  "Technology",
  "Adaptive brands",
  "The intelligence age",
  "Status quo rejected",
] as const;

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

/** Animated count-up figures for the stats band. */
export const STATS: Stat[] = [
  { value: 25, suffix: "+", label: "Years inventing the next thing" },
  { value: 50, suffix: "+", label: "World-class brands shaped" },
  { value: 4, label: "Disciplines, one relentless team" },
  { value: 2001, label: "Founded in New York City" },
];

export interface NavItem {
  label: string;
  target: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Ethos", target: "#better-way" },
  { label: "Disciplines", target: "#disciplines" },
  { label: "Work", target: "#work" },
  { label: "Evolution", target: "#timeline" },
  { label: "AI Futures", target: "#ai-futures" },
];
