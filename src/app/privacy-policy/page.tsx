import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { JsonLd } from "@/components/shared/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy (Draft) | Trimbis Technology Private Limited",
  description:
    "Draft Privacy Policy covering business enquiries, partnership proposals, consultation requests, career applications, documents, analytics and cookies.",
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
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-bright-blue">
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
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
            <div>
              <p className="font-display font-bold uppercase tracking-wide text-amber-900">
                Draft Document — For Client Approval Before Publishing
              </p>
              <p className="mt-1">
                This Privacy Policy draft reflects the current website
                functionality only. Qualified legal counsel should review and
                finalize retention periods, applicable jurisdiction clauses, and
                third-party processor disclosures prior to production launch.
              </p>
            </div>
          </div>

          <div className="space-y-8 text-[15px] leading-relaxed text-body">
            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                1. Overview
              </h2>
              <p className="mt-3">
                This corporate website is statically hosted for{" "}
                {siteConfig.legalName}. It does not include user accounts,
                authentication, or an internal database storing visitor data.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                2. Information Collected Through Forms
              </h2>
              <p className="mt-3">
                When live external submission endpoints are configured by the
                company, the website supports:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>
                  <strong>Business Enquiry Form:</strong> name, company name,
                  business email, contact number, country, service interest, and
                  enquiry details.
                </li>
                <li>
                  <strong>Partnership &amp; Proposal Form:</strong> company and
                  contact details, industry, service scope, project size,
                  timeline, requirements, and optional proposal documents (PDF,
                  DOC, DOCX, XLS, XLSX).
                </li>
                <li>
                  <strong>Consultation Request Form:</strong> contact details,
                  country, preferred date/time, time zone, meeting purpose, and
                  notes.
                </li>
                <li>
                  <strong>Career Application Form:</strong> name, contact
                  details, location, qualification, experience, preferred
                  department, position, cover message, and optional resume (PDF,
                  DOC, DOCX). Unnecessary sensitive IDs (such as Aadhaar, PAN,
                  or bank details) are not requested.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                3. Uploaded Documents &amp; Third-Party Providers
              </h2>
              <p className="mt-3">
                Because the frontend is statically exported, form submissions
                and optional document attachments are transmitted only when an
                authorized external endpoint or serverless API is configured.
                Such files must be processed privately under the provider&apos;s
                security terms and not published at public URLs.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                4. Analytics &amp; Cookies
              </h2>
              <p className="mt-3">
                Optional Google Analytics 4 tracking loads solely after explicit
                visitor consent when configured. Personal form data, names,
                emails, phone numbers, resumes, and document contents are never
                sent to analytics. See our Cookie Policy for details.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                5. Data Usage &amp; Retention
              </h2>
              <p className="mt-3">
                Information submitted voluntarily is used to respond to business
                enquiries, prepare proposals, coordinate consultations, or
                evaluate career applications. Specific retention periods should
                be defined and approved by {siteConfig.legalName} prior to
                publishing this policy.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-heading">
                6. Contact Information
              </h2>
              <address className="mt-3 border-l-2 border-corporate-blue bg-surface-light px-5 py-4 not-italic text-sm text-heading">
                <strong>{siteConfig.legalName}</strong>
                <br />
                {siteConfig.registeredOffice.line1}
                <br />
                {siteConfig.registeredOffice.line2}
                <br />
                {siteConfig.registeredOffice.line3}
                <br />
                Email:{" "}
                <a
                  href={`mailto:${siteConfig.contact.businessEmail}`}
                  className="font-semibold text-corporate-blue hover:underline"
                >
                  {siteConfig.contact.businessEmail}
                </a>
                <br />
                Phone: {siteConfig.contact.primaryPhone} /{" "}
                {siteConfig.contact.secondaryPhone}
              </address>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
