import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe2, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";
import {
  companyHighlights,
  coreValues,
  whyTrimbisFeatures,
} from "@/data/company";
import { buildPageMetadata } from "@/lib/seo";
import { HomeHero } from "@/components/home/HomeHero";
import { WorldNetworkMap } from "@/components/home/WorldNetworkMap";
import { FounderSection } from "@/components/about/FounderSection";
import { CtaBanner } from "@/components/shared/CtaBanner";
import {
  ParallaxFrame,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/MotionPrimitives";
import { FeatureIcon, ServiceIcon } from "@/components/shared/ServiceIcon";

export const metadata: Metadata = buildPageMetadata({
  title: siteConfig.seo.defaultTitle,
  description: siteConfig.seo.defaultDescription,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <HomeHero />

      {/* 2. Who We Are */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <div className="relative">
                <ParallaxFrame className="aspect-[16/10] w-full border border-border-subtle bg-surface-light">
                  <img
                    src="/images/about/corporate-team.webp"
                    alt="Illustrative photograph of corporate professionals collaborating around a conference table in a sunlit modern office"
                    className="h-full w-full object-cover"
                  />
                </ParallaxFrame>
                <div className="mt-5 grid grid-cols-2 gap-px border border-border-subtle bg-border-subtle sm:grid-cols-4 lg:grid-cols-2">
                  {companyHighlights.map((item) => (
                    <div key={item.label} className="bg-surface-light px-5 py-4">
                      <p className="font-display text-sm font-bold text-navy sm:text-[15px]">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-xs text-body">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
                Who We Are
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-heading sm:text-4xl lg:text-[2.65rem]">
                Empowering Businesses.
                <br />
                Connecting Markets.
                <br />
                Creating Growth.
              </h2>

              <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-body">
                <p>
                  Trimbis Technology is a business solutions company
                  specializing in Business Process Outsourcing (BPO), Customer
                  Experience Management, Sales Operations, and IT Services.
                </p>
                <p>
                  With over 15 years of industry experience, we bring extensive
                  knowledge, professional expertise, and a strong understanding
                  of domestic and international business operations.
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

              <div className="mt-9">
                <Link
                  href="/about/"
                  className="inline-flex items-center gap-2.5 rounded-sm bg-navy px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue"
                >
                  Discover Our Company
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Our Expertise — Six Integrated Service Cards */}
      <section className="border-y border-border-subtle bg-surface-light py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
                Our Expertise
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-heading sm:text-4xl lg:text-[2.75rem]">
                Comprehensive Solutions.
                <br />
                One Trusted Partner.
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-5 lg:pb-1">
              <p className="text-[15.5px] leading-relaxed text-body">
                We deliver integrated business solutions across voice,
                non-voice, sales, customer support, and technology operations.
              </p>
              <Link
                href="/services/"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-corporate-blue transition-colors hover:text-navy"
              >
                Explore All 6 Service Areas
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <StaggerContainer className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service) => (
              <StaggerItem key={service.slug} className="flex">
                <article className="group flex w-full flex-col border border-border-subtle bg-white transition-all duration-300 hover:-translate-y-1 hover:border-corporate-blue/40 hover:shadow-[0_20px_50px_rgba(7,27,51,0.08)]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#071B33]/55 via-transparent to-transparent"
                    />
                    <span className="absolute left-4 top-4 bg-navy/85 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-widest text-teal-accent backdrop-blur-sm">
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

                    <ul className="mt-5 space-y-1.5 border-t border-border-subtle/80 pt-4">
                      {service.capabilities.slice(0, 4).map((cap) => (
                        <li
                          key={cap}
                          className="flex items-center gap-2 text-[13px] text-slate-600"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1 w-1 shrink-0 rounded-full bg-teal-accent"
                          />
                          {cap}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6">
                      <Link
                        href={service.href}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors group-hover:text-corporate-blue"
                      >
                        Explore Service
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 4. Our Market Experience — Dark Navy Section */}
      <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24 lg:py-28">
        <div aria-hidden="true" className="bg-enterprise-grid absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-teal-accent">
                <span className="h-[1px] w-7 bg-teal-accent" aria-hidden="true" />
                Our Market Experience
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
                Connecting Domestic &amp; International Markets.
              </h2>

              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate-300">
                <p>
                  With over 15 years of industry experience, we understand the
                  dynamics of domestic and international business environments.
                </p>
                <p>
                  We recognize the importance of communication standards,
                  customer expectations, operational flexibility, and service
                  quality when working across different markets.
                </p>
                <p>
                  Our business approach is built around delivering adaptable
                  outsourcing solutions that align with diverse client
                  requirements.
                </p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div className="border-l-2 border-teal-accent bg-navy-muted/70 px-5 py-4">
                  <div className="flex items-center gap-2 text-teal-accent">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                      Domestic Market
                    </span>
                  </div>
                  <p className="mt-2 font-display text-sm font-semibold text-white">
                    India
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Business Operations and Customer Experience Solutions.
                  </p>
                </div>

                <div className="border-l-2 border-corporate-blue bg-navy-muted/70 px-5 py-4">
                  <div className="flex items-center gap-2 text-blue-300">
                    <Globe2 className="h-4 w-4" aria-hidden="true" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                      International Market
                    </span>
                  </div>
                  <p className="mt-2 font-display text-sm font-semibold text-white">
                    Global Engagement
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Global Business Engagement and Outsourcing Solutions.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href="/market-experience/"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-teal-accent transition-colors hover:text-white"
                >
                  Learn About Our Market Coverage
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-7">
              <div className="border border-white/10 bg-navy-deep/70 p-4 sm:p-6">
                <WorldNetworkMap />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[11px] tracking-wide text-slate-400">
                  <span>Domestic Operations — India</span>
                  <span>Illustrative Global Engagement Network</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Why Trimbis Technology? */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <Reveal>
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
                Why Trimbis Technology?
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-heading sm:text-4xl lg:text-[2.7rem]">
                Built on Experience.
                <br />
                Driven by Excellence.
              </h2>
            </Reveal>
          </div>

          <StaggerContainer className="mt-14 grid gap-x-8 gap-y-10 border-t border-border-subtle pt-12 md:grid-cols-2 lg:grid-cols-3">
            {whyTrimbisFeatures.map((feature, index) => (
              <StaggerItem key={feature.title}>
                <div className="flex flex-col">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-sm border border-border-subtle bg-surface-light text-corporate-blue">
                      <FeatureIcon name={feature.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-medium text-slate-400">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-heading">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-body">
                    {feature.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <Reveal delay={0.1} className="mt-12">
            <Link
              href="/why-trimbis/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-corporate-blue"
            >
              Why Organizations Choose Trimbis Technology
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 6. Our Mission & Vision */}
      <section className="border-t border-border-subtle bg-surface-light py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-2">
            <Reveal>
              <article className="group flex h-full flex-col overflow-hidden border border-border-subtle bg-white">
                <div className="aspect-[16/9] w-full overflow-hidden bg-navy">
                  <img
                    src="/images/corporate/mission-office.webp"
                    alt="Illustrative photograph of operations managers reviewing strategy plans in a bright office overlooking a business district"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-8 sm:p-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                    Our Mission
                  </p>
                  <p className="mt-4 font-display text-xl font-semibold leading-relaxed text-heading sm:text-[1.35rem]">
                    To empower businesses through reliable outsourcing and
                    technology solutions while delivering professional service
                    experiences, operational excellence, and sustainable value.
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.1}>
              <article className="group flex h-full flex-col overflow-hidden border border-navy bg-navy text-white">
                <div className="aspect-[16/9] w-full overflow-hidden bg-navy-deep">
                  <img
                    src="/images/corporate/vision-global.webp"
                    alt="Illustrative architectural photograph of a sunlit modern glass corporate atrium representing global vision"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-8 sm:p-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-accent">
                    Our Vision
                  </p>
                  <p className="mt-4 font-display text-xl font-semibold leading-relaxed text-white sm:text-[1.35rem]">
                    To establish Trimbis Technology as a trusted global
                    business solutions partner, recognized for service
                    excellence, innovation, and long-term client relationships.
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. Our Core Values */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-8 md:flex-row md:items-end">
            <div>
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
                Our Core Values
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
                Principles That Guide Our Work.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-body">
              Every customer interaction, backend workflow, and technology
              delivery is anchored in six enduring standards.
            </p>
          </div>

          <StaggerContainer className="mt-10 grid gap-px border border-border-subtle bg-border-subtle sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value) => (
              <StaggerItem key={value.title}>
                <div className="flex h-full flex-col bg-white p-7 transition-colors hover:bg-surface-light">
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

      {/* 8. Our Commitment */}
      <section className="border-t border-border-subtle bg-surface-light py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
                Our Commitment
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-heading sm:text-4xl">
                Your Business Goals.
                <br />
                Our Commitment.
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
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <ParallaxFrame className="aspect-[16/10] w-full border border-border-subtle bg-white">
                <img
                  src="/images/corporate/boardroom-commitment.webp"
                  alt="Illustrative photograph of business professionals collaborating in a modern executive boardroom"
                  className="h-full w-full object-cover"
                />
              </ParallaxFrame>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 9. Our Team */}
      <FounderSection
        id="team"
        eyebrow="Our Team"
        heading="Meet Our Leadership Team."
        description="Guided by a shared commitment to innovation, professional excellence, and sustainable growth at Trimbis Technology Private Limited."
        surface="white"
        showTeamLink
        members={siteConfig.teamMembers}
      />

      {/* 10. Final Call to Action */}
      <CtaBanner />
    </>
  );
}
