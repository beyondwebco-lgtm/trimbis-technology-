export type IndustryIconKey =
  | "landmark"
  | "shopping-bag"
  | "heart-pulse"
  | "radio"
  | "plane"
  | "cpu"
  | "truck"
  | "headset";

export interface IndustryItem {
  number: string;
  slug: string;
  name: string;
  summary: string;
  applications: string[];
  icon: IndustryIconKey;
  image: string;
  imageAlt: string;
}

/**
 * Potential industry applications where Trimbis Technology's BPO, CX, sales, back-office,
 * and IT service capabilities can be aligned. These are presented as applicable sectors,
 * not as claims of named clients, case studies, or regulated certifications.
 */
export const industriesData: IndustryItem[] = [
  {
    number: "01",
    slug: "banking-financial-services",
    name: "Banking & Financial Services",
    summary:
      "Customer communication, administrative support, documentation and back-office operations.",
    applications: [
      "Customer inquiry and correspondence support",
      "Structured documentation and record organization",
      "Non-regulated administrative and verification workflows",
      "Digital portal and web application assistance",
    ],
    icon: "landmark",
    image: "/images/corporate/about-hero.webp",
    imageAlt:
      "Illustrative architectural photograph of a modern corporate office environment representing financial services",
  },
  {
    number: "02",
    slug: "ecommerce-retail",
    name: "E-commerce & Retail",
    summary:
      "Order processing, product enquiries, customer support and sales assistance.",
    applications: [
      "Order tracking, returns, and service inquiries",
      "Pre-sales live chat and product information support",
      "Email query resolution and follow-up handling",
      "Backend catalog, data entry, and order processing",
    ],
    icon: "shopping-bag",
    image: "/images/services/chat-process.webp",
    imageAlt:
      "Illustrative photograph of a digital customer assistance specialist responding to online inquiries",
  },
  {
    number: "03",
    slug: "healthcare",
    name: "Healthcare",
    summary:
      "Administrative assistance, appointment coordination and non-clinical customer support.",
    applications: [
      "Non-clinical appointment scheduling and follow-up",
      "General administrative inquiry management",
      "Back-office document and information organization",
      "Patient communication coordination support",
    ],
    icon: "heart-pulse",
    image: "/images/corporate/contact-office.webp",
    imageAlt:
      "Illustrative photograph of a clean modern reception and client lounge",
  },
  {
    number: "04",
    slug: "telecommunications",
    name: "Telecommunications",
    summary:
      "Customer care, service enquiries and technical assistance.",
    applications: [
      "Inbound customer care and plan inquiries",
      "Level-1 technical voice and chat assistance",
      "Outbound follow-up and retention communication",
      "Email complaint logging and escalation routing",
    ],
    icon: "radio",
    image: "/images/services/voice-process.webp",
    imageAlt:
      "Illustrative photograph of a customer support executive with headset at a workstation",
  },
  {
    number: "05",
    slug: "travel-hospitality",
    name: "Travel & Hospitality",
    summary:
      "Reservation assistance, customer communication and booking-related support.",
    applications: [
      "Reservation, itinerary, and booking inquiries",
      "Multichannel customer correspondence across email and chat",
      "Post-booking follow-up and guest service coordination",
      "Back-office booking verification and updates",
    ],
    icon: "plane",
    image: "/images/corporate/vision-global.webp",
    imageAlt:
      "Illustrative architectural photograph of a modern glass atrium overlooking a city skyline",
  },
  {
    number: "06",
    slug: "information-technology",
    name: "Information Technology",
    summary:
      "Technical support, IT services and digital operations.",
    applications: [
      "Website, software, and web application development",
      "Technical support and IT consulting assistance",
      "Technology integration and digital workflow support",
      "Lead generation and B2B sales appointment setting",
    ],
    icon: "cpu",
    image: "/images/services/it-digital.webp",
    imageAlt:
      "Illustrative photograph of software developers working on code at modern monitors",
  },
  {
    number: "07",
    slug: "logistics-supply-chain",
    name: "Logistics & Supply Chain",
    summary:
      "Shipment-related enquiries, order processing and operational support.",
    applications: [
      "Shipment status and dispatch communication",
      "Order entry, data processing, and verification",
      "Back-office documentation and record tracking",
      "Vendor and customer email coordination",
    ],
    icon: "truck",
    image: "/images/services/back-office.webp",
    imageAlt:
      "Illustrative photograph of back-office specialists processing operational data on dual monitors",
  },
  {
    number: "08",
    slug: "customer-support-business-operations",
    name: "Customer Support & Business Operations",
    summary:
      "Multichannel customer engagement and business process outsourcing.",
    applications: [
      "Integrated voice, chat, and email customer engagement",
      "Sales outreach, qualification, and follow-up management",
      "Administrative and non-voice backend execution",
      "Scalable outsourcing models aligned to client workflows",
    ],
    icon: "headset",
    image: "/images/services/services-overview-hero.webp",
    imageAlt:
      "Illustrative photograph of a contemporary glass-walled enterprise operations interior",
  },
];
