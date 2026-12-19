import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { coreValues, whyTrimbisFeatures } from "@/data/company";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { JsonLd } from "@/components/shared/JsonLd";
import {
  ParallaxFrame,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/MotionPrimitives";
import { FeatureIcon } from "@/components/shared/ServiceIcon";

export const metadata: Metadata = buildPageMetadata({
  title: "Why Trimbis Technology | Experience, Quality & Integrated BPO",
  description:
    "Discover why businesses choose Trimbis Technology Private Limited — 15+ years of industry experience, integrated services, quality focus and scalable operations.",
  path: "/why-trimbis/",
  ogImage: "/images/corporate/why-trimbis-hero.webp",
});

export default function WhyTrimbisPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Why Trimbis Technology", path: "/why-trimbis/" },
        ])}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Why Trimbis Technology" },
        ]}
        eyebrow="Why Trimbis Technology"
        title="Built on Experience. Driven by Excellence."
        description="A practical, partnership-first approach to business process outsourcing, customer experience management, sales operations, and IT solutions."
        image="/images/corporate/why-trimbis-hero.webp"
        imageAlt="Illustrative photograph of senior business executives reviewing reports and operational strategy in a glass boardroom"
        ctaLabel="Explore Our Services"
        ctaHref="/services/"
        secondaryCtaLabel="Let's Connect"
        secondaryCtaHref="/contact/"
      />

      {/* Editorial 6 Differentiators List */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
              <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
              Key Advantages
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-heading sm:text-4xl">
              Six Pillars of Dependable Outsourcing Delivery.
            </h2>
          </Reveal>

          <div className="mt-14 divide-y divide-border-subtle border-y border-border-subtle">
            {whyTrimbisFeatures.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.04}>
                <div className="grid items-start gap-6 py-9 md:grid-cols-12 md:items-center md:py-10">
                  <div className="flex items-center gap-4 md:col-span-5">
                    <span className="font-mono text-sm font-semibold text-slate-400">
                      0{index + 1}
                    </span>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-border-subtle bg-surface-light text-corporate-blue">
                      <FeatureIcon name={feature.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-heading">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-[15.5px] leading-relaxed text-body md:col-span-7">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Commitment Band */}
      <section className="border-b border-border-subtle bg-surface-light py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <ParallaxFrame className="aspect-[16/10] w-full border border-border-subtle bg-white">
                <img
                  src="/images/corporate/boardroom-commitment.webp"
                  alt="Illustrative photograph of corporate professionals collaborating in a modern boardroom"
                  className="h-full w-full object-cover"
                />
              </ParallaxFrame>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
                Our Commitment
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-heading sm:text-4xl">
                Your Business Goals. Our Commitment.
              </h2>
              <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-body">
                <p>
                  At Trimbis Technology, we believe successful partnerships are
                  built on trust, consistency, and performance.
                </p>
                <p>
                  We are committed to understanding our clients&apos; objectives,
                  delivering dependable business solutions, and continuously
                  improving the way we serve.
                </p>
                <p>
                  Our goal is not just to provide services, but to become a
                  valuable extension of the businesses we support.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/about/#corporate-identity"
                  className="inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue"
                >
                  View Corporate Identity
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Reveal className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
              Our Core Values
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              How We Work Every Day.
            </h2>
          </Reveal>

          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value) => (
              <StaggerItem key={value.title}>
                <div className="flex h-full flex-col border border-border-subtle bg-surface-light/60 p-7">
                  <FeatureIcon
                    name={value.icon}
                    className="h-5 w-5 text-corporate-blue"
                  />
                  <h3 className="mt-4 font-display text-base font-bold text-heading">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">
                    {value.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
