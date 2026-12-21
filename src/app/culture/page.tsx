import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { culturePillars } from "@/data/careers";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { OrgStructurePlaceholder } from "@/components/culture/OrgStructurePlaceholder";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { JsonLd } from "@/components/shared/JsonLd";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/MotionPrimitives";
import { FeatureIcon } from "@/components/shared/ServiceIcon";

export const metadata: Metadata = buildPageMetadata({
  title: "Team Culture | Building People & Possibilities | Trimbis Technology",
  description:
    "Discover the workplace culture, collaboration principles, learning mindset, and accountability standards at Trimbis Technology Private Limited.",
  path: "/culture/",
  ogImage: "/images/about/corporate-team.webp",
});

export default function CulturePage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Company", path: "/about/" },
          { name: "Team Culture", path: "/culture/" },
        ])}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Company", href: "/about/" },
          { label: "Team Culture" },
        ]}
        eyebrow="Team Culture"
        title="Building People. Building Possibilities."
        description="A collaborative, respectful workplace centered on learning, accountability, innovation, and long-term professional growth."
        image="/images/about/corporate-team.webp"
        imageAlt="Illustrative photograph of colleagues collaborating around a sunlit corporate conference table"
        ctaLabel="Explore Career Opportunities"
        ctaHref="/careers/"
        secondaryCtaLabel="Meet the Team"
        secondaryCtaHref="/team/"
      />

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Reveal className="max-w-3xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
              <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
              Culture Pillars
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              How Our People Work, Learn &amp; Grow Together.
            </h2>
            <p className="mt-4 text-xs text-slate-500">
              Note: Workplace photographs on this page are illustrative of
              modern corporate environments and do not represent actual company
              premises or staff.
            </p>
          </Reveal>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {culturePillars.map((pillar) => (
              <StaggerItem key={pillar.title}>
                <div className="flex h-full flex-col border border-border-subtle bg-surface-light/60 p-7 transition-colors hover:border-corporate-blue/40 hover:bg-white">
                  <FeatureIcon name={pillar.icon} className="h-5 w-5 text-corporate-blue" />
                  <h3 className="mt-4 font-display text-lg font-bold text-heading">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">
                    {pillar.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <Reveal delay={0.1} className="mt-16">
            <OrgStructurePlaceholder />
          </Reveal>

          <Reveal className="mt-12 text-center">
            <Link
              href="/careers/"
              className="inline-flex items-center gap-2 rounded-sm bg-corporate-blue px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue-dark"
            >
              Explore Career Opportunities
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
