import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { JsonLd } from "@/components/shared/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Cookie Policy (Draft) | Trimbis Technology Private Limited",
  description:
    "Draft Cookie Policy explaining essential storage and optional consent-based analytics on the Trimbis Technology Private Limited website.",
  path: "/cookie-policy/",
});

export default function CookiePolicyPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Cookie Policy", path: "/cookie-policy/" },
        ])}
      />

      <section className="border-b border-border-subtle bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Cookie Policy" },
            ]}
            variant="light"
          />
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-bright-blue">
            Legal Documentation
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Cookie Policy
          </h1>
          <p className="mt-4 text-sm text-slate-300">
            {siteConfig.legalName} &middot; CIN: {siteConfig.cin}
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <div
            role="note"
            className="mb-10 flex items-start gap-3 border border-amber-300 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950"
          >
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
            <div>
              <p className="font-display font-bold uppercase tracking-wide text-amber-900">
                Draft Document — For Client Review Before Publishing
              </p>
              <p className="mt-1">
                This Cookie Policy draft describes the site&apos;s current static
                storage and optional analytics behavior. Please review and
                approve with legal counsel before production launch.
              </p>
            </div>
          </div>

          <div className="space-y-8 text-[15px] leading-relaxed text-body">
            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                1. Essential Functionality
              </h2>
              <p className="mt-3">
                By default, this static corporate website does not deploy
                advertising cookies or cross-site tracking scripts. Local
                browser storage is used solely to remember your cookie consent
                preference if optional analytics is enabled.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                2. Optional Analytics Cookies
              </h2>
              <p className="mt-3">
                When a Google Analytics 4 (GA4) Measurement ID is configured by{" "}
                {siteConfig.legalName}, analytics scripts load only after you
                explicitly click &ldquo;Accept Analytics&rdquo; on the consent
                banner. Event tracking excludes personal names, email addresses,
                telephone numbers, resume data, and document contents.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                3. Third-Party Embeds
              </h2>
              <p className="mt-3">
                Pages displaying embedded third-party services (such as Google
                Maps on the Contact page or an optional authorized scheduling
                widget on the Consultation page) may allow those third parties
                to process technical metadata or set cookies according to their
                own policies.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                4. Managing Cookies
              </h2>
              <p className="mt-3">
                You may clear or block cookies and local storage at any time
                through your web browser settings.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                5. Contact
              </h2>
              <p className="mt-3">
                Questions regarding this Cookie Policy may be directed to{" "}
                <a
                  href={`mailto:${siteConfig.contact.businessEmail}`}
                  className="font-semibold text-corporate-blue hover:underline"
                >
                  {siteConfig.contact.businessEmail}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
