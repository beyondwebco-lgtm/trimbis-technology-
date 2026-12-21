export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  employmentType: "Full-Time" | "Part-Time" | "Contract" | "Internship";
  experience: string;
  qualifications: string;
  description: string;
  responsibilities: string[];
  applicationInstructions: string;
}

/**
 * Scalable job vacancy data store.
 * Keep empty until officially approved openings are supplied — never invent active vacancies.
 */
export const jobOpenings: JobOpening[] = [];

export const careerDepartments = [
  "Voice Process Operations",
  "Chat & Email Support",
  "Sales & Business Development",
  "Back-Office & Non-Voice Operations",
  "IT & Software Development",
  "Human Resources",
  "Learning & Development",
  "Administration",
  "Other",
] as const;

export const careerBenefits = [
  {
    title: "Why Work With Us",
    description:
      "A structured, respectful workplace focused on clarity, professionalism, and collaborative execution across BPO and technology functions.",
  },
  {
    title: "Life at Trimbis Technology",
    description:
      "We encourage teamwork, open communication, and mutual accountability so professionals can perform effectively and build lasting skills.",
  },
  {
    title: "Learning & Development",
    description:
      "Ongoing guidance, domain knowledge sharing, and communication refinement help team members strengthen capabilities over time.",
  },
  {
    title: "Career Opportunities",
    description:
      "As Trimbis Technology grows across domestic and international engagements, new roles across operations, sales, HR, and IT will be published here.",
  },
] as const;

export const culturePillars = [
  {
    icon: "users",
    title: "Teamwork",
    description:
      "Working collaboratively across customer-facing, backend, and technology functions toward shared client outcomes.",
  },
  {
    icon: "briefcase",
    title: "Professional Development",
    description:
      "Building practical operational discipline, communication clarity, and domain competence through structured exposure.",
  },
  {
    icon: "graduation-cap",
    title: "Employee Learning",
    description:
      "Supporting curiosity and continuous skill building across customer experience, process handling, and modern tools.",
  },
  {
    icon: "shield-check",
    title: "Accountability",
    description:
      "Taking clear ownership of responsibilities, accuracy, and service commitments in day-to-day execution.",
  },
  {
    icon: "handshake",
    title: "Collaboration",
    description:
      "Encouraging transparent coordination among colleagues, leaders, and client stakeholders.",
  },
  {
    icon: "lightbulb",
    title: "Innovation",
    description:
      "Welcoming practical ideas that streamline workflows, solve problems thoughtfully, and improve service quality.",
  },
  {
    icon: "refresh-cw",
    title: "Continuous Improvement",
    description:
      "Reviewing feedback and refining processes consistently rather than settling for static execution.",
  },
  {
    icon: "trending-up",
    title: "Professional Growth",
    description:
      "Creating an environment where dedication, consistency, and reliability support long-term career progression.",
  },
] as const;
