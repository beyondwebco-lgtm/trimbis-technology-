import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Globe2 } from "lucide-react";
import { internationalTargetMarkets, indiaHub } from "@/data/markets";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { GlobalPresenceMap } from "@/components/global/GlobalPresenceMap";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { JsonLd } from "@/components/shared/JsonLd";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title: "Global Presence | Markets We Aim to Serve | Trimbis Technology",
  description:
    "Explore Trimbis Technology's India headquarters and the international markets we aim to serve including the US, UK, Canada, Australia, and Europe.",
  path: "/global-presence/",
  ogImage: "/images/corporate/market-hub.webp",
});

export default function GlobalPresencePage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Global Presence", path: "/global-presence/" },
        ])}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Global Presence" },
        ]}
        eyebrow="Global Presence"
        title="Connecting Businesses Across Borders."
        description="Anchored by our registered office in Indore, India, and structured to explore remote outsourcing partnerships across target international markets."
        image="/images/corporate/market-hub.webp"
        imageAlt="Illustrative photograph of an international collaboration meeting room"
        ctaLabel="Explore Global Partnership Opportunities"
        ctaHref="/partnership/?type=partnership"
        secondaryCtaLabel="Domestic & International Ops"
        secondaryCtaHref="/market-experience/"
        metaLabel="Registered Office"
        metaValue="Indore, India"
      />

      {/* Interactive Map Section */}
      <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24 lg:py-28">
        <div aria-hidden="true" className="bg-enterprise-grid absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Reveal className="mb-10 max-w-3xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-bright-blue">
              <span className="h-[1px] w-7 bg-bright-blue" aria-hidden="true" />
              International Markets We Aim to Serve
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Originating From India. Focused on Global Collaboration.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Select any target market below to review our intended engagement
              focus. Trimbis Technology maintains one physical registered office
              in Indore, Madhya Pradesh, India; no physical overseas offices are
              claimed.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <GlobalPresenceMap interactive />
          </Reveal>
        </div>
      </section>

      {/* Hub + Target Markets Grid */}
      <section className="bg-surface-light py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Reveal className="mb-10 border-l-4 border-bright-blue bg-white p-7 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-navy-primary text-bright-blue">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-corporate-blue">
                  Confirmed Physical Office Location
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-heading">
                  {indiaHub.label}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-body">
                  {indiaHub.description}
                </p>
              </div>
            </div>
          </Reveal>

          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {internationalTargetMarkets.map((market) => (
              <StaggerItem key={market.id}>
                <div className="flex h-full flex-col border border-border-subtle bg-white p-7">
                  <div className="flex items-center justify-between gap-2">
                    <Globe2 className="h-5 w-5 text-corporate-blue" aria-hidden="true" />
                    <span className="rounded-sm border border-corporate-blue/25 bg-surface-light px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider text-corporate-blue">
                      {market.label}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-heading">
                    {market.region}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">
                    {market.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <Reveal className="mt-12 text-center">
            <Link
              href="/partnership/?type=partnership"
              className="inline-flex items-center gap-2 rounded-sm bg-corporate-blue px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue-dark"
            >
              Explore Global Partnership Opportunities
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
