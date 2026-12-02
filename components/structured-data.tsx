import { absoluteUrl, siteConfig } from "@/lib/site";

type StructuredDataProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

export function StructuredData({ data }: StructuredDataProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c")
      }}
    />
  );
}

export function siteStructuredData() {
  const personId = absoluteUrl("/#person");
  const studioId = absoluteUrl("/#studio");
  const websiteId = absoluteUrl("/#website");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.name,
        url: absoluteUrl("/"),
        image: absoluteUrl("/images/jai-dhingra.jpg"),
        jobTitle: "Digital Product Developer & Technology Partner",
        description:
          "Developer and technology partner building websites, custom software, web applications and AI-powered products.",
        email: `mailto:${siteConfig.email}`,
        telephone: siteConfig.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Jaipur",
          addressRegion: "Rajasthan",
          addressCountry: "IN"
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Jaipur Engineering College and Research Centre (JECRC)"
        },
        knowsAbout: [
          "Website development",
          "Custom software development",
          "Web applications",
          "Artificial intelligence",
          "Machine learning",
          "Retrieval-augmented generation",
          "Computer vision",
          "API integrations",
          "Technical SEO"
        ],
        sameAs: [siteConfig.github, siteConfig.linkedin]
      },
      {
        "@type": "ProfessionalService",
        "@id": studioId,
        name: `${siteConfig.name} — Digital Product Development`,
        url: absoluteUrl("/"),
        image: absoluteUrl("/api/og?title=Jai%20Dhingra&eyebrow=Digital%20Product%20Developer"),
        description: siteConfig.description,
        founder: { "@id": personId },
        email: siteConfig.email,
        telephone: siteConfig.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Jaipur",
          addressRegion: "Rajasthan",
          addressCountry: "IN"
        },
        areaServed: "Worldwide",
        knowsAbout: [
          "Website design and development",
          "Custom software",
          "AI and machine learning",
          "Web applications and dashboards",
          "API integration and automation",
          "Deployment and technical support"
        ],
        sameAs: [siteConfig.github, siteConfig.linkedin]
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: absoluteUrl("/"),
        name: `${siteConfig.name} — Digital Product Developer`,
        description: siteConfig.description,
        inLanguage: "en",
        publisher: { "@id": personId }
      }
    ]
  };
}

export function breadcrumbStructuredData(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}

export function serviceStructuredData({
  name,
  description,
  path,
  faqs
}: {
  name: string;
  description: string;
  path: string;
  faqs: Array<{ question: string; answer: string }>;
}) {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    provider: {
      "@type": "Person",
      name: siteConfig.name,
      url: absoluteUrl("/"),
      email: siteConfig.email
    },
    areaServed: "Worldwide",
    url: absoluteUrl(path)
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };

  return [service, faq];
}

export function projectStructuredData({
  title,
  description,
  path,
  technologies,
  image
}: {
  title: string;
  description: string;
  path: string;
  technologies: string[];
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: title,
    description,
    url: absoluteUrl(path),
    creator: {
      "@type": "Person",
      name: siteConfig.name,
      url: absoluteUrl("/")
    },
    about: technologies,
    genre: "Digital product development",
    ...(image ? { image: absoluteUrl(image) } : {})
  };
}

export function articleStructuredData({
  title,
  description,
  path,
  datePublished,
  topics
}: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  topics: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished,
    dateModified: datePublished,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: absoluteUrl("/about")
    },
    publisher: {
      "@type": "Person",
      name: siteConfig.name,
      url: absoluteUrl("/")
    },
    mainEntityOfPage: absoluteUrl(path),
    about: topics,
    image: absoluteUrl(
      `/api/og?${new URLSearchParams({ title, eyebrow: "Insights by Jai Dhingra" }).toString()}`
    )
  };
}
