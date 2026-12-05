import {
  absoluteUrl,
  geo,
  organization,
  siteDescription,
  siteFaqs,
  siteName,
  siteUrl,
} from "@/lib/site";
import { services, type Service } from "@/lib/services";

type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function areaServedNodes() {
  return geo.areaServed.map((name) =>
    name === "Worldwide"
      ? { "@type": "Place", name: "Worldwide" }
      : {
          "@type": "Country",
          name,
        }
  );
}

export function organizationGraph() {
  const knowsAbout = Array.from(
    new Set(services.flatMap((service) => [service.title, ...service.keywords]))
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": `${siteUrl}/#organization`,
        name: siteName,
        url: siteUrl,
        logo: `${siteUrl}/logo-2.png`,
        email: organization.email,
        telephone: organization.telephone,
        description: siteDescription,
        sameAs: [...organization.sameAs],
        areaServed: areaServedNodes(),
        address: {
          "@type": "PostalAddress",
          addressCountry: geo.countryCode,
          addressRegion: geo.country,
        },
        contactPoint: {
          "@type": "ContactPoint",
          email: organization.email,
          telephone: organization.telephone,
          contactType: "customer service",
          areaServed: [...geo.areaServed],
          availableLanguage: ["English"],
        },
        knowsAbout,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${siteName} IT Services`,
          itemListElement: services.map((service, index) => ({
            "@type": "Offer",
            position: index + 1,
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.shortDescription,
              url: absoluteUrl(`/services/${service.slug}`),
            },
          })),
        },
        makesOffer: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.shortDescription,
            url: absoluteUrl(`/services/${service.slug}`),
          },
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: siteName,
        url: siteUrl,
        description: siteDescription,
        publisher: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en",
      },
    ],
  };
}

export function webPageJsonLd({
  path,
  name,
  description,
}: {
  path: string;
  name: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url: absoluteUrl(path),
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
    inLanguage: "en",
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceJsonLd(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: {
      "@id": `${siteUrl}/#organization`,
    },
    areaServed: areaServedNodes(),
    serviceType: service.title,
    category: service.keywords.join(", "),
    keywords: service.keywords.join(", "),
  };
}

export function faqPageJsonLd(
  faqs: readonly { question: string; answer: string }[] = siteFaqs
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
