export interface CredentialSlot {
  id: string;
  title: string;
  category: string;
  status: "Verified" | "Pending Verification";
  summary: string;
  details?: string;
}

/**
 * Only list officially provided and verified credentials as "Verified".
 * Future credentials stay clearly marked "Pending Verification" until official evidence is supplied.
 */
export const credentialSlots: CredentialSlot[] = [
  {
    id: "gst-registration",
    title: "GST Registration",
    category: "Tax Registration",
    status: "Pending Verification",
    summary:
      "Dedicated space reserved for verified GST registration details once formally supplied and approved for public display.",
  },
  {
    id: "iso-certifications",
    title: "ISO Certifications",
    category: "Quality & Security Standards",
    status: "Pending Verification",
    summary:
      "No ISO certifications are claimed as achieved at this time. Verified certificates will be published here only upon official certification and document verification.",
  },
  {
    id: "industry-licences",
    title: "Industry Licences",
    category: "Operational Licences",
    status: "Pending Verification",
    summary:
      "Applicable industry or municipal operational licences will be listed here once issued and approved for disclosure.",
  },
  {
    id: "security-certifications",
    title: "Security Certifications",
    category: "Information Security",
    status: "Pending Verification",
    summary:
      "Frameworks such as SOC 2, ISO/IEC 27001, GDPR, or HIPAA are not claimed as active certifications. Official third-party attestations will be added if and when achieved.",
  },
  {
    id: "other-compliance",
    title: "Other Compliance Credentials",
    category: "Additional Governance",
    status: "Pending Verification",
    summary:
      "Reserved for future statutory, vendor-compliance, or quality assurance credentials verified by Trimbis Technology Private Limited.",
  },
];
