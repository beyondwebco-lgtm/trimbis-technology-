"use client";

import React, { useEffect, useState } from "react";
import Script from "next/script";
import { integrationsConfig } from "@/config/integrations";
import { hasAnalyticsConsent } from "@/lib/analytics";

/**
 * Loads Google Analytics 4 strictly AFTER explicit user consent and ONLY when
 * NEXT_PUBLIC_GA_MEASUREMENT_ID is configured. Never loads fake IDs.
 */
export function AnalyticsLoader() {
  const gaId = integrationsConfig.gaMeasurementId;
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    if (!gaId) return;
    const sync = () => setConsented(hasAnalyticsConsent());
    sync();
    window.addEventListener("trimbis-analytics-consent", sync);
    return () => window.removeEventListener("trimbis-analytics-consent", sync);
  }, [gaId]);

  if (!gaId || !consented) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${gaId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
