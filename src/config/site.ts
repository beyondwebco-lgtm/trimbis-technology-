export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export interface FounderProfile {
  name: string;
  designation: string;
  initials: string;
  /** Leave empty until official founder photographs are supplied. */
  image?: string;
}

export type DepartmentIconKey =
  | "users"
  | "headset"
  | "building-2"
  | "briefcase-business"
  | "graduation-cap";

export interface DepartmentContact {
  id: string;
  name: string;
  email: string;
  description: string;
  icon: DepartmentIconKey;
  schemaContactType: string;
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
  domain: "trimbistech.com",
  /**
   * Base production URL used for canonical links, Open Graph URLs, sitemap.xml, and robots.txt.
   * Override via NEXT_PUBLIC_SITE_URL if deploying to a different domain.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://trimbistech.com",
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
  founders: [
    {
      name: "Shilpa Gupta",
      designation: "Co-Founder & Director",
      initials: "SG",
      image: "/images/team/shilpa-gupta.webp",
    },
    {
      name: "Anant Gupta",
      designation: "CFO (Chief Financial Officer)",
      initials: "AG",
      image: "/images/team/anant-gupta.webp",
    },
    {
      name: "Devanshi Gupta",
      designation: "CHRO (Chief Human Resource Officer)",
      initials: "DG",
      image: "/images/team/devanshi-gupta.webp",
    },
  ] as FounderProfile[],
  teamMembers: [
    {
      name: "Shilpa Gupta",
      designation: "Co-Founder & Director",
      initials: "SG",
      image: "/images/team/shilpa-gupta.webp",
    },
    {
      name: "Mayank Mudgal",
      designation: "CEO (Chief Executive Officer)",
      initials: "MM",
      image: "/images/team/mayank-mudgal.webp",
    },
    {
      name: "Anant Gupta",
      designation: "CFO (Chief Financial Officer)",
      initials: "AG",
      image: "/images/team/anant-gupta.webp",
    },
    {
      name: "Jatin Sharma",
      designation: "COO (Chief Operating Officer)",
      initials: "JS",
      image: "/images/team/jatin-sharma.webp",
    },
    {
      name: "Sandeep Singh Bhakuni",
      designation: "CL&DO (Chief Learning & Development Officer)",
      initials: "SB",
      image: "/images/team/sandeep-singh-bhakuni.webp",
    },
    {
      name: "Devanshi Gupta",
      designation: "CHRO (Chief Human Resource Officer)",
      initials: "DG",
      image: "/images/team/devanshi-gupta.webp",
    },
    {
      name: "Anshika Mittal",
      designation: "Head of Digital Strategy & CRM",
      initials: "AM",
      image: "/images/team/anshika-mittal.webp",
    },
  ] as FounderProfile[],
  contact: {
    primaryPhone: "+91 84471 75567",
    primaryPhoneHref: "tel:+918447175567",
    primaryPhoneE164: "+91-84471-75567",
    secondaryPhone: "+91 88007 62525",
    secondaryPhoneHref: "tel:+918800762525",
    secondaryPhoneE164: "+91-88007-62525",
    generalEmail: "trimbistech@gmail.com",
    businessEmail: "admin@trimbistech.com",
    supportEmail: "support@trimbistech.com",
    /** Optional legacy env aliases preserved for backwards compatibility */
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "trimbistech@gmail.com",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 84471 75567",
    /** Keep blank until client confirms which number is registered on WhatsApp. */
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
    businessHours: process.env.NEXT_PUBLIC_BUSINESS_HOURS || "",
    /**
     * Third-party static form endpoint (e.g., Formspree, Web3Forms, Basin).
     * Set NEXT_PUBLIC_FORM_ENDPOINT at build time to enable live submission.
     */
    formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
  },
  departments: [
    {
      id: "human-resources",
      name: "Human Resources",
      email: "hr@trimbistech.com",
      description:
        "For human resources, recruitment and employee-related enquiries.",
      icon: "users",
      schemaContactType: "human resources",
    },
    {
      id: "customer-support",
      name: "Customer Support",
      email: "support@trimbistech.com",
      description:
        "For customer assistance, service-related queries and operational support.",
      icon: "headset",
      schemaContactType: "customer support",
    },
    {
      id: "administration",
      name: "Administration",
      email: "admin@trimbistech.com",
      description:
        "For administrative enquiries, official communication and business coordination.",
      icon: "building-2",
      schemaContactType: "administration",
    },
    {
      id: "careers",
      name: "Careers",
      email: "carrier@trimbistech.com",
      description:
        "For career opportunities, job applications and employment enquiries.",
      icon: "briefcase-business",
      schemaContactType: "careers",
    },
    {
      id: "learning-development",
      name: "Learning & Development",
      email: "learning@trimbistech.com",
      description:
        "For professional learning, training and skill development enquiries.",
      icon: "graduation-cap",
      schemaContactType: "training and development",
    },
  ] as DepartmentContact[],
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
    { label: "Team", href: "/team/" },
    { label: "Market Experience", href: "/market-experience/" },
    { label: "Why Trimbis", href: "/why-trimbis/" },
    { label: "Contact", href: "/contact/" },
  ] as NavItem[],
  quickLinks: [
    { label: "About Us", href: "/about/" },
    { label: "Our Founders", href: "/about/#our-founders" },
    { label: "Team", href: "/team/" },
    { label: "Services", href: "/services/" },
    { label: "Careers", href: "/contact/#departments" },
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
