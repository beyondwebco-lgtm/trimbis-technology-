import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { JsonLd } from "@/components/shared/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy (Draft) | Trimbis Technology Private Limited",
  description:
    "Draft Privacy Policy describing how the static corporate website of Trimbis Technology Private Limited handles enquiry data and external links.",
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy/" },
        ])}
      />

      <section className="border-b border-border-subtle bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Privacy Policy" },
            ]}
            variant="light"
          />
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-teal-accent">
            Legal Documentation
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Privacy Policy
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
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
              aria-hidden="true"
            />
            <div>
              <p className="font-display font-bold uppercase tracking-wide text-amber-900">
                Draft Document — For Company Review Before Publishing
              </p>
              <p className="mt-1">
                This Privacy Policy draft reflects the current static website
                functionality only. It must be reviewed, tailored to your final
                form processor, analytics tools, and compliance obligations, and
                approved by qualified legal counsel before production release.
              </p>
            </div>
          </div>

          <div className="space-y-9 text-[15px] leading-relaxed text-body">
            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                1. Overview
              </h2>
              <p className="mt-3">
                This website is operated as a static informational corporate
                website for {siteConfig.legalName} (&ldquo;Trimbis
                Technology&rdquo;). The website itself does not use user
                accounts, authentication systems, or an internal database to
                store visitor records.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                2. Information Submitted via the Enquiry Form
              </h2>
              <p className="mt-3">
                Our Contact page provides a business enquiry form requesting
                your Full Name, Company Name, Business Email, Phone Number,
                Required Service, and Business Requirements. Because this is a
                static website:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>
                  No enquiry data is stored on the website server itself.
                </li>
                <li>
                  When a third-party form submission endpoint or WhatsApp
                  Business link is configured prior to launch, information you
                  voluntarily submit will be transmitted directly to that
                  designated service and governed by its applicable privacy
                  terms in addition to this policy.
                </li>
                <li>
                  Until a live endpoint is configured, the form does not
                  transmit data over the internet.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                3. Cookies, Tracking &amp; Embedded Services
              </h2>
              <p className="mt-3">
                As built, this website does not set advertising cookies or run
                built-in behavioral analytics scripts. However, the Contact page
                includes an embedded Google Maps view for the registered office
                address, and the site loads standard web typography. Visiting
                pages with embedded third-party maps or external links may
                result in standard technical data (such as IP address or browser
                metadata) being processed by those third-party providers under
                their respective privacy policies.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                4. Purpose of Use
              </h2>
              <p className="mt-3">
                Where you choose to share business contact information through
                an active enquiry channel, {siteConfig.legalName} uses that
                information solely to review your request, respond to business
                enquiries, and communicate regarding requested services.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                5. External Links
              </h2>
              <p className="mt-3">
                This website may link to external platforms such as Google Maps,
                WhatsApp, or official social media profiles when configured. We
                are not responsible for the privacy practices or content of
                third-party websites.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                6. Updates to This Policy
              </h2>
              <p className="mt-3">
                {siteConfig.legalName} may update this policy as website
                integrations, regulatory requirements, or business practices
                evolve. Updated versions will be posted on this page.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                7. Contact for Privacy Enquiries
              </h2>
              <p className="mt-3">
                For questions regarding this draft policy, please direct
                correspondence to our Registered Office:
              </p>
              <address className="mt-3 border-l-2 border-corporate-blue bg-surface-light px-5 py-4 not-italic text-sm text-heading">
                <strong>{siteConfig.legalName}</strong>
                <br />
                {siteConfig.registeredOffice.line1}
                <br />
                {siteConfig.registeredOffice.line2}
                <br />
                {siteConfig.registeredOffice.line3}
                {siteConfig.contact.email && (
                  <>
                    <br />
                    Email: {siteConfig.contact.email}
                  </>
                )}
              </address>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
