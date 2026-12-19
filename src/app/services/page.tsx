import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { servicesData } from "@/data/services";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { JsonLd } from "@/components/shared/JsonLd";
import { Reveal } from "@/components/shared/MotionPrimitives";
import { ServiceIcon } from "@/components/shared/ServiceIcon";

export const metadata: Metadata = buildPageMetadata({
  title: "All Services | BPO, Customer Support, Sales & IT | Trimbis Technology",
  description:
    "Explore Trimbis Technology's six integrated service lines: Voice Process, Chat Process, Email Process, Sales Process, Back-Office & Non-Voice, and IT & Digital Solutions.",
  path: "/services/",
  ogImage: "/images/services/services-overview-hero.webp",
});

export default function ServicesOverviewPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services/" },
        ])}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
        eyebrow="Our Services"
        title="Comprehensive Solutions. One Trusted Partner."
        description="Integrated BPO, customer experience management, sales operations, back-office processing, and IT & digital solutions structured around your operational goals."
        image="/images/services/services-overview-hero.webp"
        imageAlt="Illustrative architectural photograph of a modern corporate glass corridor and workspace interior"
        metaLabel="Service Portfolio"
        metaValue="6 Integrated Areas"
      />

      {/* Quick Anchor Index Strip */}
      <nav
        aria-label="Service quick jump"
        className="border-b border-border-subtle bg-white"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-6 py-4 sm:px-8 lg:px-12">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            Jump to:
          </span>
          {servicesData.map((service) => (
            <a
              key={service.slug}
              href={`#${service.slug}`}
              className="text-xs font-semibold text-navy transition-colors hover:text-corporate-blue"
            >
              {service.number}. {service.shortTitle.replace(" Solutions", "")}
            </a>
          ))}
        </div>
      </nav>

      {/* Alternating Editorial Service Showcases */}
      <section className="bg-surface-light py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl space-y-16 px-6 sm:px-8 lg:space-y-24 lg:px-12">
          {servicesData.map((service, index) => {
            const reverse = index % 2 === 1;
            return (
              <Reveal key={service.slug}>
                <article
                  id={service.slug}
                  className="scroll-mt-28 grid items-center gap-10 border border-border-subtle bg-white p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-12"
                >
                  <div
                    className={`lg:col-span-6 ${
                      reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute left-4 top-4 bg-navy/90 px-3 py-1 font-mono text-[11px] font-semibold tracking-widest text-teal-accent">
                        SERVICE {service.number}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-border-subtle bg-surface-light text-corporate-blue">
                        <ServiceIcon icon={service.icon} className="h-5 w-5" />
                      </span>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                        Service {service.number}
                      </p>
                    </div>

                    <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">
                      {service.title}
                    </h2>

                    <p className="mt-4 text-[15.5px] leading-relaxed text-body">
                      {service.shortDescription}
                    </p>

                    <ul className="mt-6 grid gap-2.5 border-t border-border-subtle pt-5 sm:grid-cols-2">
                      {service.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2 text-[13.5px] text-heading"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-teal-accent"
                            aria-hidden="true"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <Link
                        href={service.href}
                        className="inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue"
                      >
                        Explore {service.shortTitle.replace(" Solutions", "")}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        href="/contact/"
                        className="text-sm font-semibold text-corporate-blue hover:text-navy"
                      >
                        Enquire Now
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
