export type Service = {
  slug: string;
  icon: string;
  title: string;
  shortDescription: string;
  description: string;
  keywords: string[];
  benefits: string[];
  outcomes: string[];
};

export const services: Service[] = [
  {
    slug: "cloud-solutions",
    icon: "☁️",
    title: "Cloud Solutions",
    shortDescription:
      "Modern cloud architecture and deployment automation for faster delivery.",
    description:
      "ConOps Tech designs and operates cloud platforms that help teams ship faster without sacrificing reliability. We assess your current footprint, choose the right mix of public cloud services, and build landing zones with identity, networking, and cost controls from day one. Our engineers implement infrastructure as code, CI/CD pipelines, and observability so releases are repeatable and reversible. Whether you are migrating workloads, modernizing monoliths into containers, or optimizing spend on an existing estate, we focus on measurable outcomes: shorter lead time, fewer incidents, and clearer ownership. Engagements typically include architecture workshops, migration runbooks, environment hardening, and knowledge transfer so your team can operate confidently after go-live.",
    keywords: [
      "cloud architecture",
      "AWS",
      "Azure",
      "GCP",
      "DevOps",
      "infrastructure as code",
    ],
    benefits: [
      "Landing zones with security and cost guardrails",
      "Infrastructure as code and automated deployments",
      "Observability, backups, and disaster recovery patterns",
      "Migration plans that reduce downtime risk",
    ],
    outcomes: [
      "Faster, safer releases to production",
      "Lower cloud waste through right-sizing and governance",
      "Clear operating model for your engineering team",
    ],
  },
  {
    slug: "enterprise-automation",
    icon: "⚡",
    title: "Enterprise Automation",
    shortDescription:
      "Streamline workflows with intelligent automation and orchestration.",
    description:
      "Manual handoffs slow teams down and create avoidable errors. ConOps Tech maps your critical workflows end to end, then automates the repetitive steps across systems, approvals, and data syncs. We combine orchestration platforms, APIs, and event-driven patterns so work moves as soon as conditions are met—not when someone remembers to click. From ticket triage and provisioning to finance and operations processes, automation is designed with auditability and human oversight where it matters. You get fewer bottlenecks, consistent execution, and dashboards that show what is running, waiting, or failing.",
    keywords: [
      "workflow automation",
      "orchestration",
      "RPA",
      "integration",
      "process automation",
    ],
    benefits: [
      "End-to-end workflow mapping and redesign",
      "API and event-driven integrations",
      "Human-in-the-loop controls for critical steps",
      "Monitoring and retry strategies for reliability",
    ],
    outcomes: [
      "Reduced cycle time on routine operations",
      "Fewer manual errors and rework loops",
      "Scalable processes that grow with demand",
    ],
  },
  {
    slug: "it-strategy-advisory",
    icon: "🎯",
    title: "IT Strategy & Advisory",
    shortDescription:
      "Actionable roadmaps for compliance, modernization, and growth.",
    description:
      "Technology investments only pay off when they connect to business outcomes. ConOps Tech partners with leadership to clarify priorities, assess maturity, and produce practical roadmaps—not slide decks that gather dust. We evaluate platforms, vendors, risk, and team capability, then sequence initiatives so early wins fund longer-term modernization. Advisory work covers cloud strategy, security posture, compliance readiness, application portfolios, and operating models. Deliverables include decision criteria, phased plans, budget ranges, and success metrics your stakeholders can track.",
    keywords: [
      "IT strategy",
      "digital transformation",
      "technology roadmap",
      "compliance",
      "modernization",
    ],
    benefits: [
      "Executive-ready assessments and options analysis",
      "Prioritized roadmaps tied to business goals",
      "Vendor and architecture decision support",
      "Risk, compliance, and capability gap reviews",
    ],
    outcomes: [
      "Aligned leadership on where to invest next",
      "Clear sequencing that reduces wasted spend",
      "Measurable milestones for modernization programs",
    ],
  },
  {
    slug: "erp-solutions",
    icon: "🏢",
    title: "ERP Solutions",
    shortDescription:
      "Integrated business management systems for seamless operations.",
    description:
      "Fragmented tools create duplicate data and slow decisions. ConOps Tech helps you select, implement, and integrate ERP capabilities that fit how your organization actually works. We clarify process scope across finance, inventory, sales, and operations; configure modules with sensible defaults; and connect ERP to the rest of your stack through reliable integrations. Change management and training are part of delivery so adoption sticks. Whether you are replacing spreadsheets or upgrading a legacy suite, we keep the focus on clean master data, controllable go-lives, and reporting leadership can trust.",
    keywords: [
      "ERP implementation",
      "business systems",
      "finance ERP",
      "inventory management",
      "system integration",
    ],
    benefits: [
      "Requirements workshops and fit-gap analysis",
      "Configuration, data migration, and UAT support",
      "Integrations with CRM, e-commerce, and analytics",
      "Training and post-go-live stabilization",
    ],
    outcomes: [
      "Single source of truth for core business data",
      "Faster month-end and operational reporting",
      "Processes that scale without spreadsheet sprawl",
    ],
  },
  {
    slug: "it-support",
    icon: "🛠️",
    title: "IT Support",
    shortDescription:
      "24/7 technical support and maintenance for your IT infrastructure.",
    description:
      "When systems stall, revenue and trust follow. ConOps Tech provides responsive IT support and maintenance so your team stays productive. We establish clear SLAs, ticketing workflows, and escalation paths covering endpoints, identity, networking, and cloud services. Proactive monitoring catches issues before users feel them, while patching and hardening keep the baseline healthy. Support can stand alone or sit alongside our engineering engagements—giving you a single partner for both day-to-day reliability and longer-term improvements.",
    keywords: [
      "IT support",
      "managed services",
      "help desk",
      "infrastructure maintenance",
      "24/7 support",
    ],
    benefits: [
      "Defined SLAs and escalation paths",
      "Monitoring, patching, and preventive maintenance",
      "Endpoint, identity, and infrastructure coverage",
      "Transparent reporting on tickets and uptime",
    ],
    outcomes: [
      "Faster resolution of day-to-day incidents",
      "Fewer repeat issues through root-cause fixes",
      "Predictable support costs and coverage",
    ],
  },
  {
    slug: "ai-driven-solutions",
    icon: "🤖",
    title: "AI Driven Solutions",
    shortDescription:
      "Intelligent automation and AI-powered systems to transform your business operations.",
    description:
      "AI creates value when it is grounded in real workflows and trustworthy data. ConOps Tech helps you identify high-ROI use cases, prepare data pipelines, and deploy models or LLM-powered assistants with guardrails. We focus on practical applications—document processing, support copilots, forecasting, anomaly detection, and decision support—rather than experiments that never reach production. Delivery includes evaluation metrics, privacy considerations, human review loops, and integration into the tools your teams already use so adoption is natural and measurable.",
    keywords: [
      "AI solutions",
      "machine learning",
      "LLM",
      "intelligent automation",
      "AI consulting",
    ],
    benefits: [
      "Use-case discovery tied to operational ROI",
      "Data readiness and pipeline design",
      "Production deployments with monitoring and guardrails",
      "Human review and feedback loops for quality",
    ],
    outcomes: [
      "Automated work that frees expert time",
      "Faster insights from documents and systems",
      "Governed AI usage your stakeholders can trust",
    ],
  },
  {
    slug: "website-development",
    icon: "🌐",
    title: "Website Design & Development",
    shortDescription:
      "High-performance marketing and business websites designed to convert visitors into customers.",
    description:
      "ConOps Tech builds websites that represent your brand clearly and perform under real traffic. We handle discovery, information architecture, responsive UI, content structure, and technical SEO so pages load fast and rank for the queries that matter. Delivery covers corporate sites, landing pages, and multi-page marketing experiences with analytics, forms, and CMS-friendly content where you need it. Whether you are launching a new company site in Sri Lanka or refreshing an international brand presence, we ship accessible, maintainable front ends with clear handoff documentation so your team can keep content fresh after go-live.",
    keywords: [
      "website creation",
      "website development",
      "web design",
      "business website",
      "SEO website",
      "corporate website Sri Lanka",
    ],
    benefits: [
      "Discovery workshops that clarify goals, audience, and conversion paths",
      "Responsive design and accessible front-end implementation",
      "Technical SEO foundations: metadata, structure, sitemap, and performance",
      "Analytics, forms, and CMS-ready content workflows",
    ],
    outcomes: [
      "A website that loads fast and communicates your offer clearly",
      "Stronger discovery through search-friendly pages and structure",
      "A maintainable site your team can update without guesswork",
    ],
  },
  {
    slug: "web-application-development",
    icon: "💻",
    title: "Web Application Development",
    shortDescription:
      "Custom web apps and portals that digitize workflows, dashboards, and customer experiences.",
    description:
      "When spreadsheets and disconnected tools stop scaling, ConOps Tech designs and builds web applications tailored to how your organization works. We deliver secure, cloud-ready apps—customer portals, internal tools, booking systems, admin dashboards, and API-backed platforms—using modern stacks such as React and Next.js. Engagements typically include requirements discovery, UX flows, frontend and backend development, authentication, integrations, testing, and deployment. You get a product your users can rely on, with observability and a roadmap for iteration after launch, whether you serve teams in Sri Lanka or customers worldwide.",
    keywords: [
      "web app development",
      "web application development",
      "custom web app",
      "SaaS development",
      "portal development",
      "Next.js React",
    ],
    benefits: [
      "Product discovery and UX flows grounded in real user tasks",
      "Full-stack delivery: UI, APIs, auth, and data models",
      "Integrations with CRM, payments, ERP, and third-party systems",
      "Secure deployment, monitoring, and iteration roadmap",
    ],
    outcomes: [
      "A web app that replaces fragile manual processes",
      "Faster workflows for staff and better experiences for customers",
      "A foundation you can extend as features and traffic grow",
    ],
  },
  {
    slug: "custom-software-products",
    icon: "📦",
    title: "Custom Software & IT Products",
    shortDescription:
      "Product engineering for custom software, SaaS platforms, and packaged IT solutions.",
    description:
      "ConOps Tech helps you turn ideas into shippable IT products—not just prototypes. We partner on product definition, architecture, MVP delivery, and ongoing feature releases for SaaS platforms, internal products, and customer-facing software. Our team balances speed with quality: clear backlog priorities, automated testing where it reduces risk, and cloud infrastructure that scales with adoption. From early validation through production hardening, we focus on usable software, measurable outcomes, and ownership so you can sell, operate, or extend the product with confidence across Sri Lanka and international markets.",
    keywords: [
      "IT products",
      "custom software",
      "software product development",
      "SaaS product",
      "product engineering",
      "MVP development",
    ],
    benefits: [
      "Product discovery, MVP scoping, and release planning",
      "Architecture and engineering for scalable SaaS and custom software",
      "Quality practices: testing, CI/CD, and production readiness",
      "Post-launch roadmap support for features and reliability",
    ],
    outcomes: [
      "A market-ready software product with a clear ownership model",
      "Shorter time from idea to usable release",
      "A platform ready to grow users, features, and revenue",
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getServiceSlugs(): string[] {
  return services.map((service) => service.slug);
}

export function getServiceSeoDescription(service: Service, maxLength = 160): string {
  const keywordLead = service.keywords.slice(0, 3).join(", ");
  const candidate = `${service.shortDescription} Keywords: ${keywordLead}.`;
  if (candidate.length <= maxLength) return candidate;

  const trimmed = service.description.replace(/\s+/g, " ").trim();
  if (trimmed.length <= maxLength) return trimmed;
  return `${trimmed.slice(0, maxLength - 1).trimEnd()}…`;
}
