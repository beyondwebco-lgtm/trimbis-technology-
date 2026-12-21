export interface TargetMarket {
  id: string;
  region: string;
  label: string;
  status: "target" | "active";
  description: string;
  /** SVG coordinates aligned to the 960x440 WorldNetworkMap viewBox */
  x: number;
  y: number;
}

/**
 * Headquarters hub in India (the only physical office location).
 */
export const indiaHub = {
  id: "india-hq",
  region: "India",
  label: "Registered Office — Indore, Madhya Pradesh",
  description:
    "Domestic operations base and registered office location of Trimbis Technology Private Limited.",
  x: 642,
  y: 215,
} as const;

/**
 * Target international markets.
 * IMPORTANT: Explicitly labeled as "International Markets We Aim to Serve" —
 * do NOT represent these as active physical offices or confirmed client bases.
 */
export const internationalTargetMarkets: TargetMarket[] = [
  {
    id: "united-states",
    region: "United States",
    label: "Target Market",
    status: "target",
    description:
      "Intended outsourcing engagement market for customer support, back-office, sales, and IT solutions.",
    x: 205,
    y: 162,
  },
  {
    id: "canada",
    region: "Canada",
    label: "Target Market",
    status: "target",
    description:
      "Target region for adaptable remote customer experience and business process support.",
    x: 215,
    y: 118,
  },
  {
    id: "united-kingdom",
    region: "United Kingdom",
    label: "Target Market",
    status: "target",
    description:
      "Target market for multichannel voice, chat, email, and digital business operations.",
    x: 458,
    y: 122,
  },
  {
    id: "europe",
    region: "Europe",
    label: "Target Market",
    status: "target",
    description:
      "Target regional market for structured outsourcing, IT services, and business process partnerships.",
    x: 508,
    y: 146,
  },
  {
    id: "australia",
    region: "Australia",
    label: "Target Market",
    status: "target",
    description:
      "Target market for scalable customer care, non-voice operations, and web/software delivery.",
    x: 805,
    y: 332,
  },
  {
    id: "other-international",
    region: "Other International Markets",
    label: "Future Opportunities",
    status: "target",
    description:
      "Open to exploring tailored remote business support engagements with global organizations.",
    x: 745,
    y: 205,
  },
];

export const domesticCapabilities = [
  "India-focused business support",
  "Customer service operations",
  "Voice and non-voice processes",
  "Sales operations",
  "Back-office support",
  "Technology solutions",
] as const;

export const internationalCapabilities = [
  "International outsourcing opportunities",
  "Global customer support solutions",
  "Remote business operations",
  "Multichannel communication",
  "Scalable operational support",
  "Technology-enabled business solutions",
] as const;
