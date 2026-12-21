"use client";

import { integrationsConfig } from "@/config/integrations";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export type AnalyticsEventName =
  | "page_view"
  | "generate_lead"
  | "partnership_submit"
  | "proposal_submit"
  | "consultation_request"
  | "career_application"
  | "phone_click"
  | "email_click"
  | "service_view";

const CONSENT_KEY = "trimbis_cookie_consent";

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(CONSENT_KEY) === "accepted";
  } catch {
    return false;
  }
}

export function setAnalyticsConsent(value: "accepted" | "rejected"): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // ignore storage errors in restricted browsing modes
  }
}

export function getAnalyticsConsent(): "accepted" | "rejected" | null {
  if (typeof window === "undefined") return null;
  try {
    const val = window.localStorage.getItem(CONSENT_KEY);
    if (val === "accepted" || val === "rejected") return val;
    return null;
  } catch {
    return null;
  }
}

/**
 * Privacy-safe GA4 event emitter.
 * Never pass names, email addresses, telephone numbers, resume data, or document contents.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (
    typeof window === "undefined" ||
    !integrationsConfig.gaMeasurementId ||
    !hasAnalyticsConsent() ||
    typeof window.gtag !== "function"
  ) {
    return;
  }

  window.gtag("event", eventName, params || {});
}
