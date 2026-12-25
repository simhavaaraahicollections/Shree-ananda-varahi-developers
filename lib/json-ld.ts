import { company } from "@/lib/data";
import { Project, Service, Post, FaqItem } from "@/types";


export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    legalName: "MAA Estates Private Limited",
    url: company.url,
    logo: `${company.url}/images/hero.jpg`,
    description: company.tagline,
    telephone: company.phone,
    email: company.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address,
      addressLocality: company.city,
      addressRegion: company.region,
      postalCode: company.postalCode,
      addressCountry: company.country,
    },
    sameAs: [
      company.whatsapp,
      "https://facebook.com/maaestates",
      "https://instagram.com/maaestates",
      "https://linkedin.com/company/maaestates",
    ],
  };
}

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: company.name,
    image: `${company.url}/images/hero.jpg`,
    telephone: company.phone,
    email: company.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address,
      addressLocality: company.city,
      addressRegion: company.region,
      postalCode: company.postalCode,
      addressCountry: company.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "17.4401",
      longitude: "78.3489",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:30",
        closes: "18:30",
      },
    ],
    priceRange: "₹₹₹₹",
  };
}

export function generateWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: company.name,
    url: company.url,
    potentialAction: {
      "@type": "SearchAction",
      target: `${company.url}/portfolio?query={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${company.url}${item.url}`,
    })),
  };
}

export function generateFaqSchema(faqList: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqList.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function generateServiceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.title,
    provider: {
      "@type": "Organization",
      name: company.name,
      url: company.url,
    },
    description: service.shortDescription,
    areaServed: "Hyderabad, India",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.title,
      itemListElement: service.features.map((feature, idx) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: feature,
        },
      })),
    },
  };
}

export function generateArticleSchema(post: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    image: `${company.url}${post.image}`,
    datePublished: new Date(post.date).toISOString(),
    author: {
      "@type": "Person",
      name: post.author.name,
      jobTitle: post.author.role,
    },
    publisher: {
      "@type": "Organization",
      name: company.name,
      logo: {
        "@type": "ImageObject",
        url: `${company.url}/images/hero.jpg`,
      },
    },
    description: post.excerpt,
    mainEntityOfPage: `${company.url}/blog/${post.slug}`,
  };
}

export function generateProjectSchema(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "SingleFamilyResidence",
    name: project.name,
    description: project.description,
    image: `${company.url}${project.image}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: project.location,
      addressCountry: "India",
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      category: project.category,
    },
  };
}
