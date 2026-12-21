import type { Metadata } from "next";
import { Building2, Calendar, FileText, MapPin, Shield } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { CredentialAccordion } from "@/components/compliance/CredentialAccordion";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { JsonLd } from "@/components/shared/JsonLd";
import { Reveal } from "@/components/shared/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title: "Certifications & Compliance | Trimbis Technology Private Limited",
  description:
    "Verified corporate registration identity, CIN, registered office details, and transparent compliance roadmap for Trimbis Technology Private Limited.",
  path: "/compliance/",
  ogImage: "/images/corporate/about-hero.webp",
});

const identityRows = [
  { icon: Building2, label: "Legal Company Name", value: siteConfig.legalName },
  { icon: Calendar, label: "Date of Incorporation", value: siteConfig.incorporationDate },
  { icon: FileText, label: "Corporate Identity Number (CIN)", value: siteConfig.cin, mono: true },
  { icon: Shield, label: "Company Structure", value: siteConfig.companyType },
  { icon: Shield, label: "Incorporated Under", value: siteConfig.incorporatedUnder },
  { icon: MapPin, label: "Registered Office", value: siteConfig.registeredOffice.singleLine },
];

export default function CompliancePage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Company", path: "/about/" },
          { name: "Certifications & Compliance", path: "/compliance/" },
        ])}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Company", href: "/about/" },
          { label: "Certifications & Compliance" },
        ]}
        eyebrow="Certifications & Compliance"
        title="Corporate Identity. Transparency & Professional Commitment."
        description="Verified statutory incorporation details alongside reserved sections for future verified registrations, licences, and third-party certifications."
        image="/images/corporate/about-hero.webp"
        imageAlt="Illustrative architectural photograph of a modern corporate lobby and glass corridor"
        metaLabel="CIN"
        metaValue={siteConfig.cin}
      />

      {/* Verified Statutory Table */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Reveal className="max-w-3xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
              <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
              Verified Corporate Identity
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              Statutory Incorporation Details
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <div className="overflow-hidden border border-border-subtle bg-white">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">
                  Statutory identity details for {siteConfig.legalName}
                </caption>
                <tbody>
                  {identityRows.map((row, idx) => {
                    const Icon = row.icon;
                    return (
                      <tr
                        key={row.label}
                        className={
                          idx !== identityRows.length - 1 ? "border-b border-border-subtle" : ""
                        }
                      >
                        <th
                          scope="row"
                          className="block w-full bg-surface-light/70 px-6 pb-1.5 pt-4 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600 sm:table-cell sm:w-[36%] sm:py-5 sm:align-top"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <Icon className="h-4 w-4 shrink-0 text-corporate-blue" aria-hidden="true" />
                            {row.label}
                          </span>
                        </th>
                        <td
                          className={`block px-6 pb-4 pt-1 text-[15px] leading-relaxed text-heading sm:table-cell sm:py-5 ${
                            row.mono ? "font-mono font-semibold tracking-wide" : "font-medium"
                          }`}
                        >
                          {row.value}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              PAN, TAN, and unredacted incorporation certificates are
              intentionally excluded from public display. Company incorporation
              does not constitute government endorsement of individual services.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Expandable Future Credentials */}
      <section className="border-t border-border-subtle bg-surface-light py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
          <Reveal className="mb-10 max-w-3xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
              <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
              Compliance Registry
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              Additional Registrations &amp; Certifications
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-body">
              Credentials are published here only after official issuance and
              verification.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <CredentialAccordion />
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
