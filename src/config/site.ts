export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export const siteConfig = {
  brandName: "TRIMBIS TECHNOLOGY",
  legalName: "TRIMBIS TECHNOLOGY PRIVATE LIMITED",
  tagline: "CONNECT. SUPPORT. INNOVATE.",
  brandStatement: "Your Growth Partner in Business Excellence.",
  supportingStatement:
    "Delivering Smarter Business Solutions Through People, Processes & Technology.",
  incorporationDate: "3 December 2026",
  cin: "U58201MP2026PTC088696",
  companyType: "Private Limited Company",
  incorporatedUnder: "Companies Act, 2013",
  industryExperience: "15+ Years of Industry Experience",
  /**
   * Base production URL used for canonical links, Open Graph URLs, sitemap.xml, and robots.txt.
   * Update via NEXT_PUBLIC_SITE_URL when deploying to your final domain.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://trimbistechnology.com",
  registeredOffice: {
    line1: "Common Bliss, Plot No. 102 B, Tulsi Nagar,",
    line2: "Indore DDU Nagar, Indore,",
    line3: "Madhya Pradesh – 452010, India.",
    singleLine:
      "Common Bliss, Plot No. 102 B, Tulsi Nagar, Indore DDU Nagar, Indore, Madhya Pradesh – 452010, India.",
    city: "Indore",
    state: "Madhya Pradesh",
    postalCode: "452010",
    country: "India",
    mapsQueryUrl:
      "https://www.google.com/maps/search/?api=1&query=Common+Bliss+Plot+No.+102+B+Tulsi+Nagar+Indore+DDU+Nagar+Indore+Madhya+Pradesh+452010+India",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Common%20Bliss,%20Plot%20No.%20102%20B,%20Tulsi%20Nagar,%20Indore%20DDU%20Nagar,%20Indore,%20Madhya%20Pradesh%20452010,%20India&t=&z=14&ie=UTF8&iwloc=&output=embed",
  },
  /**
   * Configurable contact channels. Leave blank until official details are ready;
   * the UI gracefully hides empty values rather than displaying fabricated details.
   */
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
    businessHours: process.env.NEXT_PUBLIC_BUSINESS_HOURS || "",
    /**
     * Third-party static form endpoint (e.g., Formspree, Web3Forms, Basin).
     * Set NEXT_PUBLIC_FORM_ENDPOINT at build time to enable live submission.
     */
    formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
  },
  social: {
    linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "",
    x: process.env.NEXT_PUBLIC_SOCIAL_X || "",
    facebook: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || "",
    instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || "",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about/" },
    { label: "Services", href: "/services/", hasDropdown: true },
    { label: "Market Experience", href: "/market-experience/" },
    { label: "Why Trimbis", href: "/why-trimbis/" },
    { label: "Contact", href: "/contact/" },
  ] as NavItem[],
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about/" },
    { label: "Services", href: "/services/" },
    { label: "Market Experience", href: "/market-experience/" },
    { label: "Why Trimbis", href: "/why-trimbis/" },
    { label: "Contact Us", href: "/contact/" },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy/" },
    { label: "Terms & Conditions", href: "/terms-and-conditions/" },
  ],
  seo: {
    defaultTitle: "Trimbis Technology | BPO, Customer Support & IT Solutions",
    defaultDescription:
      "Trimbis Technology Private Limited delivers professional BPO, customer support, sales outsourcing, back-office and IT solutions for domestic and international businesses.",
    keywords: [
      "BPO Company in Indore",
      "BPO Services in Madhya Pradesh",
      "Business Process Outsourcing Company in India",
      "Customer Support Outsourcing Services",
      "Voice Process Outsourcing",
      "Non-Voice Process Outsourcing",
      "Chat Support Services",
      "Email Support Outsourcing",
      "Sales Process Outsourcing",
      "Back-Office Support Services",
      "IT Services Company in Indore",
      "Business Outsourcing Solutions",
      "Customer Experience Management",
    ],
  },
} as const;
