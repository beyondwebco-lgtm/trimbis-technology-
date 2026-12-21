import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Globe2,
  MapPin,
  CheckCircle2,
  CalendarClock,
  Handshake,
  Building2,
  FileText,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";
import { industriesData } from "@/data/industries";
import { culturePillars } from "@/data/careers";
import { domesticCapabilities, internationalCapabilities } from "@/data/markets";
import {
  companyHighlights,
  coreValues,
  qualitySecurityPrinciples,
  whyTrimbisFeatures,
} from "@/data/company";
import { buildPageMetadata } from "@/lib/seo";
import { HomeHero } from "@/components/home/HomeHero";
import { GlobalPresenceMap } from "@/components/global/GlobalPresenceMap";
import { FounderSection } from "@/components/about/FounderSection";
import { CtaBanner } from "@/components/shared/CtaBanner";
import {
  ParallaxFrame,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/MotionPrimitives";
import {
  FeatureIcon,
  IndustryIcon,
  ServiceIcon,
} from "@/components/shared/ServiceIcon";

export const metadata: Metadata = buildPageMetadata({
  title: siteConfig.seo.defaultTitle,
  description: siteConfig.seo.defaultDescription,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      {/* 1. Premium Hero Banner */}
      <HomeHero />

      {/* 2. Company Introduction */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <ParallaxFrame className="aspect-[16/10] w-full border border-border-subtle bg-surface-light">
                <img
                  src="/images/about/corporate-team.webp"
                  alt="Illustrative photograph of corporate professionals collaborating around a modern office conference table"
                  className="h-full w-full object-cover"
                />
              </ParallaxFrame>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
                About Trimbis Technology
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-heading sm:text-4xl lg:text-[2.6rem]">
                Empowering Businesses.
                <br />
                Connecting Markets.
                <br />
                Creating Growth.
              </h2>

              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-body">
                <p>
                  Trimbis Technology Private Limited is a business solutions
                  company specializing in Business Process Outsourcing, Customer
                  Experience Management, Sales Operations and IT Services.
                </p>
                <p>
                  Backed by over 15 years of industry expertise, we bring
                  professional knowledge and a strong understanding of domestic
                  and international business operations.
                </p>
                <p>
                  Our approach focuses on delivering flexible, scalable and
                  quality-driven solutions that help organizations improve
                  operational efficiency, strengthen customer relationships and
                  achieve sustainable growth.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/about/"
                  className="inline-flex items-center gap-2.5 rounded-sm bg-navy-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue"
                >
                  Discover Our Company
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Key Business Strengths */}
      <section className="border-y border-border-subtle bg-surface-light py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 gap-px border border-border-subtle bg-border-subtle lg:grid-cols-4">
            {companyHighlights.map((item) => (
              <div key={item.label} className="bg-white px-6 py-7 text-center sm:text-left">
                <p className="font-display text-xl font-bold text-navy-primary sm:text-2xl">
                  {item.label}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.1em] text-body">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Services */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
                Our Services
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.12] tracking-tight text-heading sm:text-4xl lg:text-[2.7rem]">
                Comprehensive Solutions.
                <br />
                One Trusted Partner.
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-5 lg:justify-self-end">
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/partnership/?type=proposal"
                  className="inline-flex items-center gap-2 rounded-sm bg-corporate-blue px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue-dark"
                >
                  Request a Proposal
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services/"
                  className="inline-flex items-center gap-2 rounded-sm border border-border-subtle px-5 py-3 text-sm font-semibold text-heading transition-colors hover:border-corporate-blue hover:text-corporate-blue"
                >
                  All Services
                </Link>
              </div>
            </Reveal>
          </div>

          <StaggerContainer className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service) => (
              <StaggerItem key={service.slug} className="flex">
                <article className="group flex w-full flex-col border border-border-subtle bg-white transition-all duration-300 hover:-translate-y-1 hover:border-corporate-blue/45 hover:shadow-[0_20px_50px_rgba(7,27,51,0.08)]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 bg-navy/90 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-widest text-bright-blue">
                      SERVICE {service.number}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-border-subtle bg-surface-light text-corporate-blue transition-colors group-hover:border-corporate-blue group-hover:bg-corporate-blue group-hover:text-white">
                        <ServiceIcon icon={service.icon} className="h-5 w-5" />
                      </span>
                      <h3 className="font-display text-lg font-bold leading-snug text-heading">
                        {service.shortTitle}
                      </h3>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-body">
                      {service.shortDescription}
                    </p>
                    <div className="mt-auto pt-6">
                      <Link
                        href={service.href}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-navy-primary transition-colors group-hover:text-corporate-blue"
                      >
                        Explore Service
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. Industries We Serve */}
      <section className="border-y border-border-subtle bg-surface-light py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal className="max-w-2xl">
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
                Industries We Serve
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
                Relevant Expertise.
                <br />
                Solutions Across Industries.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <Link
                href="/industries/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-corporate-blue hover:text-navy"
              >
                Explore All 8 Industries
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <StaggerContainer className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {industriesData.map((industry) => (
              <StaggerItem key={industry.slug} className="flex">
                <Link
                  href={`/industries/#${industry.slug}`}
                  className="group flex h-full w-full flex-col border border-border-subtle bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-corporate-blue/40 hover:shadow-md"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-surface-light text-corporate-blue transition-colors group-hover:bg-corporate-blue group-hover:text-white">
                    <IndustryIcon icon={industry.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-heading group-hover:text-corporate-blue">
                    {industry.name}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-body">
                    {industry.summary}
                  </p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
          <p className="mt-6 text-[11.5px] text-slate-500">
            Industries reflect potential service applications aligned to our BPO
            and IT capabilities, not claims of named clients or regulated
            certifications.
          </p>
        </div>
      </section>

      {/* 6. Domestic & International Operations */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Reveal className="max-w-3xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
              <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
              Operations Coverage
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              Connecting Domestic &amp; International Markets.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col border border-border-subtle border-t-4 border-t-bright-blue bg-surface-light p-8 sm:p-10">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-corporate-blue" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-bold text-heading">
                    Domestic Operations
                  </h3>
                </div>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {domesticCapabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-heading">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bright-blue" aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex h-full flex-col border border-navy border-t-4 border-t-corporate-blue bg-navy p-8 text-white sm:p-10">
                <div className="flex items-center gap-3">
                  <Globe2 className="h-5 w-5 text-bright-blue" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-bold text-white">
                    International Operations
                  </h3>
                </div>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {internationalCapabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bright-blue" aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. Global Presence */}
      <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24 lg:py-28">
        <div aria-hidden="true" className="bg-enterprise-grid absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal className="max-w-2xl">
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-bright-blue">
                <span className="h-[1px] w-7 bg-bright-blue" aria-hidden="true" />
                Global Presence
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Connecting Businesses Across Borders.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <Link
                href="/partnership/?type=partnership"
                className="inline-flex items-center gap-2 rounded-sm bg-corporate-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue-dark"
              >
                Partner With Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <GlobalPresenceMap interactive />
          </Reveal>
        </div>
      </section>

      {/* 8. Why Choose Trimbis Technology */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <Reveal className="max-w-2xl">
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
                Why Choose Trimbis Technology
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
                Built on Experience.
                <br />
                Driven by Excellence.
              </h2>
            </Reveal>
            <Link
              href="/why-trimbis/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-corporate-blue hover:text-navy"
            >
              View All 11 Strengths
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyTrimbisFeatures.slice(0, 6).map((feature, idx) => (
              <StaggerItem key={feature.title}>
                <div className="flex h-full flex-col border border-border-subtle bg-surface-light/60 p-7 transition-colors hover:border-corporate-blue/40 hover:bg-white">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-border-subtle bg-white text-corporate-blue">
                      <FeatureIcon name={feature.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-heading">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">
                    {feature.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 9. Quality Assurance & Data Security */}
      <section className="border-y border-border-subtle bg-surface-light py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
                Quality &amp; Data Security
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
                Quality in Every Process.
                <br />
                Trust in Every Partnership.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-body">
                Our operational principles prioritize structured review,
                confidentiality, least-privilege access objectives, and
                responsible information handling aligned to client agreements.
              </p>
              <div className="mt-7">
                <Link
                  href="/quality-security/"
                  className="inline-flex items-center gap-2 rounded-sm bg-navy-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue"
                >
                  Review Quality &amp; Security
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                {qualitySecurityPrinciples.slice(0, 4).map((p) => (
                  <div key={p.title} className="border border-border-subtle bg-white p-6">
                    <FeatureIcon name={p.icon} className="h-5 w-5 text-corporate-blue" />
                    <h3 className="mt-3 font-display text-base font-bold text-heading">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-body">
                      {p.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10. Leadership Team */}
      <FounderSection
        id="team"
        eyebrow="Leadership Team"
        heading="Meet Our Leadership & Founding Team."
        description="Guided by a shared commitment to innovation, professional excellence, and sustainable growth at Trimbis Technology Private Limited."
        surface="white"
        showTeamLink
        members={siteConfig.teamMembers}
      />

      {/* 11. Mission, Vision & Core Values */}
      <section className="border-t border-border-subtle bg-surface-light py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col border border-border-subtle bg-white p-8 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                  Our Mission
                </p>
                <p className="mt-4 font-display text-xl font-semibold leading-relaxed text-heading">
                  To empower businesses through reliable, efficient and
                  quality-driven outsourcing and technology solutions while
                  delivering professional service experiences, operational
                  excellence and sustainable value.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex h-full flex-col border border-navy bg-navy p-8 text-white sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bright-blue">
                  Our Vision
                </p>
                <p className="mt-4 font-display text-xl font-semibold leading-relaxed text-white">
                  To establish Trimbis Technology as a trusted global business
                  solutions partner, recognized for service excellence,
                  innovation, international capabilities and long-term client
                  relationships.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-px border border-border-subtle bg-border-subtle sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((val) => (
              <div key={val.title} className="bg-white p-6">
                <FeatureIcon name={val.icon} className="h-5 w-5 text-corporate-blue" />
                <h3 className="mt-3 font-display text-sm font-bold text-heading">
                  {val.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-body">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Team Culture */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <ParallaxFrame className="aspect-[16/10] w-full border border-border-subtle">
                <img
                  src="/images/corporate/boardroom-commitment.webp"
                  alt="Illustrative photograph of professionals collaborating in a modern boardroom"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </ParallaxFrame>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6">
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
                Team Culture
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
                Building People. Building Possibilities.
              </h2>
              <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-heading">
                {culturePillars.slice(0, 6).map((pillar) => (
                  <div key={pillar.title} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-bright-blue" aria-hidden="true" />
                    <span>{pillar.title}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/culture/"
                  className="inline-flex items-center gap-2 rounded-sm bg-navy-primary px-6 py-3 text-sm font-semibold text-white hover:bg-corporate-blue"
                >
                  Explore Culture
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/careers/"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-corporate-blue hover:text-navy"
                >
                  Career Opportunities
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 13. Certifications & Corporate Identity */}
      <section className="border-y border-border-subtle bg-surface-light py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-6 border border-border-subtle bg-white p-8 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-navy-primary text-bright-blue">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-corporate-blue">
                  Corporate Identity &amp; Compliance
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-heading">
                  {siteConfig.legalName}
                </h2>
                <p className="mt-1 text-xs text-body">
                  CIN: <span className="font-mono font-semibold text-heading">{siteConfig.cin}</span>{" "}
                  &middot; Incorporated {siteConfig.incorporationDate} under the{" "}
                  {siteConfig.incorporatedUnder}
                </p>
              </div>
            </div>
            <Link
              href="/compliance/"
              className="inline-flex shrink-0 items-center gap-2 rounded-sm border border-border-subtle bg-surface-light px-5 py-3 text-xs font-semibold uppercase tracking-wider text-navy hover:border-corporate-blue hover:text-corporate-blue"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              View Compliance
            </Link>
          </div>
        </div>
      </section>

      {/* 14 & 15. Business Partnership CTA + Schedule a Consultation CTA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col justify-between border border-border-subtle bg-surface-light p-8 sm:p-10">
                <div>
                  <Handshake className="h-7 w-7 text-corporate-blue" aria-hidden="true" />
                  <h2 className="mt-5 font-display text-2xl font-bold text-heading sm:text-3xl">
                    Business Partnership &amp; Proposals
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-body">
                    Looking for a dependable outsourcing partner or a structured
                    project proposal with optional RFP document attachment?
                  </p>
                </div>
                <div className="mt-8">
                  <Link
                    href="/partnership/?type=proposal"
                    className="inline-flex items-center gap-2 rounded-sm bg-corporate-blue px-6 py-3.5 text-sm font-semibold text-white hover:bg-corporate-blue-dark"
                  >
                    Request a Proposal
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex h-full flex-col justify-between border border-navy bg-navy p-8 text-white sm:p-10">
                <div>
                  <CalendarClock className="h-7 w-7 text-bright-blue" aria-hidden="true" />
                  <h2 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
                    Schedule a Consultation
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Share your preferred date, time, and time zone. Our team
                    will coordinate and confirm your consultation request.
                  </p>
                </div>
                <div className="mt-8">
                  <Link
                    href="/consultation/"
                    className="inline-flex items-center gap-2 rounded-sm border border-bright-blue bg-bright-blue/15 px-6 py-3.5 text-sm font-semibold text-white hover:bg-bright-blue hover:text-navy"
                  >
                    Schedule a Consultation
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 16. Final Let's Connect Section */}
      <CtaBanner
        heading="Let's Connect. Let's Build Something Great Together."
        description="Looking for a reliable partner for your BPO, Customer Experience, Sales, or IT requirements? Reach out to start a conversation."
        primaryLabel="Let's Connect"
        primaryHref="/contact/"
        secondaryLabel="Request a Proposal"
        secondaryHref="/partnership/?type=proposal"
      />
    </>
  );
}
