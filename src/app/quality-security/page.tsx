import type { Metadata } from "next";
import { Info } from "lucide-react";
import { qualitySecurityPrinciples } from "@/data/company";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { JsonLd } from "@/components/shared/JsonLd";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/MotionPrimitives";
import { FeatureIcon } from "@/components/shared/ServiceIcon";

export const metadata: Metadata = buildPageMetadata({
  title: "Quality Assurance & Data Security | Trimbis Technology",
  description:
    "Review Trimbis Technology Private Limited's quality monitoring, process management, confidentiality, and responsible data handling principles.",
  path: "/quality-security/",
  ogImage: "/images/services/back-office.webp",
});

export default function QualitySecurityPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Quality Assurance & Data Security", path: "/quality-security/" },
        ])}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Company", href: "/about/" },
          { label: "Quality & Data Security" },
        ]}
        eyebrow="Quality & Data Security"
        title="Quality in Every Process. Trust in Every Partnership."
        description="Operational principles centered on disciplined review, confidentiality, role-appropriate access, and continuous process improvement."
        image="/images/services/back-office.webp"
        imageAlt="Illustrative photograph of structured back-office operations emphasizing accuracy and discipline"
        ctaLabel="View Compliance Details"
        ctaHref="/compliance/"
        secondaryCtaLabel="Schedule a Consultation"
        secondaryCtaHref="/consultation/"
      />

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Reveal className="max-w-3xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
              <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
              Operational Principles
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              Proposed Governance &amp; Responsible Handling Standards.
            </h2>
            <div className="mt-6 flex items-start gap-3 border border-corporate-blue/25 bg-surface-light px-5 py-4 text-xs leading-relaxed text-slate-700">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-corporate-blue" aria-hidden="true" />
              <p>
                Trimbis Technology does not claim achieved ISO, SOC 2, GDPR, or
                HIPAA certifications on this page. The items below describe our
                operational objectives and client-specific governance principles
                designed to be finalized in written service agreements.
              </p>
            </div>
          </Reveal>

          <StaggerContainer className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {qualitySecurityPrinciples.map((item, idx) => (
              <StaggerItem key={item.title}>
                <div className="flex h-full flex-col border border-border-subtle bg-surface-light/60 p-7 transition-colors hover:border-corporate-blue/40 hover:bg-white">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-sm border border-border-subtle bg-white text-corporate-blue">
                      <FeatureIcon name={item.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-heading">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-body">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CtaBanner
        heading="Have Specific Security or Quality Requirements?"
        description="Share your operational and confidentiality expectations with our team so we can discuss a tailored delivery model."
        primaryLabel="Request a Proposal"
        primaryHref="/partnership/?type=proposal"
        secondaryLabel="Contact Our Team"
        secondaryHref="/contact/"
      />
    </>
  );
}
