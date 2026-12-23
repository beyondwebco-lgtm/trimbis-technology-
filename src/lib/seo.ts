import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogImage = "/images/hero/bpo-operations-centre.webp",
}: PageMetadataOptions): Metadata {
  const normalizedPath = path.endsWith("/") ? path : `${path}/`;
  const canonicalUrl = `${siteConfig.url}${normalizedPath === "//" ? "/" : normalizedPath}`;
  const fullImageUrl = `${siteConfig.url}${ogImage}`;

  return {
    title,
    description,
    keywords: keywords ?? [...siteConfig.seo.keywords],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: siteConfig.brandName,
      title,
      description,
      url: canonicalUrl,
      images: [
        {
          url: fullImageUrl,
          width: 1200,
          height: 675,
          alt: `${siteConfig.brandName} — ${siteConfig.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [fullImageUrl],
    },
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.legalName,
    alternateName: siteConfig.brandName,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/brand/trimbis-logo-full.png`,
    slogan: siteConfig.tagline,
    description: siteConfig.seo.defaultDescription,
    foundingDate: "2026-12-03",
    identifier: {
      "@type": "PropertyValue",
      name: "Corporate Identity Number (CIN)",
      value: siteConfig.cin,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "102b, Tulsi Nagar, Nipania",
      addressLocality: siteConfig.registeredOffice.city,
      addressRegion: siteConfig.registeredOffice.state,
      postalCode: siteConfig.registeredOffice.postalCode,
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "International" },
    ],
    email: siteConfig.contact.generalEmail,
    telephone: [
      siteConfig.contact.primaryPhoneE164,
      siteConfig.contact.secondaryPhoneE164,
    ],
    founder: siteConfig.founders.map((founder) => ({
      "@type": "Person",
      name: founder.name,
      jobTitle: founder.designation,
    })),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "general enquiries",
        email: siteConfig.contact.generalEmail,
        telephone: siteConfig.contact.primaryPhoneE164,
        areaServed: ["IN", "Worldwide"],
      },
      {
        "@type": "ContactPoint",
        contactType: "secondary enquiries",
        telephone: siteConfig.contact.secondaryPhoneE164,
        areaServed: ["IN", "Worldwide"],
      },
      ...siteConfig.departments.map((dept) => ({
        "@type": "ContactPoint",
        name: dept.name,
        contactType: dept.schemaContactType,
        email: dept.email,
      })),
    ],
    sameAs: [
      siteConfig.social.linkedin,
      siteConfig.social.instagram,
      siteConfig.social.facebook,
      siteConfig.social.youtube,
      siteConfig.social.x,
    ].filter(Boolean),
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}

export function getServiceSchema(service: {
  title: string;
  description: string;
  path: string;
  capabilities: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: `${siteConfig.url}${service.path}`,
    provider: {
      "@type": "Organization",
      name: siteConfig.legalName,
      url: siteConfig.url,
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "International" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.title,
      itemListElement: service.capabilities.map((cap) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: cap,
        },
      })),
    },
  };
}
