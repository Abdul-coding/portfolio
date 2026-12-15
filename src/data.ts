// Edit this file to update the content of the entire site.
// Everything on the page is sourced from here.

/** Career start — used to keep "X+" / "X.5+" experience labels current. */
const CAREER_START = new Date(2023, 5, 1); // June 2023 (month is 0-indexed)

/**
 * Floors elapsed years to the nearest half-year and appends "+".
 * e.g. 3.0–3.49 → "3+", 3.5–3.99 → "3.5+", 4.0–4.49 → "4+".
 */
export function experienceYearsLabel(asOf: Date = new Date()): string {
  const ms = asOf.getTime() - CAREER_START.getTime();
  const years = Math.max(0, ms / (365.25 * 24 * 60 * 60 * 1000));
  const halfYears = Math.floor(years * 2) / 2;
  return `${halfYears}+`;
}

export const profile = {
  name: "Abdul Rahman",
  role: "Senior Software Engineer",
  phone: "+91 8175844802",
  email: "abdul786rahman49@gmail.com",
  location: "Noida, India",
  linkedin: "https://www.linkedin.com/in/abdulrahman2468/",
  github: "https://github.com/Abdul-coding",
  resumeFile: "/Abdul_Resume_Node.pdf",
  tagline: "Builds systems that don't fall over under load.",
  summary: `Senior software engineer in Noida, India, with ${experienceYearsLabel()} years building production-grade, cloud-native systems in Node.js and TypeScript. I work where latency, concurrency and correctness intersect: caching strategy, event-driven architecture and multi-tenant platform design, for systems that carry millions of end users.`,
};

export const sections = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const metrics = [
  { value: "3×", label: "fewer Redis round-trips", detail: "via batched MGET lookups" },
  { value: "~20%", label: "lower inter-service latency", detail: "gRPC vs. plain REST" },
  { value: "~40%", label: "fewer release issues", detail: "CI/CD pipeline hardening" },
  { value: "100%", label: "Jest test coverage", detail: "unit + integration" },
];

export interface Project {
  name: string;
  subtitle: string;
  url: string;
  stat: { value: string; label: string };
  /** Card colour. Text on it is always light, so keep these deep. */
  color: string;
  tags: string[];
  /** Three short steps, drawn as a diagram. */
  flow: string[];
  bullets: { lead?: string; text: string }[];
}

export const projects: Project[] = [
  {
    name: "Quivio",
    subtitle: "Sonnys, car wash SaaS platform",
    url: "https://www.quivio.com/",
    stat: { value: "50+", label: "enterprise tenants" },
    color: "#8f2a1c",
    tags: ["Node.js", "TypeScript", "Kafka", "PostgreSQL", "Cognito", "Keycloak"],
    flow: ["Cognito + Keycloak sign-in", "Kafka event hubs", "PostgreSQL, isolated per tenant"],
    bullets: [
      { text: "Built an enterprise SaaS platform on microservices, with subscriptions, billing and white-label configurations." },
      { text: "Implemented OAuth2/OIDC flows, role-based access control and tenant-scoped identity management." },
      { text: "Implemented Kafka-based event hubs for high-throughput streaming and reliable asynchronous processing." },
      { text: "Designed a multi-tenant PostgreSQL architecture with strict data isolation." },
      { text: "Developed a dynamic user segmentation engine powering campaigns with scheduling and automated triggers." },
      { text: "Implemented SendGrid email with templates, inbound parsing and sender identity verification." },
    ],
  },
  {
    name: "YKA Connect",
    subtitle: "Automobile services platform",
    url: "https://www.almoayyed.com/",
    stat: { value: "5K+", label: "active users" },
    color: "#6b1029",
    tags: ["Node.js", "MongoDB", "RabbitMQ", "Redis", "S3", "Geo-location", "Notifications"],
    flow: ["API request", "RabbitMQ + Redis workers", "Push sends and S3 exports"],
    bullets: [
      { text: "Built and evolved the backend of a bilingual (English/Arabic) automotive platform as its top code contributor, spanning 270+ REST endpoints and 40 data models across vehicle sales, service booking, test drives, leasing, payments and loyalty, with versioned APIs (v1-v3)." },
      { text: "Re-architected asynchronous processing using RabbitMQ and Redis to move bulk push notifications and large Excel exports out of the API request cycle, with dedicated background workers, Redis-based job tracking, and S3 delivery for exports, improving API reliability and eliminating 502 errors caused by resource-intensive operations." },
      { text: "Led security hardening across access control, payment webhooks, key management and rate limiting." },
      { text: "Built a loyalty and family accounts system with tiers, points-based payments, expiry and parent-child account syncing, reconciling balances with an external provider through Redis-throttled updates." },
    ],
  },
  {
    name: "American Express",
    subtitle: "Chargeback and dispute management platform",
    url: "https://www.americanexpress.com.sa/",
    stat: { value: "Multi-layer", label: "architecture" },
    color: "#4a1742",
    tags: ["NestJS", "TypeScript", "gRPC", "RabbitMQ", "PostgreSQL", "TypeORM", "Azure DevOps"],
    flow: ["Amex core system", "RabbitMQ pipeline", "Bank portal"],
    bullets: [
      { lead: "Architecture:", text: "Built a two-portal dispute platform connecting the card issuer with third-party banks. The bank portal runs on a 4-tier NestJS architecture: a REST entry layer, then gateway, middle and data services linked by gRPC, with 40+ RPCs across 5 Protobuf contracts." },
      { lead: "Dispute workflow:", text: "Developed the end-to-end chargeback lifecycle across multiple case states, from retrieval request through first chargeback and second presentment to final chargeback. Each action is recorded in a per-case history, and cases with no response expire automatically." },
      { lead: "Core system integration:", text: "Integrated the Amex core system with an asynchronous RabbitMQ pipeline using durable exchanges and manual acknowledgements. It imports paginated cases, checks ARNs for duplicates, and automatically fetches a bank's cases once the bank is approved." },
      { lead: "Notifications and reporting:", text: "Built a notification engine covering 9 audience types over email and in-app channels, with database streaming and 500-record batches. Added streamed Excel exports and bank-wise MIS reports sent by email." },
    ],
  },
  {
    name: "Barakah",
    subtitle: "Food and restaurant platform",
    url: "https://www.barakah.app/",
    stat: { value: "2M+", label: "users served" },
    color: "#6b3a0c",
    tags: ["Node.js", "MongoDB", "Redis", "WebSockets"],
    flow: ["MongoDB Change Streams", "WebSockets", "Live order tracking"],
    bullets: [
      { text: "Built a Node.js backend for online ordering and restaurant management: order lifecycle, payments, notifications and real-time tracking." },
      { text: "Designed REST APIs for high concurrency and peak traffic, and optimized MongoDB queries for trending meals, popular restaurants and recommendations." },
      { text: "Used Redis to cache frequently accessed data, reducing database load and response times." },
      { text: "Pushed near real-time updates to clients, eliminating manual page refreshes." },
    ],
  },
];

