export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://conopstech.com";

export const siteName = "ConOps Tech";

export const siteDescription =
  "ConOps Tech builds websites, web apps, and custom IT products—plus cloud, automation, and IT strategy—for teams in Sri Lanka and worldwide.";

export const siteTitle = `${siteName} | Websites, Web Apps & IT Products`;

export const geo = {
  country: "Sri Lanka",
  countryCode: "LK",
  areaServed: ["Sri Lanka", "Worldwide"] as const,
  description:
    "Based in Sri Lanka and delivering remote IT services worldwide.",
} as const;

export const organization = {
  email: "hello.conopstech@gmail.com",
  telephone: "+94755373553",
  telephoneDisplay: "+94 75 537 3553",
  whatsapp: "https://wa.me/94755373553",
  sameAs: [
    "https://www.linkedin.com/company/conops-tech/",
    "https://www.facebook.com/profile.php?id=61586451802847",
    "https://wa.me/94755373553",
  ],
} as const;

export const siteFaqs = [
  {
    question: "Does ConOps Tech build websites?",
    answer:
      "Yes. ConOps Tech designs and develops business and marketing websites with responsive UI, technical SEO foundations, analytics, and maintainable content workflows for companies in Sri Lanka and worldwide.",
  },
  {
    question: "Do you develop web applications?",
    answer:
      "Yes. We build custom web applications and portals—dashboards, booking systems, customer portals, and API-backed platforms—using modern stacks such as React and Next.js.",
  },
  {
    question: "Can you deliver custom software and IT products?",
    answer:
      "Yes. ConOps Tech provides product engineering for custom software, SaaS platforms, and packaged IT products from MVP through production releases and ongoing feature delivery.",
  },
  {
    question: "Where does ConOps Tech serve clients?",
    answer:
      "We are based in Sri Lanka and serve clients across Sri Lanka as well as remote engagements worldwide.",
  },
  {
    question: "How can I contact ConOps Tech?",
    answer:
      "Email hello.conopstech@gmail.com, call +94 75 537 3553, message us on WhatsApp, or use the contact form at conopstech.com/contact.",
  },
] as const;

export const ogImagePath = "/opengraph-image";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
] as const;

export const features = [
  {
    title: "Proven Expertise",
    description: "Mission-critical IT solutions across diverse industries.",
    icon: "ShieldCheck" as const,
  },
  {
    title: "Agile Approach",
    description: "Fast iterations and transparent communication.",
    icon: "Zap" as const,
  },
  {
    title: "24/7 Support",
    description: "Round-the-clock technical assistance.",
    icon: "Headphones" as const,
  },
  {
    title: "Scalable Growth",
    description: "Solutions designed to grow with your business.",
    icon: "TrendingUp" as const,
  },
];

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${normalized === "/" ? "" : normalized}`;
}
