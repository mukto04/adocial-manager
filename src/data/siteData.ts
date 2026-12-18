/**
 * Adocial — site content.
 * All copy migrated from the `main` branch (siteConfig, home page partials,
 * booking modal and footer). Edit text here; components only render it.
 */

export interface NavLinkItem {
  label: string;
  href: string;
}

export const SITE_META = {
  name: "Adocial",
  legalName: "Adocial Media Ltd.",
  url: "https://adocial.com",
  title: "Adocial — Turn Ad Spend Into Smarter Growth",
  tagline: "Performance Advertising for Ambitious Businesses",
  description:
    "Adocial helps ambitious businesses in the USA, UK, Canada, Australia, and international markets generate qualified leads and scale revenue through strategic Meta & Google advertising.",
  ogDescription:
    "Strategic, performance-focused advertising for ambitious businesses across the USA, UK, Canada, and Australia.",
  keywords: [
    "Adocial",
    "Adocial.com",
    "Performance Advertising Agency",
    "Meta Ads Management",
    "Google Ads Management",
    "Paid Advertising Agency USA",
    "Facebook Ads UK Canada Australia",
    "Conversion Rate Optimization",
    "Server-Side CAPI",
  ],
};

export const CONTACT = {
  email: "adocial07@gmail.com",
  whatsappNumber: "447882760266",
  whatsappDisplay: "+44 7882 760266",
  whatsappLink:
    "https://wa.me/447882760266?text=Hi%20Adocial%2C%20I%20would%20like%20to%20discuss%20our%20ad%20campaigns.",
  officeTimezones: "US (EST/PST) • UK (GMT) • AU (AEST)",
  responseTime: "Avg. response under 2 hours",
};

export const HEADER_NAV_LINKS: NavLinkItem[] = [
  { label: "Services", href: "/services" },
  { label: "Approach", href: "/approach" },
  { label: "Results", href: "/results" },
  { label: "Pricing", href: "/pricing" },
];

export const MOBILE_DRAWER_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  ...HEADER_NAV_LINKS,
  { label: "Contact", href: "/contact" },
];

/* ─── Menu previews (right card in the open menu, keyed by link href) ─ */
export type MenuPreview = {
  title: string;
  cta: string;
  href: string;
  tone: "deep" | "ink" | "strong";
  /** Illustration in /public/images/menu, shown in the card's right panel. */
  image: string;
  /** Panel colour behind the image, matched to the image's own background. */
  imageBg: string;
  /** "cover" fills the panel (edge-to-edge art); "contain" keeps the whole object in view. */
  fit: "cover" | "contain";
};

export const MENU_PREVIEWS: Record<string, MenuPreview> = {
  "/": { title: "Turn ad spend into smarter growth.", cta: "Book a strategy call", href: "/contact", tone: "deep", image: "/images/menu/home.webp", imageBg: "#ffffff", fit: "contain" },
  "/services": { title: "Meta, Google and server-side tracking, managed end to end.", cta: "Explore services", href: "/services", tone: "ink", image: "/images/menu/services.webp", imageBg: "#f7f3e9", fit: "contain" },
  "/approach": { title: "Audit, build, launch, scale. A process built for ROAS.", cta: "See our approach", href: "/approach", tone: "strong", image: "/images/menu/approach-goal-tight.webp", imageBg: "#b5cfd6", fit: "cover" },
  "/results": { title: "Six accounts. Real before-and-after numbers.", cta: "See the results", href: "/results", tone: "deep", image: "/images/menu/results.webp", imageBg: "#ffffff", fit: "contain" },
  "/pricing": { title: "$300/mo flat, or 10-15% of spend. No markup.", cta: "See pricing & ROI", href: "/pricing", tone: "ink", image: "/images/menu/pricing.webp", imageBg: "#ffffff", fit: "contain" },
  "/contact": { title: "Tell us your goals. We reply within 2 hours.", cta: "Start a conversation", href: "/contact", tone: "strong", image: "/images/menu/contact-chat-v2.webp", imageBg: "#ffffff", fit: "contain" },
};

/* ─── Hero ─────────────────────────────────────────────────────────── */
export const HERO = {
  badge: "Performance Advertising",
  headingLead: "Turn ad spend into",
  rotatingWords: [
    { prefix: "smarter", accent: "growth." },
    { prefix: "real", accent: "revenue." },
    { prefix: "scale &", accent: "profit." },
    { prefix: "measurable", accent: "ROI." },
  ],
  copy: "We help ambitious businesses reach the right people, generate qualified leads, and make clearer decisions through strategic, performance-focused advertising.",
  primaryCta: { label: "Book a free strategy call", href: "/contact" },
  secondaryCta: { label: "Explore our services", href: "/services" },
  video: {
    label: "Watch video",
    src: "/videos/hero-720.mp4",
    webm: "/videos/hero-720.webm",
    poster: "/videos/hero-poster.webp",
  },
  note: "Clear strategy. Thoughtful testing. Transparent reporting.",
  principles: ["Signal-led", "Test-driven", "Human clarity"],
  trust: ["Meta Certified Media Buying", "Google Premier Partner", "$3.4M+ Audited Spend"],
};

/* ─── Platforms ────────────────────────────────────────────────────── */
export const PLATFORMS_INTRO = {
  eyebrow: "Official Advertising Networks",
  copy: "One cohesive, data-driven strategy across high-converting channels",
};

export const AD_PLATFORMS = [
  { id: "google", name: "Google Ads", spec: "Search & Performance Max", tag: "High Intent" },
  { id: "meta", name: "Meta Ads", spec: "Advantage+ & Scale", tag: "Volume & Scale" },
  { id: "instagram", name: "Instagram Ads", spec: "Reels & Visual Creative", tag: "Brand Velocity" },
  { id: "youtube", name: "YouTube Ads", spec: "Video Action Campaigns", tag: "High LTV" },
] as const;

