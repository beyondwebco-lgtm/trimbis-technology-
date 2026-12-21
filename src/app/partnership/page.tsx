import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShieldCheck, FileText, Handshake, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { PartnershipProposalForm } from "@/components/forms/PartnershipProposalForm";
import { JsonLd } from "@/components/shared/JsonLd";
import { Reveal } from "@/components/shared/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title: "Partnership & Business Proposals | Trimbis Technology",
  description:
    "Explore business partnership opportunities or request a tailored proposal for BPO, customer experience, sales outsourcing, and IT services from Trimbis Technology.",
  path: "/partnership/",
  ogImage: "/images/corporate/boardroom-commitment.webp",
});

export default function PartnershipPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Partnership & Business Proposals", path: "/partnership/" },
        ])}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Partnership & Business Proposals" },
        ]}
        eyebrow="Partnerships & Proposals"
        title="Let's Build a Successful Business Partnership."
        description="Submit a partnership enquiry or request a tailored business proposal aligned to your operational scope, timeline, and service goals."
        image="/images/corporate/boardroom-commitment.webp"
        imageAlt="Illustrative photograph of corporate partners collaborating around a modern boardroom table"
        metaLabel="Routing Target"
        metaValue={siteConfig.contact.businessEmail}
      />

      <section className="bg-surface-light py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="space-y-6 lg:col-span-4">
              <div className="border border-navy bg-navy p-8 text-white">
                <Handshake className="h-6 w-6 text-bright-blue" aria-hidden="true" />
                <h2 className="mt-4 font-display text-xl font-bold">
                  Two Ways to Engage
                </h2>
                <ul className="mt-5 space-y-4 text-sm text-slate-300">
                  <li className="border-l-2 border-bright-blue pl-4">
                    <strong className="block text-white">Business Partnership</strong>
                    Strategic outsourcing alliances, domestic or international
                    engagement models, and referral discussions.
                  </li>
                  <li className="border-l-2 border-corporate-blue pl-4">
                    <strong className="block text-white">Request a Proposal</strong>
                    Detailed service scope, channel volumes, expected timeline,
                    and optional RFP/requirement document upload.
                  </li>
                </ul>
              </div>

              <div className="border border-border-subtle bg-white p-7 text-sm text-body">
                <div className="flex items-center gap-2.5 text-navy-primary">
                  <FileText className="h-4 w-4 text-corporate-blue" aria-hidden="true" />
                  <h3 className="font-display font-bold">Attachment Guidelines</h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed">
                  Supported formats: <strong>PDF, DOC, DOCX, XLS, XLSX</strong>{" "}
                  up to <strong>10 MB</strong>. Forms can be submitted with or
                  without an attachment. Uploaded files are not exposed publicly
                  and require private storage on the receiving endpoint.
                </p>

                <div className="mt-5 flex items-start gap-2.5 border-t border-border-subtle pt-4 text-xs">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-corporate-blue" aria-hidden="true" />
                  <p>
                    Prefer email? Reach our business desk directly at{" "}
                    <a
                      href={`mailto:${siteConfig.contact.businessEmail}`}
                      className="inline-flex items-center gap-1 font-semibold text-corporate-blue hover:underline"
                    >
                      <Mail className="h-3 w-3" aria-hidden="true" />
                      {siteConfig.contact.businessEmail}
                    </a>
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="border border-border-subtle bg-white p-10 text-sm text-body">
                    Loading enquiry form...
                  </div>
                }
              >
                <PartnershipProposalForm />
              </Suspense>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
