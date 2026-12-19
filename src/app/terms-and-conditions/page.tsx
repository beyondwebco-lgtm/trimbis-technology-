import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { JsonLd } from "@/components/shared/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions (Draft) | Trimbis Technology Private Limited",
  description:
    "Draft Terms & Conditions governing informational use of the corporate website of Trimbis Technology Private Limited.",
  path: "/terms-and-conditions/",
});

export default function TermsAndConditionsPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms & Conditions", path: "/terms-and-conditions/" },
        ])}
      />

      <section className="border-b border-border-subtle bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Terms & Conditions" },
            ]}
            variant="light"
          />
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-teal-accent">
            Legal Documentation
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Terms &amp; Conditions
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
                These Terms &amp; Conditions are provided as a starting draft
                aligned to this static informational website. Please have them
                reviewed and approved by your legal advisor prior to public
                launch.
              </p>
            </div>
          </div>

          <div className="space-y-9 text-[15px] leading-relaxed text-body">
            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                1. Acceptance of Terms
              </h2>
              <p className="mt-3">
                By accessing and browsing this website, you acknowledge and
                agree to use it in accordance with these Terms &amp; Conditions
                and all applicable laws.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                2. Informational Purpose Only
              </h2>
              <p className="mt-3">
                The content published on this website provides general corporate
                information about {siteConfig.legalName} and its service
                capabilities across BPO, customer experience management, sales
                operations, back-office support, and IT &amp; digital solutions.
                Nothing on this website constitutes a binding commercial offer,
                service-level guarantee, or formal contract. Specific scopes,
                pricing, deliverables, and terms are established exclusively
                through separate written agreements executed with clients.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                3. Industry Expertise &amp; Corporate Incorporation
              </h2>
              <p className="mt-3">
                References to &ldquo;15+ Years of Industry Experience&rdquo;
                describe cumulative operational and industry expertise. The
                legal incorporation date of {siteConfig.legalName} is{" "}
                {siteConfig.incorporationDate} under the{" "}
                {siteConfig.incorporatedUnder} (CIN: {siteConfig.cin}).
                Display of corporate registration details does not imply
                government endorsement of individual commercial services.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                4. Visual Content &amp; Intellectual Property
              </h2>
              <p className="mt-3">
                Brand names, text copy, layout structures, and graphics on this
                website are owned by or licensed for use by{" "}
                {siteConfig.legalName} unless otherwise noted. Corporate
                photographs displayed across this website are illustrative of
                modern business and technology environments and do not represent
                actual company premises or staff. Unauthorized reproduction or
                redistribution of site materials is prohibited without prior
                written permission.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                5. Third-Party Links &amp; Map Embeds
              </h2>
              <p className="mt-3">
                This website may contain embedded maps or external links (such
                as Google Maps or WhatsApp) for visitor convenience.{" "}
                {siteConfig.legalName} does not control and is not responsible
                for the availability, accuracy, or terms of third-party
                services.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                6. Limitation of Liability
              </h2>
              <p className="mt-3">
                While reasonable care is taken to maintain accurate information,
                this website is provided &ldquo;as is&rdquo; without warranties
                of any kind regarding completeness, uninterrupted availability,
                or fitness for a particular purpose. To the extent permitted by
                law, {siteConfig.legalName} disclaims liability for indirect or
                consequential loss arising from use of this website.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                7. Governing Law &amp; Jurisdiction
              </h2>
              <p className="mt-3">
                These Terms &amp; Conditions are subject to review and, unless
                amended upon legal advice, are intended to be governed by the
                laws of India, with jurisdiction appropriate to the company&apos;s
                registered office in Indore, Madhya Pradesh.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                8. Registered Office
              </h2>
              <address className="mt-3 border-l-2 border-corporate-blue bg-surface-light px-5 py-4 not-italic text-sm text-heading">
                <strong>{siteConfig.legalName}</strong>
                <br />
                {siteConfig.registeredOffice.line1}
                <br />
                {siteConfig.registeredOffice.line2}
                <br />
                {siteConfig.registeredOffice.line3}
              </address>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