export const PLATFORM_TRUST = [
  "Server-side CAPI & first-party signal",
  "Meta Certified & Google Premier buyers",
  "Multi-touch attribution, zero double counts",
];

/* ─── Services ─────────────────────────────────────────────────────── */
export interface ServiceItem {
  id: "meta" | "google" | "tracking";
  number: string;
  title: string;
  platform: string;
  description: string;
  summary: string;
  linkLabel: string;
  tags: string[];
  /** Detail bullets on /services (tags stay the short version). */
  points: string[];
  /** Two proof figures shown under the description on /services. */
  stats: { value: string; label: string }[];
}

export const SERVICES_INTRO = {
  eyebrow: "What we do",
  heading: "Good ads aren’t luck.",
  headingAccent: "They’re built with intent.",
  copy: "From the first click to the meaningful action, we bring strategy, creative testing, and measurement together to make every decision more considered.",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "meta",
    number: "01 / META",
    title: "Meta Ads Management",
    platform: "Facebook & Instagram",
    description:
      "Reach the right people on Facebook and Instagram with thoughtful targeting, creative experimentation, and campaigns built around your business goals.",
    summary:
      "Full-funnel campaign planning, dynamic creative testing, high-intent audience segmentation, and algorithmic scaling across Meta's ecosystem.",
    linkLabel: "Explore Meta Ads",
    tags: ["Full-funnel planning", "Dynamic creative testing", "Audience segmentation"],
    points: [
      "Full-funnel audience segmentation",
      "Dynamic creative tests on hooks, body & CTAs",
      "Fatigue killswitches & budget pacing",
      "Native 9:16 Reels & UGC frameworks",
    ],
    stats: [
      { value: "4.6x", label: "Avg. ROAS" },
      { value: "3 × 2", label: "Hooks × angles per sprint" },
    ],
  },
  {
    id: "google",
    number: "02 / SEARCH",
    title: "Google Ads Management",
    platform: "Search & Performance Max",
    description:
      "Meet customers when intent is high with focused search campaigns, smarter keyword decisions, and continual bid and landing-page optimization.",
    summary:
      "High-intent search capture, negative keyword sculpting, Smart Bidding alignment, and commercial audience feeds engineered for lead acquisition.",
    linkLabel: "Explore Google Ads",
    tags: ["High-intent search", "Negative keyword sculpting", "Smart Bidding"],
    points: [
      "Negative keyword sculpting, no broad-match bleed",
      "Exact-match tiers that filter junk queries",
      "Performance Max across Search, Maps & YouTube",
      "Smart Bidding on target CPA & target ROAS",
    ],
    stats: [
      { value: "94%", label: "Exact-match Quality Score" },
      { value: "$0", label: "Spent on junk queries" },
    ],
  },
  {
    id: "tracking",
    number: "03 / INTELLIGENCE",
    title: "Tracking & Optimization",
    platform: "CAPI & Attribution Intelligence",
    description:
      "Understand what’s working through clear measurement, useful reporting, structured tests, and practical next steps grounded in data.",
    summary:
      "Server-side Conversion API deployment, multi-touch event verification, zero iOS data loss, and structured testing for data-informed budget decisions.",
    linkLabel: "Explore optimization",
    tags: ["Server-side CAPI", "Multi-touch verification", "Structured testing"],
    points: [
      "First-party server tokens past ad-blockers & iOS",
      "Multi-touch deduplication, no double counts",
      "Shopify, HubSpot & CRM offline events",
      "Weekly Loom audits from inside your account",
    ],
    stats: [
      { value: "9.6/10", label: "Event match quality" },
      { value: "38ms", label: "Server CAPI latency" },
    ],
  },
];

/* ─── Strategy / The Adocial difference ────────────────────────────── */
export const STRATEGY = {
  eyebrow: "The Adocial difference",
  heading: "Every click has a story.",
  headingAccent: "Let’s understand it.",
  copy: "Advertising works best when each part connects: a clear offer, the right audience, a useful landing experience, and measurement that helps you learn.",
  coreLabel: "Growth system",
  nodes: [
    { title: "Audience", text: "Reach with purpose" },
    { title: "Campaigns", text: "Test & learn" },
    { title: "Measurement", text: "Track what matters" },
    { title: "Optimization", text: "Improve with insight" },
  ],
  features: [
    {
      title: "Strategy before spend",
      text: "Start with business goals and customer intent, not a one-size-fits-all campaign.",
    },
    {
      title: "Measure what matters",
      text: "Focus on meaningful actions and clear reporting instead of vanity metrics alone.",
    },
    {
      title: "Keep learning, keep improving",
      text: "Use structured testing and regular reviews to make better-informed decisions.",
    },
  ],
};

/* ─── Process / Operating system ───────────────────────────────────── */
export const PROCESS_INTRO = {
  eyebrow: "The Adocial Operating System",
  heading: "Thoughtful work.",
  headingAccent: "Engineered step by step.",
  copy: "You’ll always know what we’re testing, why it matters, and where every dollar goes. No vanity metrics, no mystery spreadsheets, and zero black-box secrecy.",
  cta: { label: "Talk through your goals", href: "/contact" },
  capacity: "Accepting 2 new partners this month",
};

