import { foundersData, executiveTeamData, type LeaderProfile } from "@/data/founders";

export type { LeaderProfile as FounderProfile };

export interface NavItem {
  label: string;
  href: string;
  dropdownKey?: "company" | "services" | "global";
}

export interface DropdownLink {
  label: string;
  href: string;
  description?: string;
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
    "Global Business Solutions. Powered by People, Processes & Technology.",
  incorporationDate: "3 December 2026",
  cin: "U58201MP2026PTC088696",
  companyType: "Private Limited Company",
  incorporatedUnder: "Companies Act, 2013",
  industryExperience: "15+ Years of Industry Expertise",
  domain: "trimbistech.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://trimbistech.com",
  registeredOffice: {
    line1: "102b, Tulsi Nagar, Nipania,",
    line2: "Indore, Madhya Pradesh 452010",
    line3: "India",
    singleLine:
      "102b, Tulsi Nagar, Nipania, Indore, Madhya Pradesh 452010",
    city: "Indore",
    state: "Madhya Pradesh",
    postalCode: "452010",
    country: "India",
    mapsQueryUrl:
      "https://maps.app.goo.gl/6wcKhPEq6cEbUhdEA?g_st=aw",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=102b,%20Tulsi%20Nagar,%20Nipania,%20Indore,%20Madhya%20Pradesh%20452010&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
  founders: foundersData,
  teamMembers: executiveTeamData,
  contact: {
    primaryPhone: "+91 84471 75567",
    primaryPhoneHref: "tel:+918447175567",
    primaryPhoneE164: "+91-84471-75567",
    secondaryPhone: "+91 88007 62525",
    secondaryPhoneHref: "tel:+918800762525",
    secondaryPhoneE164: "+91-88007-62525",
    generalEmail: "trimbistechnology@gmail.com",
    businessEmail: "admin@trimbistech.com",
    supportEmail: "support@trimbistech.com",
    hrEmail: "hr@trimbistech.com",
    careersEmail: "carrier@trimbistech.com",
    learningEmail: "learning@trimbistech.com",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "admin@trimbistech.com",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 84471 75567",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918447175567",
    whatsappHref: `https://wa.me/${(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918447175567").replace(/[^\d]/g, "")}`,
    businessHours: process.env.NEXT_PUBLIC_BUSINESS_HOURS || "",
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
  /** Empty strings hide icons until official URLs are confirmed by client. */
  social: {
    linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "",
    instagram:
      process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM ||
      "https://www.instagram.com/trimbistech/",
    facebook:
      process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK ||
      "https://www.facebook.com/share/1D3hsvtwj8/",
    youtube: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE || "",
    x: process.env.NEXT_PUBLIC_SOCIAL_X || "",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "Company", href: "/about/", dropdownKey: "company" },
    { label: "Services", href: "/services/", dropdownKey: "services" },
    { label: "Industries", href: "/industries/" },
    { label: "Global Presence", href: "/global-presence/", dropdownKey: "global" },
    { label: "Careers", href: "/careers/" },
    { label: "Contact", href: "/contact/" },
  ] as NavItem[],
  companyMenu: [
    { label: "About Us", href: "/about/", description: "Our identity, objectives & operational approach" },
    { label: "Mission, Vision & Values", href: "/about/#mission-vision", description: "Purpose, vision and 7 core principles" },
    { label: "Leadership Team", href: "/leadership/", description: "Founders & executive team overview" },
    { label: "Team Culture", href: "/culture/", description: "People, collaboration & continuous learning" },
    { label: "Why Trimbis Technology", href: "/why-trimbis/", description: "11 strengths driving client partnerships" },
    { label: "Quality & Data Security", href: "/quality-security/", description: "Operational quality & security principles" },
    { label: "Certifications & Compliance", href: "/compliance/", description: "Statutory identity & compliance transparency" },
  ] as DropdownLink[],
  globalMenu: [
    { label: "Domestic Operations", href: "/market-experience/#domestic", description: "India-focused business & CX operations" },
    { label: "International Operations", href: "/market-experience/#international", description: "Scalable remote global engagements" },
    { label: "Global Markets", href: "/global-presence/", description: "International markets we aim to serve" },
  ] as DropdownLink[],
  footerCompanyLinks: [
    { label: "About Us", href: "/about/" },
    { label: "Leadership Team", href: "/leadership/" },
    { label: "Team Culture", href: "/culture/" },
    { label: "Why Trimbis", href: "/why-trimbis/" },
    { label: "Quality & Security", href: "/quality-security/" },
    { label: "Certifications & Compliance", href: "/compliance/" },
  ],
  footerOpportunityLinks: [
    { label: "Partner With Us", href: "/partnership/?type=partnership" },
    { label: "Request a Proposal", href: "/partnership/?type=proposal" },
    { label: "Schedule a Consultation", href: "/consultation/" },
    { label: "Careers", href: "/careers/" },
    { label: "Contact Us", href: "/contact/" },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy/" },
    { label: "Terms & Conditions", href: "/terms-and-conditions/" },
    { label: "Cookie Policy", href: "/cookie-policy/" },
  ],
  seo: {
    defaultTitle: "Trimbis Technology | BPO, Customer Support & IT Solutions",
    defaultDescription:
      "Trimbis Technology Private Limited delivers professional BPO, customer experience management, sales outsourcing, back-office and IT solutions across domestic and international markets.",
    keywords: [
      "BPO Company in Indore",
      "BPO Services in India",
      "International BPO Services",
      "Business Process Outsourcing Company",
      "Customer Experience Management",
      "Customer Support Outsourcing",
      "Voice Process Outsourcing",
      "Non-Voice Process Services",
      "Sales Outsourcing Services",
      "Back-Office Outsourcing",
      "IT Services Company in Indore",
      "Global Business Solutions",
      "Business Process Management Services",
    ],
  },
} as const;
