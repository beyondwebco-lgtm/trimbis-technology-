/**
 * External integrations configuration.
 * All values are public client-side identifiers or endpoints supplied via environment variables.
 * NEVER place private API keys, SMTP passwords, or storage secrets in this file.
 */
export const integrationsConfig = {
  /** Google Analytics 4 Measurement ID (e.g. G-XXXXXXXXXX) — leave blank until authorized by client. */
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",

  /** Google Search Console HTML meta verification token — leave blank until verified by client. */
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",

  /** Cloudflare Turnstile public site key (anti-spam) — leave blank until configured. */
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "",

  /** Authorized Calendly / Cal.com embed URL for live meeting scheduling — leave blank until confirmed. */
  bookingWidgetUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "",

  /**
   * Dedicated serverless / third-party form endpoints.
   * Each falls back to NEXT_PUBLIC_FORM_ENDPOINT when a unified endpoint handles routing server-side.
   */
  formEndpoints: {
    contact:
      process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT ||
      process.env.NEXT_PUBLIC_FORM_ENDPOINT ||
      "",
    partnership:
      process.env.NEXT_PUBLIC_PARTNERSHIP_FORM_ENDPOINT ||
      process.env.NEXT_PUBLIC_FORM_ENDPOINT ||
      "",
    proposal:
      process.env.NEXT_PUBLIC_PROPOSAL_FORM_ENDPOINT ||
      process.env.NEXT_PUBLIC_FORM_ENDPOINT ||
      "",
    consultation:
      process.env.NEXT_PUBLIC_CONSULTATION_FORM_ENDPOINT ||
      process.env.NEXT_PUBLIC_FORM_ENDPOINT ||
      "",
    careers:
      process.env.NEXT_PUBLIC_CAREERS_FORM_ENDPOINT ||
      process.env.NEXT_PUBLIC_FORM_ENDPOINT ||
      "",
  },

  /** Proposed server-side email routing targets (configured on the external worker/form service). */
  routingTargets: {
    contact: "admin@trimbistech.com",
    partnership: "admin@trimbistech.com",
    proposal: "admin@trimbistech.com",
    consultation: "admin@trimbistech.com",
    careers: "hr@trimbistech.com",
  },
} as const;