export const PROCESS_PILLARS = [
  {
    icon: "shield",
    title: "100% Account Ownership",
    figure: "100",
    unit: "percent yours",
    note: "Full root access",
    value: "Always",
    text: "You retain full root access to your ad accounts, pixels, and creative assets at all times.",
  },
  {
    icon: "video",
    title: "Weekly Loom Video Briefs",
    figure: "1",
    unit: "video every week",
    note: "Loom walkthrough",
    value: "Weekly",
    text: "Every week, your media buyer records an honest video walkthrough of metrics and next tests.",
  },
  {
    icon: "zap",
    title: "7-Day Creative Sprints",
    figure: "7",
    unit: "days per sprint",
    note: "Fresh creative every",
    value: "7 days",
    text: "Continuous creative iteration with fresh angles, hooks, and formats deployed every 7 days.",
  },
  {
    icon: "user",
    title: "Dedicated Senior Buyer",
    figure: "1",
    unit: "senior buyer on your account",
    note: "No junior hand-offs",
    value: "1-to-1",
    text: "One senior media buyer owns your account end to end. No junior hand-offs and no account-manager middlemen.",
  },
  {
    icon: "unlock",
    title: "Zero Long-Term Lock-in",
    figure: "0",
    unit: "months locked in",
    note: "Rolling agreement",
    value: "30 days",
    text: "No 12-month handcuffs. We operate on rolling 30-day agreements and earn your trust each month.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    number: "01",
    timing: "Days 1-3",
    title: "Audit & Discover",
    summary: "Find where budget leaks and where scale is hiding.",
    deliverable: "24-point audit & growth roadmap",
    outcome: "Identify 20–35% wasted ad spend",
    points: ["Wasted-spend & pixel health audit", "Blended CAC & breakeven ROAS model", "Competitor creative teardown", "Access by invite, never a password"],
    description:
      "We analyze your past spend, pixel health, CAC benchmarks, and creative history to pinpoint exactly where budget is being wasted and where immediate scale potential lies.",
  },
  {
    number: "02",
    timing: "Days 4-5",
    title: "Strategy & Architecture",
    summary: "Full-funnel structure built around your unit economics.",
    deliverable: "Multi-platform growth map",
    outcome: "Campaigns live in 3–5 business days",
    points: ["Full-funnel structure across Meta & Google", "Audience exclusions & offer angles", "Test budgets set to your margins", "Shopify, HubSpot & CRM sync planned"],
    description:
      "We engineer full-funnel campaign structures across Meta & Google, configuring audience exclusions, custom offer angles, and testing budgets tailored to your unit economics.",
  },
  {
    number: "03",
    timing: "Weekly sprints",
    title: "Launch & Signal Verification",
    summary: "Go live with server-side tracking you can trust.",
    deliverable: "Cloudflare CAPI + GTM server container",
    outcome: "99.4% event match rate",
    points: ["Server-side CAPI for Meta & Google", "Event deduplication, EMQ 9.0+", "7-day sprints: 3 hooks × 2 bodies × 2 CTAs", "Hooks built for a 3-second hold"],
    description:
      "All campaigns launch with first-party CAPI server tracking verified for 100% signal accuracy. We deploy high-converting creative angles and capture algorithmic data.",
  },
  {
    number: "04",
    timing: "Continuous",
    title: "Scale, Optimize & Report",
    summary: "Cut losers, scale winners, report weekly in plain terms.",
    deliverable: "Weekly Loom audits + Slack portal",
    outcome: "3x longer creative lifespan",
    points: ["Budgets scaled in 15–20% steps", "Fatigue killswitches cut losers early", "Bid caps & negative keywords on Google", "10-minute Loom on the raw numbers"],
    description:
      "We cut unprofitable ad sets fast, double down on winning hooks, and provide weekly Loom video walkthroughs with transparent, zero-jargon metrics.",
  },
];

/* ─── Comparison (phrased from main's process + CTA copy) ──────────── */
export const COMPARISON = {
  eyebrow: "Why Adocial",
  heading: "Zero black-box secrecy.",
  copy: "You’ll always know what we’re testing, why it matters, and where every dollar goes.",
  otherLabel: "(Typical agencies)",
  oursLabel: "(Adocial)",
  other: [
    "Vanity metrics",
    "Mystery spreadsheets",
    "One-size-fits-all campaigns",
    "12-month lock-in contracts",
    "Agency-held ad accounts",
  ],
  ours: [
    "Meaningful actions & clear reporting",
    "Weekly Loom video walkthroughs",
    "Strategy before spend",
    "Rolling 30-day agreements",
    "100% client-owned accounts",
  ],
};

/* ─── Insights / How we think ──────────────────────────────────────── */
export const INSIGHTS_INTRO = {
  eyebrow: "How we think",
  heading: "Beyond the click.",
  headingAccent: "Closer to what counts.",
  copy: "We connect the details of a campaign to the bigger picture: customer intent, useful creative, and decisions that move the business forward.",
};

export const INSIGHTS = [
  {
    label: "Measure with meaning",
    title: "Make the numbers tell a clearer story.",
    text: "Good reporting should help you understand what happened, what it might mean, and what to test next.",
    chips: ["What happened", "What it means", "What to test next"],
  },
  {
    label: "Test with purpose",
    title: "Creative is a conversation, not a guess.",
    text: "Test clear hypotheses, learn how people respond, and use those insights to make the next iteration stronger.",
    chips: ["The message", "The audience", "The learning"],
  },
];

/* ─── FAQ ──────────────────────────────────────────────────────────── */
export const FAQ_INTRO = {
  eyebrow: "Questions & answers",
  heading: "A few things you might",
  headingAccent: "be wondering.",
  copy: "Every business is different. Here’s a little more about how working together can begin.",
};