export const experience = {
  role: "Senior Software Engineer",
  company: "Appinventiv",
  companyFull: "Appinventiv Technologies Pvt. Ltd.",
  period: "June 2023 to present",
  highlights: [
    { title: "Faster pages", text: "Fixed slow loads across portfolio, dashboard and market-intelligence screens with Redis-backed caching and pre-warming, and turned sequential round-trips into concurrent execution." },
    { title: "No more cache stampedes", text: "Single-flight cache-miss protection with wait/re-read coordination across portfolio, dashboard and asset-detail handlers." },
    { title: "Up to 3× fewer Redis round-trips", text: "Parallelized cache-version resolution with MGET and batch lookups, and designed short-TTL, publishing-safe caching to replace slow full-period scans." },
    { title: "Services for millions of users", text: "Designed, built and maintained RESTful APIs in Node.js, TypeScript, NestJS and Express across monoliths and microservices." },
    { title: "Cloud-native and multi-tenant", text: "AWS (EC2, S3, CloudWatch, Lambda) and Azure, containerized with Docker, with AWS Cognito and Keycloak for OAuth2/OIDC and RBAC." },
    { title: "Real-time without polling", text: "MongoDB Change Streams detect database updates and stream incremental changes to connected clients over WebSockets." },
    { title: "~20% lower inter-service latency", text: "Event-driven workflows with Kafka and RabbitMQ, gRPC calls between services in place of plain REST, and SSE-based streaming for live updates." },
    { title: "~40% fewer release issues", text: "Built and maintained CI/CD pipelines in GitHub Actions and GitLab CI, with 100% Jest test coverage." },
  ],
};

export const skillGroups = [
  { title: "Languages and backend", items: ["JavaScript (ES6+)", "TypeScript", "Node.js", "NestJS", "Express", "Hapi", "Koa"] },
  { title: "APIs and messaging", items: ["REST", "gRPC", "WebSockets", "SSE", "GraphQL (familiar)", "Kafka", "RabbitMQ"] },
  { title: "Data and caching", items: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "TTL strategies", "Single-flight / mutex", "MGET batch lookups", "Cache invalidation"] },
  { title: "Architecture and identity", items: ["Microservices", "Event-driven systems", "Multi-tenant design", "Cloud-native", "AWS Cognito", "Keycloak", "OAuth2/OIDC", "JWT", "RBAC"] },
  { title: "Cloud, DevOps and monitoring", items: ["AWS (EC2, S3, Lambda)", "Azure", "Azure Key Vault", "APIM", "Docker", "GitHub Actions", "GitLab CI", "CloudWatch", "Datadog", "Grafana", "Sentry", "Prometheus"] },
  { title: "Testing, integrations and AI tools", items: ["Jest, 100% coverage", "Stripe", "PayFort", "TAP", "Twilio", "SendGrid", "Cursor", "Claude Code", "ChatGPT"] },
];

export const education = {
  degree: "B.Tech, Computer Science & Engineering",
  school: "Sanskar College of Engineering & Technology, Ghaziabad",
  period: "2019 to 2023",
};

export const certifications = [
  {
    name: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services",
    url: "https://drive.google.com/file/d/174wCtpqrCa2d7hAsYHR9RYOpWIyUHOIP/view",
  },
];
