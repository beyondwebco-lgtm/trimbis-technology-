import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { FounderSection } from "@/components/about/FounderSection";
import { CeoMessageDraft } from "@/components/leadership/CeoMessageDraft";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { JsonLd } from "@/components/shared/JsonLd";
import { Reveal } from "@/components/shared/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title: "Leadership Team | Founders | Trimbis Technology Private Limited",
  description:
    "Meet the founding leadership of Trimbis Technology Private Limited — Shilpa Gupta, Anant Gupta, and Devanshi Gupta — driving vision, innovation, and service excellence.",
  path: "/leadership/",
  ogImage: "/images/corporate/why-trimbis-hero.webp",
});

export default function LeadershipPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Leadership Team", path: "/leadership/" },
        ])}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Company", href: "/about/" },
          { label: "Leadership Team" },
        ]}
        eyebrow="Leadership Team"
        title="Leadership Built on Vision & Excellence."
        description="Committed to building a trusted business solutions company through professionalism, transparency, innovation, and long-term client partnerships."
        image="/images/corporate/why-trimbis-hero.webp"
        imageAlt="Illustrative photograph of corporate leadership collaborating in a modern boardroom"
        metaLabel="Founding Team"
        metaValue="3 Founders"
      />

      <FounderSection
        id="founders"
        eyebrow="Founding Leadership"
        heading="Meet Our Founders"
        description="The founding team at Trimbis Technology shares a commitment to innovation, professional excellence and sustainable business growth. Together, they are focused on building a trusted business solutions company that delivers meaningful value to its clients."
        surface="white"
        members={siteConfig.founders}
      />

      {/* Unpublished Draft CEO's Message — renders null until formally approved */}
      <CeoMessageDraft />

      {/* Link to Full Executive Team */}
      <section className="border-t border-border-subtle bg-surface-light py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 border border-border-subtle bg-white p-8 sm:flex-row sm:items-center sm:p-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                  Executive &amp; Operational Team
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-heading">
                  Explore the Complete Leadership Roster
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-body">
                  View all 7 confirmed leadership team members and portraits in
                  our dedicated Team directory.
                </p>
              </div>
              <Link
                href="/team/"
                className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-navy-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue"
              >
                View Full Team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        heading="Partner With Our Leadership Team."
        description="Connect directly to discuss business partnerships, outsourcing requirements, or strategic proposals."
        primaryLabel="Partner With Us"
        primaryHref="/partnership/?type=partnership"
        secondaryLabel="Schedule a Consultation"
        secondaryHref="/consultation/"
      />
    </>
  );
}