export const FAQ_ITEMS = [
  {
    id: "faq-1",
    question: "Which advertising platforms do you manage?",
    answer:
      "Adocial focuses on Meta Ads (Facebook and Instagram) and Google Ads, with campaign tracking and optimization as part of a considered performance approach.",
  },
  {
    id: "faq-2",
    question: "What kind of businesses do you work with?",
    answer:
      "We’re interested in ambitious small and medium-sized businesses, e-commerce brands, and service businesses. A first conversation helps us understand whether the fit is right.",
  },
  {
    id: "faq-3",
    question: "How much should I spend on ads?",
    answer:
      "It depends on your market, goals, offer, and economics. We’ll discuss a realistic starting budget based on your situation instead of suggesting a universal number.",
  },
  {
    id: "faq-4",
    question: "How soon will I see results?",
    answer:
      "Timing varies by platform, offer, audience, budget, and tracking quality. We focus on establishing a useful baseline, learning from early signals, and communicating progress honestly.",
  },
  {
    id: "faq-access",
    question: "How do we give you access to our ad accounts?",
    answer:
      "You never share a password. You invite our agency partner ID into your Meta Business Portfolio or Google Ads Manager with media-buyer permissions, and keep full ownership of the account and budget.",
  },
  {
    id: "faq-retainer",
    question: "How does the $300/month flat retainer work?",
    answer:
      "You hire Adocial as your remote ads manager. We build, monitor, test and optimise your campaigns. Meta or Google bill ad spend straight to your card with zero agency markup, on rolling 30-day terms.",
  },
  {
    id: "faq-capi",
    question: "How is server-side CAPI different from a standard pixel?",
    answer:
      "Browser pixels lose 30–45% of conversion data to iOS 14.5+, ad blockers and cookie limits. Server-side CAPI sends first-party events from your server to Meta and Google, restoring attribution and lowering blended CAC.",
  },
  {
    id: "faq-launch",
    question: "How quickly will campaigns launch?",
    answer:
      "After the discovery call and account audit, tracking is verified and new campaign structures go live within 3 to 5 business days.",
  },
  {
    id: "faq-5",
    question: "How do we get started?",
    answer:
      "Send us a message or book an introductory call. We’ll learn about your business, discuss your goals, and outline sensible next steps.",
  },
];

/* ─── CTA ──────────────────────────────────────────────────────────── */
export const CTA = {
  eyebrow: "Start your next chapter",
  heading: "Ready to make your ad spend",
  headingAccent: "work smarter?",
  copy: "Tell us about your business and what you’re working toward. Let’s explore whether a more thoughtful approach to advertising could help.",
  primary: "Start a conversation",
  secondary: "Email Adocial",
  guarantees: [
    "15-Minute Zero Obligation Audit",
    "No Long-Term Contracts (30-Day Terms)",
    "100% Client-Owned Account Access",
  ],
};

/* ─── Home closing CTA (orbiting tiles) ────────────────────────────── */
export const ORBIT_CTA = {
  headingLines: ["Ads get scrolled past.", "Yours won’t be."],
  copy: "A free audit of your Meta and Google ads. No pitch.",
  primary: { label: "Book a free call", href: "/contact" },
  secondary: { label: "See our results first", href: "/results" },
  /** 13 tiles around the ring; the ring turns once every ~82s. */
  tiles: [
    "/images/orbit/meta.webp",
    "/images/orbit/youtube.webp",
    "/images/orbit/growth-chart.webp",
    "/images/orbit/facebook.webp",
    "/images/menu/services.webp",
    "/images/orbit/instagram.webp",
    "/images/menu/contact-chat-v2.webp",
    "/images/services/tracking-card.webp",
    "/images/orbit/target.webp",
    "/images/faq/faq-book.webp",
    "/images/menu/pricing.webp",
    "/images/orbit/handshake.webp",
    "/images/orbit/verified-badge.webp",
  ],
};

