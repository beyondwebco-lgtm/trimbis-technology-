export interface LeaderProfile {
  name: string;
  designation: string;
  initials: string;
  /** Leave empty until an official photograph is supplied. */
  image?: string;
}

/**
 * Founding team members (used on /leadership/, /about/#our-founders, and Organization JSON-LD).
 */
export const foundersData: LeaderProfile[] = [
  {
    name: "Shilpa Gupta",
    designation: "Founder",
    initials: "SG",
    image: "/images/team/shilpa-gupta.webp",
  },
  {
    name: "Anant Gupta",
    designation: "Founder",
    initials: "AG",
    image: "/images/team/anant-gupta.webp",
  },
  {
    name: "Devanshi Gupta",
    designation: "Founder",
    initials: "DG",
    image: "/images/team/devanshi-gupta.webp",
  },
];

/**
 * Complete leadership team sequence previously confirmed and supplied with portraits by the client.
 * Displayed on /team/ and homepage leadership overview.
 */
export const executiveTeamData: LeaderProfile[] = [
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
];

/**
 * Draft CEO Message — remains UNPUBLISHED until the client formally approves
 * the CEO's name, official designation, photograph, and message copy.
 */
export const ceoMessageDraft = {
  isPublished: false,
  authorName: "",
  authorDesignation: "",
  authorImage: "",
  paragraphs: [
    "At Trimbis Technology, our vision is to build a trusted business solutions organization that creates meaningful value for our clients through professional service, innovation and long-term partnerships.",
    "We believe sustainable business growth is achieved through a combination of dedicated people, efficient processes and technology-enabled solutions.",
    "Our commitment is to understand the evolving requirements of our clients and work towards delivering reliable, flexible and quality-focused business support.",
  ],
} as const;
