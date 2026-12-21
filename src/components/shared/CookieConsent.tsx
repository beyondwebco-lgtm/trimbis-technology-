"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Cookie } from "lucide-react";
import { integrationsConfig } from "@/config/integrations";
import { getAnalyticsConsent, setAnalyticsConsent } from "@/lib/analytics";

/**
 * Displays a privacy-respecting cookie consent banner when GA4 is configured
 * (or lets visitors review preferences without falsely setting tracking cookies).
 */
export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const gaEnabled = Boolean(integrationsConfig.gaMeasurementId);

  useEffect(() => {
    if (!gaEnabled) return;
    const saved = getAnalyticsConsent();
    if (!saved) {
      const id = window.setTimeout(() => setVisible(true), 600);
      return () => window.clearTimeout(id);
    }
  }, [gaEnabled]);

  const handleChoice = (choice: "accepted" | "rejected") => {
    setAnalyticsConsent(choice);
    setVisible(false);
    if (choice === "accepted") {
      window.dispatchEvent(new Event("trimbis-analytics-consent"));
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-live="polite"
          aria-label="Cookie consent"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-2xl border border-border-subtle bg-white p-5 shadow-[0_24px_60px_rgba(7,27,51,0.18)] sm:bottom-6 sm:left-6 sm:right-auto"
        >
          <div className="flex items-start gap-3.5">
            <Cookie
              className="mt-0.5 h-5 w-5 shrink-0 text-corporate-blue"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="font-display text-sm font-bold text-heading">
                Cookie Preferences
              </p>
              <p className="mt-1 text-xs leading-relaxed text-body">
                We use essential functionality only by default. Optional
                analytics cookies help us understand site traffic only if you
                consent. Read our{" "}
                <Link
                  href="/cookie-policy/"
                  className="font-semibold text-corporate-blue underline-offset-2 hover:underline"
                >
                  Cookie Policy
                </Link>
                .
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => handleChoice("accepted")}
                  className="rounded-sm bg-navy px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-corporate-blue"
                >
                  Accept Analytics
                </button>
                <button
                  type="button"
                  onClick={() => handleChoice("rejected")}
                  className="rounded-sm border border-border-subtle bg-surface-light px-4 py-2 text-xs font-semibold text-heading transition-colors hover:bg-border-subtle"
                >
                  Essential Only
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
