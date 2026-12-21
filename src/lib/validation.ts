import { z } from "zod";

export const COUNTRIES = [
  "India",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "Netherlands",
  "Singapore",
  "United Arab Emirates",
  "Ireland",
  "New Zealand",
  "Other",
] as const;

export const TIME_ZONES = [
  "IST (UTC+05:30) — India",
  "GMT / BST (UTC+00:00 / +01:00) — United Kingdom",
  "CET / CEST (UTC+01:00 / +02:00) — Europe",
  "EST / EDT (UTC-05:00 / -04:00) — US & Canada Eastern",
  "CST / CDT (UTC-06:00 / -05:00) — US & Canada Central",
  "MST / MDT (UTC-07:00 / -06:00) — US & Canada Mountain",
  "PST / PDT (UTC-08:00 / -07:00) — US & Canada Pacific",
  "AEST / AEDT (UTC+10:00 / +11:00) — Australia Eastern",
  "SGT (UTC+08:00) — Singapore",
  "GST (UTC+04:00) — UAE",
  "UTC (Coordinated Universal Time)",
] as const;

export const CONTACT_SERVICE_OPTIONS = [
  "General Business Enquiry",
  "Voice Process Solutions",
  "Chat Process Solutions",
  "Email Process Solutions",
  "Sales Process Solutions",
  "Back-Office & Non-Voice Solutions",
  "IT & Digital Solutions",
  "Multiple / Integrated Services",
  "Customer Support",
  "Career Opportunities",
  "Training & Development",
  "Other",
] as const;

export const PROPOSAL_ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx", ".xls", ".xlsx"];
export const PROPOSAL_MAX_BYTES = 10 * 1024 * 1024; // 10 MB

export const RESUME_ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];
export const RESUME_MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateFileMeta(
  file: File,
  allowedExtensions: string[],
  maxBytes: number,
  label: string
): string | null {
  const lower = file.name.toLowerCase();
  const hasAllowedExt = allowedExtensions.some((ext) => lower.endsWith(ext));
  if (!hasAllowedExt) {
    return `${label} must be one of: ${allowedExtensions.join(", ").toUpperCase()}.`;
  }
  if (file.size > maxBytes) {
    const maxMb = Math.round(maxBytes / (1024 * 1024));
    return `${label} must not exceed ${maxMb} MB.`;
  }
  return null;
}

const phoneRegex = /^[+]?[\d\s\-()]{7,22}$/;

export const contactFormSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  companyName: z.string().trim().max(160).optional(),
  businessEmail: z.string().trim().email("Please enter a valid business email address.").max(160),
  phoneNumber: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid contact number including country code."),
  country: z.string().trim().min(2, "Please select your country."),
  serviceRequired: z.string().trim().min(2, "Please select a service."),
  enquiryDetails: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters about your enquiry.")
    .max(3000),
  privacyConsent: z.literal(true, {
    message: "Please confirm you agree to our Privacy Policy.",
  }),
  /** Honeypot anti-spam field */
  website: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const partnershipFormSchema = z.object({
  enquiryCategory: z.enum(["partnership", "proposal"]),
  companyName: z.string().trim().min(2, "Please enter your company name.").max(160),
  contactPerson: z.string().trim().min(2, "Please enter the contact person's name.").max(120),
  businessEmail: z.string().trim().email("Please enter a valid business email address.").max(160),
  contactNumber: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid contact number including country code."),
  country: z.string().trim().min(2, "Please select your country."),
  industry: z.string().trim().min(2, "Please select an industry."),
  requiredServices: z.array(z.string()).min(1, "Please select at least one service."),
  estimatedProjectSize: z.string().trim().max(100).optional(),
  expectedTimeline: z.string().trim().max(100).optional(),
  businessRequirements: z
    .string()
    .trim()
    .min(15, "Please describe your business requirements (minimum 15 characters).")
    .max(4000),
  privacyConsent: z.literal(true, {
    message: "Please confirm you agree to our Privacy Policy.",
  }),
  website: z.string().max(0).optional(),
});

export type PartnershipFormValues = z.infer<typeof partnershipFormSchema>;

export const consultationFormSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  companyName: z.string().trim().min(2, "Please enter your company name.").max(160),
  businessEmail: z.string().trim().email("Please enter a valid business email address.").max(160),
  contactNumber: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid contact number including country code."),
  country: z.string().trim().min(2, "Please select your country."),
  preferredDate: z
    .string()
    .trim()
    .min(1, "Please select a preferred date.")
    .refine((val) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const chosen = new Date(`${val}T00:00:00`);
      return !Number.isNaN(chosen.getTime()) && chosen >= today;
    }, "Preferred date cannot be in the past."),
  preferredTime: z.string().trim().min(1, "Please select a preferred time."),
  timeZone: z.string().trim().min(1, "Please select your time zone."),
  meetingPurpose: z.string().trim().min(2, "Please select the meeting purpose."),
  additionalRequirements: z.string().trim().max(3000).optional(),
  privacyConsent: z.literal(true, {
    message: "Please confirm you agree to our Privacy Policy.",
  }),
  website: z.string().max(0).optional(),
});

export type ConsultationFormValues = z.infer<typeof consultationFormSchema>;

export const careerFormSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  emailAddress: z.string().trim().email("Please enter a valid email address.").max(160),
  contactNumber: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid contact number."),
  location: z.string().trim().min(2, "Please enter your city/location.").max(120),
  highestQualification: z.string().trim().min(2, "Please enter your highest qualification.").max(120),
  yearsOfExperience: z.string().trim().min(1, "Please select your experience range."),
  preferredDepartment: z.string().trim().min(2, "Please select a preferred department."),
  positionAppliedFor: z.string().trim().min(2, "Please specify the position or write 'General Consideration'.").max(140),
  coverMessage: z.string().trim().max(3000).optional(),
  privacyConsent: z.literal(true, {
    message: "Please confirm you agree to our Privacy Policy.",
  }),
  website: z.string().max(0).optional(),
});

export type CareerFormValues = z.infer<typeof careerFormSchema>;
