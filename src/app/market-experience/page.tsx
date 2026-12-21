import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe2, MapPin, CheckCircle2 } from "lucide-react";
import { marketPrinciples } from "@/data/company";
import { servicesData } from "@/data/services";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { WorldNetworkMap } from "@/components/home/WorldNetworkMap";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { JsonLd } from "@/components/shared/JsonLd";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title: "Market Experience | Domestic & International BPO | Trimbis Technology",
  description:
    "Explore Trimbis Technology's domestic India and international business engagement perspective built on 15+ years of industry experience.",
  path: "/market-experience/",
  ogImage: "/images/corporate/market-hub.webp",
});

export default function MarketExperiencePage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Market Experience", path: "/market-experience/" },
        ])}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Market Experience" },
        ]}
        eyebrow="Market Experience"
        title="Connecting Domestic & International Markets."
        description="Informed by over 15 years of industry experience, we structure adaptable outsourcing solutions calibrated to diverse business environments and customer expectations."
        image="/images/corporate/market-hub.webp"
        imageAlt="Illustrative photograph of international business professionals collaborating around a circular conference room table"
        metaLabel="Market Coverage"
        metaValue="Domestic India & Global"
      />

      {/* Domestic & International Comparison */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Reveal className="max-w-3xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
              <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
              Market Perspective
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-heading sm:text-4xl">
              Built for Adaptable, Cross-Market Business Engagement.
            </h2>
            <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-body">
              <p>
                With over 15 years of industry experience, we understand the
                dynamics of domestic and international business environments.
              </p>
              <p>
                We recognize the importance of communication standards,
                customer expectations, operational flexibility, and service
                quality when working across different markets. Our business
                approach is built around delivering adaptable outsourcing
                solutions that align with diverse client requirements.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <Reveal>
              <div
                id="domestic"
                className="scroll-mt-24 flex h-full flex-col border border-border-subtle border-t-4 border-t-teal-accent bg-surface-light p-8 sm:p-10"
              >
                <div className="flex items-center gap-3 text-navy">
                  <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-white text-teal-accent border border-border-subtle">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-corporate-blue">
                      Domestic Market
                    </p>
                    <h3 className="font-display text-2xl font-bold text-heading">
                      India
                    </h3>
                  </div>
                </div>
                <p className="mt-5 text-[15px] leading-relaxed text-body">
                  India — Business Operations and Customer Experience Solutions.
                </p>
                <ul className="mt-6 space-y-3 border-t border-border-subtle pt-6">
                  {[
                    "Customer support operations across voice, chat, and email",
                    "Domestic sales engagement, lead generation, and follow-up",
                    "Structured back-office, data, and order processing support",
                    "Website, software, and digital business solutions",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-heading"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div
                id="international"
                className="scroll-mt-24 flex h-full flex-col border border-navy border-t-4 border-t-corporate-blue bg-navy p-8 text-white sm:p-10"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-navy-muted text-teal-accent">
                    <Globe2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-accent">
                      International Market
                    </p>
                    <h3 className="font-display text-2xl font-bold text-white">
                      Global Business Engagement
                    </h3>
                  </div>
                </div>
                <p className="mt-5 text-[15px] leading-relaxed text-slate-300">
                  Global Business Engagement and Outsourcing Solutions designed
                  to align with varied communication standards and service
                  expectations.
                </p>
                <ul className="mt-6 space-y-3 border-t border-white/15 pt-6">
                  {[
                    "Process discipline aligned to international service standards",
                    "Multichannel written and voice customer communication",
                    "Flexible engagement structures tailored to client workflows",
                    "Reliable non-voice backend and digital technology execution",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Dark Map Showcase */}
      <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24">
        <div aria-hidden="true" className="bg-enterprise-grid absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-accent">
                Network Representation
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Operations Anchored in India. Ready for Global Engagement.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-slate-400">
              Registered office located in Indore, Madhya Pradesh, India.
              Illustrative map depicts conceptual global engagement readiness
              and does not represent physical international offices.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-white/10 bg-navy-deep/75 p-4 sm:p-8">
              <WorldNetworkMap />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Four Cross-Market Principles */}
      <section className="bg-surface-light py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
              <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
              Operational Standards
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              What Defines Cross-Market Readiness.
            </h2>
          </Reveal>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {marketPrinciples.map((principle, idx) => (
              <StaggerItem key={principle.title}>
                <div className="flex h-full flex-col border border-border-subtle bg-white p-7">
                  <span className="font-mono text-xs font-semibold text-corporate-blue">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-heading">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-body">
                    {principle.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <Reveal delay={0.12} className="mt-14 border-t border-border-subtle pt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Integrated Services Supporting Domestic &amp; International Clients
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {servicesData.map((s) => (
                <Link
                  key={s.slug}
                  href={s.href}
                  className="inline-flex items-center gap-2 rounded-sm border border-border-subtle bg-white px-4 py-2.5 text-sm font-medium text-heading transition-colors hover:border-corporate-blue hover:text-corporate-blue"
                >
                  {s.shortTitle}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
