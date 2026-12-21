import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Calendar, FileText, MapPin, Shield } from "lucide-react";
import { siteConfig } from "@/config/site";
import { coreValues } from "@/data/company";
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
import { FounderSection } from "@/components/about/FounderSection";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us | Trimbis Technology Private Limited",
  description:
    "Learn about Trimbis Technology Private Limited — combining 15+ years of BPO, customer experience and IT industry expertise with formal corporate governance.",
  path: "/about/",
  ogImage: "/images/corporate/about-hero.webp",
});

const corporateRows = [
  {
    icon: Building2,
    label: "Legal Company Name",
    value: siteConfig.legalName,
  },
  {
    icon: Calendar,
    label: "Date of Incorporation",
    value: siteConfig.incorporationDate,
  },
  {
    icon: FileText,
    label: "Corporate Identity Number",
    value: siteConfig.cin,
    mono: true,
  },
  {
    icon: Shield,
    label: "Company Structure",
    value: siteConfig.companyType,
  },
  {
    icon: Shield,
    label: "Incorporated Under",
    value: siteConfig.incorporatedUnder,
  },
  {
    icon: MapPin,
    label: "Registered Office",
    value: siteConfig.registeredOffice.singleLine,
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about/" },
        ])}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
        eyebrow="About Trimbis Technology"
        title="Experience-Led Operations. Modern Corporate Foundation."
        description="Combining over 15 years of industry expertise in BPO, customer experience, sales operations, and IT services under a formally registered Private Limited Company."
        image="/images/corporate/about-hero.webp"
        imageAlt="Illustrative architectural photograph of a modern corporate lobby and glass corridor"
        metaLabel="Legal Entity"
        metaValue={`Incorporated ${siteConfig.incorporationDate}`}
      />

      {/* Company Overview & Distinction */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
                Company Overview
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-heading sm:text-4xl">
                Empowering Businesses. Connecting Markets. Creating Growth.
              </h2>

              <div className="mt-6 space-y-5 text-[15.5px] leading-relaxed text-body">
                <p>
                  Trimbis Technology is a business solutions company
                  specializing in Business Process Outsourcing (BPO), Customer
                  Experience Management, Sales Operations, and IT Services.
                </p>
                <p>
                  While {siteConfig.legalName} was formally incorporated on{" "}
                  <strong className="font-semibold text-heading">
                    {siteConfig.incorporationDate}
                  </strong>
                  , our leadership and operational foundation draw upon{" "}
                  <strong className="font-semibold text-heading">
                    over 15 years of industry experience
                  </strong>{" "}
                  across domestic India and international business environments.
                </p>
                <p>
                  We understand that every business has unique operational
                  requirements. Our approach focuses on delivering flexible,
                  scalable, and quality-driven solutions that help
                  organizations optimize their operations, strengthen customer
                  relationships, and achieve sustainable business growth.
                </p>
                <p>
                  From customer engagement to business process management and
                  technology solutions, we are committed to becoming a reliable
                  long-term business partner.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="overflow-hidden border border-border-subtle bg-surface-light">
                <img
                  src="/images/about/corporate-team.webp"
                  alt="Illustrative photograph of business professionals collaborating around a modern office conference table"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="grid grid-cols-2 divide-x divide-border-subtle border-t border-border-subtle bg-white">
                  <div className="p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-corporate-blue">
                      Industry Expertise
                    </p>
                    <p className="mt-2 font-display text-2xl font-bold text-navy">
                      15+ Years
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-body">
                      Operational &amp; domain knowledge across BPO &amp; IT.
                    </p>
                  </div>
                  <div className="p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-corporate-blue">
                      Incorporation
                    </p>
                    <p className="mt-2 font-display text-xl font-bold text-navy">
                      3 Dec 2026
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-body">
                      Registered under the {siteConfig.incorporatedUnder}.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Founders & Leadership Section */}
      <FounderSection />

      {/* Mission & Vision Split */}
      <section
        id="mission-vision"
        className="scroll-mt-24 border-y border-border-subtle bg-surface-light py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col border border-border-subtle bg-white">
                <img
                  src="/images/corporate/mission-office.webp"
                  alt="Illustrative photograph of managers reviewing operational plans beside a glass window"
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-8 sm:p-10">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                    Our Mission
                  </h2>
                  <p className="mt-4 font-display text-xl font-semibold leading-relaxed text-heading">
                    To empower businesses through reliable outsourcing and
                    technology solutions while delivering professional service
                    experiences, operational excellence, and sustainable value.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex h-full flex-col border border-navy bg-navy text-white">
                <img
                  src="/images/corporate/vision-global.webp"
                  alt="Illustrative architectural photograph of a bright corporate atrium looking out over a skyline"
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-8 sm:p-10">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-accent">
                    Our Vision
                  </h2>
                  <p className="mt-4 font-display text-xl font-semibold leading-relaxed text-white">
                    To establish Trimbis Technology as a trusted global
                    business solutions partner, recognized for service
                    excellence, innovation, and long-term client relationships.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
              <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
              Core Values
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              Values Embedded in Every Engagement.
            </h2>
          </Reveal>

          <StaggerContainer className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((val) => (
              <StaggerItem key={val.title}>
                <div className="border-t-2 border-border-subtle pt-6 transition-colors hover:border-corporate-blue">
                  <FeatureIcon name={val.icon} className="h-5 w-5 text-corporate-blue" />
                  <h3 className="mt-4 font-display text-lg font-bold text-heading">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">
                    {val.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Corporate Identity Table */}
      <section
        id="corporate-identity"
        className="border-t border-border-subtle bg-surface-light py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
                Statutory Details
              </p>
              <h2 className="mt-5 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
                Corporate Identity
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-body">
                Official registration details for {siteConfig.legalName},
                incorporated under the {siteConfig.incorporatedUnder}.
              </p>
              <div className="mt-8">
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-corporate-blue hover:text-navy"
                >
                  Get in Touch With Our Team
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-8">
              <div className="overflow-hidden border border-border-subtle bg-white">
                <table className="w-full border-collapse text-left">
                  <caption className="sr-only">
                    Corporate Identity Information for {siteConfig.legalName}
                  </caption>
                  <tbody>
                    {corporateRows.map((row, idx) => {
                      const Icon = row.icon;
                      return (
                        <tr
                          key={row.label}
                          className={
                            idx !== corporateRows.length - 1
                              ? "border-b border-border-subtle"
                              : ""
                          }
                        >
                          <th
                            scope="row"
                            className="w-full block bg-surface-light/60 px-6 pb-1.5 pt-4 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600 sm:table-cell sm:w-[38%] sm:py-5 sm:align-top"
                          >
                            <span className="inline-flex items-center gap-2.5">
                              <Icon
                                className="h-4 w-4 shrink-0 text-corporate-blue"
                                aria-hidden="true"
                              />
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
                Corporate registration details are published purely for
                transparency and verification purposes and do not imply
                endorsement or approval of individual commercial services by any
                government authority.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
