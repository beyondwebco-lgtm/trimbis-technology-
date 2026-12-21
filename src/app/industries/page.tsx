import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { industriesData } from "@/data/industries";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { JsonLd } from "@/components/shared/JsonLd";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/MotionPrimitives";
import { IndustryIcon } from "@/components/shared/ServiceIcon";

export const metadata: Metadata = buildPageMetadata({
  title: "Industries We Serve | BPO & IT Solutions | Trimbis Technology",
  description:
    "Explore potential industry applications for Trimbis Technology's BPO, customer support, sales outsourcing, back-office, and IT solutions across 8 sectors.",
  path: "/industries/",
  ogImage: "/images/services/services-overview-hero.webp",
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Industries We Serve", path: "/industries/" },
        ])}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industries We Serve" },
        ]}
        eyebrow="Industries We Serve"
        title="Relevant Expertise. Solutions Across Industries."
        description="Adaptable BPO, customer experience, sales operations, back-office, and IT workflows structured around diverse sector requirements."
        image="/images/services/services-overview-hero.webp"
        imageAlt="Illustrative photograph of a modern glass-walled enterprise operations floor"
        ctaLabel="Request a Proposal"
        ctaHref="/partnership/?type=proposal"
        secondaryCtaLabel="Explore Services"
        secondaryCtaHref="/services/"
        metaLabel="Sector Applications"
        metaValue="8 Key Industries"
      />

      <section className="bg-surface-light py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mb-12 flex items-start gap-3 border border-corporate-blue/25 bg-white px-5 py-4 text-xs leading-relaxed text-slate-600">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-corporate-blue" aria-hidden="true" />
            <p>
              The sectors below illustrate potential industry applications
              aligned to Trimbis Technology&apos;s service capabilities. They do
              not represent named clients, completed case studies, or regulated
              compliance certifications.
            </p>
          </div>

          <StaggerContainer className="grid gap-8 md:grid-cols-2">
            {industriesData.map((industry) => (
              <StaggerItem key={industry.slug} className="flex">
                <article
                  id={industry.slug}
                  className="group flex h-full w-full flex-col overflow-hidden border border-border-subtle bg-white transition-all duration-300 hover:-translate-y-1 hover:border-corporate-blue/40 hover:shadow-[0_20px_48px_rgba(7,27,51,0.08)]"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy">
                    <img
                      src={industry.image}
                      alt={industry.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 bg-navy/90 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-widest text-bright-blue">
                      SECTOR {industry.number}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-7 sm:p-8">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-border-subtle bg-surface-light text-corporate-blue transition-colors group-hover:border-corporate-blue group-hover:bg-corporate-blue group-hover:text-white">
                        <IndustryIcon icon={industry.icon} className="h-5 w-5" />
                      </span>
                      <h2 className="font-display text-xl font-bold leading-snug text-heading">
                        {industry.name}
                      </h2>
                    </div>

                    <p className="mt-4 text-[15px] leading-relaxed text-body">
                      {industry.summary}
                    </p>

                    <ul className="mt-5 flex-1 space-y-2 border-t border-border-subtle pt-5">
                      {industry.applications.map((app) => (
                        <li
                          key={app}
                          className="flex items-start gap-2.5 text-sm text-heading"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-bright-blue"
                            aria-hidden="true"
                          />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-2">
                      <Link
                        href="/partnership/?type=proposal"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-navy-primary transition-colors group-hover:text-corporate-blue"
                      >
                        Discuss Industry Requirements
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <Reveal className="mt-14 text-center">
            <Link
              href="/services/"
              className="inline-flex items-center gap-2 rounded-sm border border-navy-primary px-6 py-3.5 text-sm font-semibold text-navy-primary transition-colors hover:bg-navy-primary hover:text-white"
            >
              Explore Our 6 Service Areas
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        heading="Tailored Support for Your Industry."
        description="Request a business proposal or schedule a consultation to explore workflows suited to your operational environment."
        primaryLabel="Request a Proposal"
        primaryHref="/partnership/?type=proposal"
        secondaryLabel="Schedule a Consultation"
        secondaryHref="/consultation/"
      />
    </>
  );
}