/* ─── Footer ───────────────────────────────────────────────────────── */
export const FOOTER = {
  ctaEyebrow: "Let’s talk",
  bio: "Thoughtful performance advertising engineered to scale ambitious brands with clarity, rigorous testing, and predictable revenue.",
  navigation: HEADER_NAV_LINKS,
  channels: [
    { label: "Meta Ads (Facebook & IG)", href: "/services" },
    { label: "Google Search & PMax", href: "/services" },
    { label: "YouTube Action Ads", href: "/services" },
    { label: "Conversion Tracking & CAPI", href: "/services" },
  ],
  tagline: "Performance Advertising Agency",
  ctaHeading: "Let’s turn your ad spend into growth you can measure.",
  ctaLabel: "Book a strategy call",
  statement: "The clearest way to grow with Meta & Google ads.",
  columns: [
    {
      title: "Services",
      links: [
        { label: "Meta Ads (Facebook & IG)", href: "/services" },
        { label: "Google Search & PMax", href: "/services" },
        { label: "YouTube Action Ads", href: "/services" },
        { label: "Conversion Tracking & CAPI", href: "/services" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Our approach", href: "/approach" },
        { label: "Results", href: "/results" },
        { label: "Pricing & ROI", href: "/pricing" },
        { label: "FAQ", href: "/pricing#faq" },
        { label: "Our thinking", href: "/approach#insights" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ],
};

/* ─── Contact / strategy request form ──────────────────────────────── */
export const CONTACT_PAGE = {
  eyebrow: "Contact",
  badge: "Free 15-minute strategy review",
  heading: "Let’s talk about",
  headingMuted: "your ad strategy.",
  panelHeading: "Got a growth goal? We’ll map the plan to hit it.",
  panelCopy: "Tell us about your business and where you want to take it.",
  // Left column of the contact page: one row per way to reach us.
  reach: [
    { id: "chat", title: "Chat to us", note: "Avg. response under 2 hours." },
    { id: "email", title: "Email us", note: "For briefs, audits and questions." },
    { id: "hours", title: "Where we work", note: "Serving clients across three regions." },
  ],
  helpLabel: "How can we help?",
  copy: "Zero sales pressure. We evaluate unit margins and determine if paid advertising can scale your offer.",
  timezones: [
    { value: "US (EST/PST)", label: "USA & Canada (EST / PST)" },
    { value: "UK (GMT)", label: "United Kingdom (GMT / BST)" },
    { value: "AU (AEST)", label: "Australia (AEST / AWST)" },
    { value: "Europe / Other", label: "Europe / Other International" },
  ],
  channels: [
    { value: "Meta Ads (FB/IG)", label: "Meta Ads (Facebook & Instagram)" },
    { value: "Google Ads (Search/PMax)", label: "Google Ads (Search & PMax)" },
    { value: "Both (Meta & Google)", label: "Both Meta & Google Omnichannel" },
    { value: "Tracking & CAPI Only", label: "Tracking & CAPI Optimization" },
  ],
  budgets: [
    { value: "$2,000 - $5,000/mo", label: "$2,000 – $5,000 / month" },
    { value: "$5,000 - $15,000/mo", label: "$5,000 – $15,000 / month" },
    { value: "$15,000 - $50,000/mo", label: "$15,000 – $50,000 / month" },
    { value: "$50,000+/mo", label: "$50,000+ / month (Enterprise)" },
  ],
  messagePlaceholder:
    "e.g. Scaling Meta CPA, setting up server-side CAPI, or capturing high-intent Google search traffic...",
  submit: "Send strategy request",
  trust: ["Zero passwords shared", "100% client-owned accounts"],
  successTitle: "Strategy request received",
};

/* ─── Home layout labels ───────────────────────────────────────────────
 * Section framing for the home page. Every claim below restates commitments
 * already made above (pillars, CTA guarantees, contact). No invented results.
 */
export const HOME = {
  // Social proof above the word-reveal statement. Add real client photos as
  // public/images/avatars/<file>.jpg and set `src`; without it initials show.
  statementProof: {
    label: "Trusted by growing brands worldwide",
    avatars: [
      { initials: "JM", src: "" },
      { initials: "SR", src: "" },
      { initials: "AK", src: "" },
      { initials: "LT", src: "" },
    ],
  },
  intro: {
    greeting: "Meta & Google Ads",
    lede: "Performance advertising that brings qualified leads, not just clicks.",
  },
  // Crossed marquee tapes under the proof cards.
  tapes: {
    dark: ["Google Ads", "Meta Ads", "Instagram Ads", "YouTube Ads", "TikTok Ads", "Performance Max", "Advantage+"],
    brand: ["Qualified leads", "Server-side CAPI", "Shopify & CRM sync", "Creative testing", "Attribution", "ROAS", "Scale"],
  },
  // Icon wall of platforms and placements we run and measure. Only list
  // channels the services pages already cover.
  integrations: {
    eyebrow: "Integrations",
    heading: "Every platform",
    headingMuted: "your ads run and report on",
    items: [
      { id: "meta", name: "Meta" },
      { id: "googleads", name: "Google Ads" },
      { id: "facebook", name: "Facebook" },
      { id: "google", name: "Google Search" },
      { id: "instagram", name: "Instagram" },
      { id: "youtube", name: "YouTube" },
      { id: "messenger", name: "Messenger" },
      { id: "gmail", name: "Gmail" },
      { id: "whatsapp", name: "WhatsApp" },
      { id: "maps", name: "Google Maps" },
      { id: "tiktok", name: "TikTok" },
      { id: "analytics", name: "Google Analytics" },
      { id: "shopify", name: "Shopify" },
      { id: "tagmanager", name: "Tag Manager" },
    ],
  },
  proof: {
    heading: "Built on terms",
    headingMuted: "you can hold us to.",
    promiseLabel: "The Adocial promise",
    // Centre figure of the floating-card stage.
    headline: { value: "100%", label: "Client-owned ad accounts, pixels and creative. You keep everything, always." },
    // Four tilted cards orbiting the centre figure. Restated commitments only.
    chips: [
      { icon: "signal", value: "CAPI", label: "Server-side tracking", tag: "Live" },
      { icon: "report", value: "Weekly", label: "Loom walkthroughs", tag: "Plain terms" },
      { icon: "lock", value: "Zero", label: "Passwords shared", tag: "Secure" },
      { icon: "card", value: "Your card", label: "Budget stays with you", tag: "Direct" },
    ],
    // Bottom strip under the centre figure.
    bar: [
      { value: "7-day", label: "Creative sprints" },
      { value: "30-day", label: "Rolling agreements" },
      { value: "<2 hrs", label: "Avg. response time" },
    ],
    terms: [
      { value: "100%", label: "Client-owned ad accounts, pixels and creative" },
      { value: "7-day", label: "Creative sprints with fresh angles and hooks" },
      { value: "30-day", label: "Rolling agreements. No long-term lock-in" },
    ],
  },
  channels: {
    eyebrow: "Channels",
    heading: "Channels we",
    headingMuted: "run every day.",
  },
  why: {
    eyebrow: "Why Adocial",
    heading: "Why brands choose",
    headingMuted: "and stay with us?",
    sub: "Everything you need. In one place.",
  },
  offer: {
    eyebrow: "What we offer",
    heading: "Three services.",
    headingMuted: "One growth system.",
  },
  process: {
    eyebrow: "How it works",
    heading: "From audit",
    headingMuted: "to scale.",
    tags: ["Audit", "Strategy", "Launch", "Scale"],
    stat: { label: "Signal accuracy", value: "100%", text: "Verified with server-side CAPI." },
    /** Bento captions (ScaleLab-style): small uppercase eyebrow + title under each visual. */
    bento: {
      stages: { eyebrow: "Four stages", title: "One team, audit to scale" },
      toolkit: { eyebrow: "02 · Days 4-5", title: "Strategy & Architecture" },
      audit: { eyebrow: "01 · Days 1-3", title: "Audit & Discover", note: "Leaks flagged in week one" },
      signal: { eyebrow: "03 · Weekly sprints", title: "Launch & Signal Verification" },
      report: { eyebrow: "04 · Continuous", title: "Scale, Optimize & Report", badge: "Weekly Loom" },
      video: {
        eyebrow: "In motion",
        title: "A live campaign",
        src: "/videos/case-study-sneaker-720.mp4",
        webm: "/videos/case-study-sneaker-720.webm",
        poster: "/videos/case-study-sneaker-poster.webp",
      },
    },
  },
  engage: {
    eyebrow: "Engagement",
    heading: "Simple and",
    headingMuted: "transparent engagement.",
    priceLead: "Flat management from",
    priceStrong: "$300/mo",
    priceUnit: "/ rolling 30-day terms · zero spend markup",
    included: "What's included:",
    note: "Budgets depend on your market, offer and economics. We'll recommend a realistic starting point on the call.",
    cta: "Book a call",
  },
  insights: {
    cta: "Talk to us",
  },
  faq: {
    eyebrow: "FAQ",
    heading: "Everything you",
    headingMuted: "need to know.",
    asideTitle: "Looking for something specific?",
    asideCopy: "Every good campaign starts with a clear strategy. Let's discuss yours.",
    asideCta: "Book a call",
    emailLead: "Prefer email? We're at",
    // Questions shown in the pricing-page FAQ panel (subset of FAQ_ITEMS ids, in order).
    featured: ["faq-retainer", "faq-access", "faq-capi", "faq-launch", "faq-1", "faq-3", "faq-4", "faq-5"],
  },
  contact: {
    eyebrow: "Contact",
    heading: "What can we",
    headingMuted: "help you with?",
    interestLabel: "I am interested in",
    submit: "Send message",
    consent: "By submitting, you agree to our",
  },
};

/* ─── Clients (who we work with) ───────────────────────────────────── */
export type ClientIconId = "store" | "pin" | "rocket" | "spark" | "code" | "globe" | "course";

export interface ClientSegment {
  title: string;
  copy: string;
  icon: ClientIconId;
  /** Spans both grid columns on desktop. */
  wide?: boolean;
  /** Card illustration under /public. Empty string renders the icon placeholder. */
  image: string;
  /** Extra padding for art that reads larger than its neighbours ("extra" = one step more). */
  imageInset?: boolean | "extra";
}

export const CLIENTS = {
  eyebrow: "OUR CLIENTS",
  headingLines: ["Brands that", "trust Adocial", "to scale faster"],
  heading: "Brands that trust us",
  headingMuted: "to scale faster.",
  segments: [
    {
      title: "E-commerce Brands",
      copy: "Profitable Meta and Google campaigns for online stores, built around real margins.",
      icon: "store",
      image: "/images/clients/ecommerce-cart.png",
    },
    {
      title: "Local Businesses",
      copy: "A steady flow of qualified leads for service businesses in crowded local markets.",
      icon: "pin",
      image: "/images/clients/local-store.png",
      // Art fills more of its canvas than the others; inset it to match.
      imageInset: true,
    },
    {
      title: "Fast-Growing Startups",
      copy: "Strategy, launch and weekly optimisation for startups that need paid growth to compound, not stall.",
      icon: "rocket",
      image: "/images/clients/local-growth.png",
      wide: true,
    },
    {
      title: "Creators & Personal Brands",
      copy: "Ads that grow reach, build an audience and turn attention into sales.",
      icon: "spark",
      image: "/images/clients/creator-camera.png",
      imageInset: "extra",
    },
    {
      title: "SaaS Companies",
      copy: "High-intent traffic and trial sign-ups from acquisition built on your funnel data.",
      icon: "code",
      image: "/images/clients/saas-code.png",
      imageInset: "extra",
    },
    {
      title: "Global Online Stores",
      copy: "Campaigns that scale across countries with localised creative and clear reporting.",
      icon: "globe",
      image: "/images/clients/global-orbit.png",
      imageInset: true,
    },
    {
      title: "Digital Products & Courses",
      copy: "Launch and evergreen funnels that sell courses, memberships and digital offers.",
      icon: "course",
      image: "/images/clients/course-cap.png",
      imageInset: "extra",
    },
  ] satisfies ClientSegment[],
};

/* ─── Engine dashboard (Approach) ──────────────────────────────────── */
export const ENGINE = {
  title: "Adocial Intelligence Engine",
  badge: "Live CAPI",
  channels: ["Meta Ads", "Google Ads", "CAPI Signal"],
  kpis: [
    { label: "30-day spend", value: "$48,620", delta: "+18.4%", note: "Scaled with margin" },
    { label: "Revenue", value: "$214,890", delta: "+34.2%", note: "First-party verified" },
    { label: "Blended ROAS", value: "4.42x", delta: "vs 3.2x", note: "Across full funnel" },
    { label: "Match quality", value: "9.6 / 10", delta: "Great", note: "Zero iOS drop-off" },
  ],
  campaigns: [
    { stage: "Scale", name: "Advantage+ Shopping", detail: "8 top video hooks", spend: "$24,180", roas: "4.90x" },
    { stage: "Testing", name: "UGC Angles Sprint #12", detail: "Problem-solution vs unboxing", spend: "$6,450", roas: "4.15x" },
    { stage: "Retargeting", name: "MOFU / BOFU Catalog", detail: "Viewed 30d · purchasers excluded", spend: "$4,820", roas: "6.24x" },
  ],
  footnote: "You own 100% of your ad account data. Zero markup on ad spend.",
};

/* ─── ROI calculator ───────────────────────────────────────────────── */
export const ROI = {
  eyebrow: "ROI simulator",
  heading: "Project your return",
  headingMuted: "with zero hidden markup.",
  copy: "Set a monthly budget and target ROAS to see projected sales, margin lift and what a flat $300/mo fee saves versus a 15% agency fee.",
  spend: { min: 2000, max: 50000, step: 500, initial: 10000 },
  roas: { min: 2.5, max: 6, step: 0.1, initial: 4.2, marks: ["2.5x breakeven", "4.2x Adocial avg", "6.0x high scale"] },
  flatFee: 300,
  agencyRate: 0.15,
  cta: "Build this plan on WhatsApp",
  note: "Projections are illustrative, not a guarantee of results.",
};

/* ─── Case studies (Proof) ─────────────────────────────────────────── */
export type CaseCategory = "DTC E-Commerce" | "B2B Lead Gen" | "Consumer Brands";

export interface CaseStudy {
  category: CaseCategory;
  sector: string;
  lift: string;
  title: string;
  client: string;
  challenge: string;
  solution: string;
  metrics: { label: string; before: string; after: string; change: string }[];
  quote: string;
  author: string;
  role: string;
  /** Optional visual for the home case card; empty renders the placeholder slot. */
  image?: string;
}

export const PROOF = {
  eyebrow: "Audited performance",
  heading: "Documented results",
  headingMuted: "across client accounts.",
  copy: "Every campaign runs inside the client's own ad account, so every number below is visible to them.",
  challengeLabel: "Challenge",
  solutionLabel: "Solution",
  filters: ["All", "DTC E-Commerce", "B2B Lead Gen", "Consumer Brands"] as const,
  cta: "Audit my ad account free",
  ownership: "All data, pixels, conversions and creative remain your property.",
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    category: "DTC E-Commerce",
    sector: "DTC E-commerce",
    lift: "+1,180% revenue",
    title: "Scaling past the $50k/mo ceiling with Advantage+ & CAPI",
    client: "Nordic Home & Decor",
    image: "/images/cases/meta-ads-campaign.webp",
    challenge: "Stuck at 1.9x ROAS with 40% signal loss after iOS updates and ad fatigue.",
    solution: "Rebuilt server-side CAPI on Cloudflare, ran 7-day UGC hook sprints, scaled Advantage+ budgets.",
    metrics: [
      { label: "Monthly spend", before: "$12,400", after: "$68,500", change: "+452%" },
      { label: "Blended ROAS", before: "1.9x", after: "4.4x", change: "+131%" },
      { label: "Monthly sales", before: "$23,500", after: "$301,400", change: "+1,182%" },
    ],
    quote: "Adocial took us from 1.9x to 4.4x ROAS while 5x-ing our monthly spend, all inside our own Meta Business Portfolio.",
    author: "Marcus Vance",
    role: "Founder & CEO, Nordic Home",
  },
  {
    category: "DTC E-Commerce",
    sector: "DTC apparel",
    lift: "+417% profitable spend",
    title: "Tripling blended net profit with 9:16 Reels UGC testing",
    client: "Aura Apparel Co.",
    image: "/images/cases/social-video-ads.webp",
    challenge: "High CPC and low conversion on generic catalog static ads.",
    solution: "Moved all creative spend to 9:16 creator UGC hook sprints with CAPI event deduplication.",
    metrics: [
      { label: "Monthly spend", before: "$8,500", after: "$44,000", change: "+417%" },
      { label: "Blended ROAS", before: "1.8x", after: "4.1x", change: "+127%" },
      { label: "First-order AOV", before: "$62", after: "$94", change: "+51%" },
    ],
    quote: "Our ROAS went from an unstable 1.8x to a rock-solid 4.1x, with complete financial clarity.",
    author: "Elena Gomez",
    role: "CMO, Aura Apparel",
  },
  {
    category: "B2B Lead Gen",
    sector: "B2B SaaS",
    lift: "−64% acquisition cost",
    title: "Cutting qualified CPA by 64% with high-intent search sculpting",
    client: "TalentFlow Enterprise",
    image: "/images/cases/growth-dashboard.webp",
    challenge: "Paying $140+ per booked demo with a 60% no-show rate from broad-match queries.",
    solution: "Removed broad-match bleed, built negative keyword sculpts, aligned Smart Bidding to booked demos, synced HubSpot.",
    metrics: [
      { label: "Cost per demo", before: "$142", after: "$49", change: "−65%" },
      { label: "Lead-to-show", before: "41%", after: "78%", change: "+90%" },
      { label: "Pipeline value", before: "$80k/mo", after: "$260k/mo", change: "+225%" },
    ],
    quote: "Cutting our qualified CPA from $142 to $49 changed our unit economics. The sales calendar has been full for 5 months.",
    author: "Sarah Jenkins",
    role: "VP of Marketing, TalentFlow",
  },
  {
    category: "B2B Lead Gen",
    sector: "B2B fintech",
    lift: "+518% pipeline ARR",
    title: "Booked sales calls from 18 to 94 a month on Google Search",
    client: "LedgerPulse Global",
    challenge: "Budget wasted on informational queries with no demo pipeline.",
    solution: "Strict exact-match tiers, negative intent exclusions and CRM offline revenue events.",
    metrics: [
      { label: "Booked demos", before: "18/mo", after: "94/mo", change: "+422%" },
      { label: "Qualified CPA", before: "$165", after: "$52", change: "−68%" },
      { label: "Pipeline ARR", before: "$110k", after: "$680k", change: "+518%" },
    ],
    quote: "Adocial's Google Ads architecture cut our junk leads to zero and filled the pipeline with high-intent buyers.",
    author: "Liam O'Connor",
    role: "Head of Growth, LedgerPulse",
  },
  {
    category: "Consumer Brands",
    sector: "Health & performance",
    lift: "4.8x ROAS sustained",
    title: "High-LTV scaling with video hooks & dynamic creative",
    client: "VitaPeak Nutrition",
    challenge: "Creative fatigue within 5 days and CAC up 80%.",
    solution: "Weekly modular creative tests (3 hooks × 2 bodies × 2 CTAs) with automated fatigue killswitches.",
    metrics: [
      { label: "Creative lifespan", before: "5 days", after: "28 days", change: "5.6x" },
      { label: "Purchase ROAS", before: "2.3x", after: "4.8x", change: "+108%" },
      { label: "First-order profit", before: "Breakeven", after: "+32% net", change: "Day 1" },
    ],
    quote: "The weekly Loom audits are incredible. It feels like a dedicated VP of Performance Marketing on our account.",
    author: "David Chen",
    role: "Co-Founder, VitaPeak",
  },
  {
    category: "Consumer Brands",
    sector: "Consumer CPG & wellness",
    lift: "−48% customer CAC",
    title: "Lowering new-customer CAC by 48% with angle sprints",
    client: "PureBotanics Lab",
    challenge: "iOS privacy changes made customer acquisition unprofitable.",
    solution: "Server-side CAPI, angle-based video tests and multi-touch attribution.",
    metrics: [
      { label: "Blended CAC", before: "$58", after: "$30", change: "−48%" },
      { label: "Retention", before: "18%", after: "34%", change: "+88%" },
      { label: "Gross revenue", before: "$32k/mo", after: "$148k/mo", change: "+362%" },
    ],
    quote: "They delivered exactly what was promised: full access to our ad account, zero fluff and real revenue growth.",
    author: "Sophia Sterling",
    role: "Managing Director, PureBotanics",
  },
];

/* ─── Pricing ──────────────────────────────────────────────────────── */
export const PRICING = {
  eyebrow: "Transparent pricing",
  heading: "Predictable investment.",
  headingMuted: "Zero spend markup.",
  copy: "Invite our media buyer into your Meta or Google Ads account. We build, test and optimise from inside it, and your ad spend stays on your card.",
  plans: [
    {
      id: "flat",
      kicker: "Flat monthly",
      name: "Dedicated Ads Manager",
      price: "$300",
      unit: "/ month",
      blurb: "Your remote ads manager, working directly inside your Meta or Google Ads account.",
      features: [
        "Added as manager to your Meta (FB & IG) or Google Ads",
        "Any campaign type: leads, sales, WhatsApp chats, calls, traffic",
        "100% of ad spend billed to your card, zero markup",
        "Targeting, copy, creative setup & CAPI tracking",
        "Daily monitoring, budget changes & pausing weak ads",
        "Weekly reports and video audits via WhatsApp or Loom",
        "Rolling 30 days. Cancel or pause anytime",
      ],
      cta: "Hire a dedicated manager",
      featured: false,
    },
    {
      id: "share",
      kicker: "Performance share",
      name: "Performance Partner",
      price: "10–15%",
      unit: "/ of ad spend",
      blurb: "Flexible part-time management tied to your spend volume.",
      features: [
        "Pay 10–15% based on actual monthly ad spend",
        "Full management inside your Meta or Google accounts",
        "Ad spend billed directly to your payment method",
        "Full-funnel: prospecting, retargeting & lookalikes",
        "Continuous creative, hook & angle testing",
        "Daily budget pacing toward winning ad sets",
        "Priority direct access on WhatsApp",
      ],
      cta: "Start a performance partnership",
      featured: true,
      badge: "Recommended",
    },
  ],
  guarantees: ["100% ad account ownership", "Budget stays on your card", "Rolling 30-day agreements", "Weekly transparent reports"],
};

/* ─── Home: services preview ───────────────────────────────────────── */
export const HOME_SERVICES = {
  eyebrow: "What we do",
  heading: "Three services.",
  headingMuted: "One growth system.",
  cta: { label: "Explore all services", href: "/services" },
  /** One-line pitch per service, keyed by ServiceItem.id. */
  short: {
    meta: "Facebook & Instagram campaigns built around your goals.",
    google: "Capture high-intent search with smarter bidding.",
    tracking: "Server-side CAPI and reporting you can trust.",
  } as Record<ServiceItem["id"], string>,
  /** Card image per service. Empty string renders the placeholder slot. */
  images: {
    meta: "/images/services/meta-ads-card.webp",
    google: "/images/services/google-ads-card.webp",
    tracking: "/images/services/tracking-card.webp",
  } as Record<ServiceItem["id"], string>,
};

export const HOME_RESULTS = {
  cta: { label: "See all case studies", href: "/results" },
};

/* ─── /services page ───────────────────────────────────────────────── */
export const SERVICES_PAGE = {
  eyebrow: "Services",
  heading: "Three services.",
  headingMuted: "One growth system.",
  copy: "Meta, Google and server-side tracking, run as one plan by the same team.",
  cta: "Book a call",
  clientsCta: {
    title: "Not sure where you fit?",
    text: "Tell us about your business. We'll tell you honestly if paid ads make sense.",
  },
};

/*
 * /services showcase: the animated visual beside each service row, plus a
 * fourth row for the reporting layer every engagement includes. Every figure
 * is lifted from CASE_STUDIES so the visuals never show invented numbers.
 */
export const SERVICE_SHOWCASE = {
  meta: {
    inputs: ["Facebook", "Instagram", "Audience Network"] as const,
    result: "One Advantage+ plan",
  },
  google: {
    /** Relative bar heights (0–1); `highlight` is the lifted bar. */
    bars: [0.62, 0.48, 0.74, 0.4, 0.55, 0.5, 0.92, 0.44, 0.8],
    highlight: 6,
    badge: "+422% demos",
    source: "LedgerPulse Global · Google Search",
  },
  tracking: {
    badge: "4.4x blended ROAS",
    source: "Nordic Home & Decor · server-side CAPI",
  },
  reporting: {
    id: "reporting",
    title: "Reporting & Scaling",
    platform: "Weekly reviews",
    description:
      "Every service ends in the same place: a weekly report you can read in five minutes, and a clear call on where the next dollar goes.",
    tags: ["Weekly transparent reports", "Budget reallocation calls", "Scale only what's proven"],
    rows: [
      { label: "Monthly spend", value: "+452%" },
      { label: "Blended ROAS", value: "+131%", highlight: true },
      { label: "Monthly sales", value: "+1,182%" },
    ],
    source: "Nordic Home & Decor · 90 days",
  },
};

export const SERVICES_CTA = {
  eyebrow: "Get started",
  headingLead: "Ready to",
  headingAccent: "scale",
  headingTail: "your ad spend?",
  copy: "If you want growth you can measure, with an account you own and a team that reports every week, you're in the right place.",
  cta: { label: "Book a 30-min call", href: "/contact" },
  kicker: ["Rolling 30-day terms", "Zero spend markup", "You own the ad account"],
};
