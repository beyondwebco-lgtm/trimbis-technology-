import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Target } from "lucide-react";
import {
  getRelatedServices,
  type ServiceItem,
} from "@/data/services";
import { getBreadcrumbSchema, getServiceSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { JsonLd } from "@/components/shared/JsonLd";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/MotionPrimitives";
import { ServiceIcon } from "@/components/shared/ServiceIcon";

export type ServiceLayoutVariant = "editorial" | "split-matrix" | "spotlight";

interface ServiceDetailTemplateProps {
  service: ServiceItem;
  variant?: ServiceLayoutVariant;
}

export function ServiceDetailTemplate({
  service,
  variant = "editorial",
}: ServiceDetailTemplateProps) {
  const related = getRelatedServices(service.relatedSlugs);

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services/" },
          { name: service.title, path: service.href },
        ])}
      />
      <JsonLd
        data={getServiceSchema({
          title: service.title,
          description: service.seoDescription,
          path: service.href,
          capabilities: service.capabilities,
        })}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/" },
          { label: service.shortTitle },
        ]}
        eyebrow={`Service ${service.number}`}
        title={service.title}
        description={service.tagline}
        image={service.image}
        imageAlt={service.imageAlt}
        ctaLabel="Request a Proposal"
        ctaHref="/partnership/?type=proposal"
        secondaryCtaLabel="Schedule a Consultation"
        secondaryCtaHref="/consultation/"
        metaLabel="Capabilities"
        metaValue={`${service.capabilities.length} Core Areas`}
      />

      {/* Introduction & Capabilities — Varied per layout variant */}
      {variant === "editorial" && (
        <section className="bg-white py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-6">
                <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                  <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
                  Service Overview
                </p>
                <h2 className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-heading sm:text-4xl">
                  Disciplined Execution Built Around Your Customers.
                </h2>
                <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-body">
                  <p>{service.introduction}</p>
                  <p>{service.extendedContext}</p>
                </div>

                <div className="mt-8 border-l-2 border-teal-accent bg-surface-light p-6">
                  <div className="flex items-center gap-2 text-navy">
                    <Target className="h-4 w-4 text-teal-accent" aria-hidden="true" />
                    <h3 className="font-display text-sm font-bold uppercase tracking-wider">
                      Well Suited For
                    </h3>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {service.idealFor.map((item) => (
                      <li key={item} className="text-sm text-body">
                        &mdash; {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="lg:col-span-6">
                <div className="border border-border-subtle bg-surface-light p-8 sm:p-10">
                  <div className="flex items-center gap-3 border-b border-border-subtle pb-5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-navy text-teal-accent">
                      <ServiceIcon icon={service.icon} className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-corporate-blue">
                        Core Scope
                      </p>
                      <h3 className="font-display text-xl font-bold text-heading">
                        Capabilities Included
                      </h3>
                    </div>
                  </div>
                  <ul className="mt-6 divide-y divide-border-subtle/80">
                    {service.capabilities.map((cap, idx) => (
                      <li
                        key={cap}
                        className="flex items-center justify-between gap-4 py-3.5"
                      >
                        <span className="flex items-center gap-3 text-[15px] font-medium text-heading">
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-teal-accent"
                            aria-hidden="true"
                          />
                          {cap}
                        </span>
                        <span className="font-mono text-xs text-slate-400">
                          0{idx + 1}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {variant === "split-matrix" && (
        <section className="bg-white py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
            <Reveal className="max-w-3xl">
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
                Service Overview
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-heading sm:text-4xl">
                Structured Workflows for High-Clarity Outcomes.
              </h2>
              <p className="mt-5 text-[16px] leading-relaxed text-body">
                {service.introduction}
              </p>
              <p className="mt-4 text-[15.5px] leading-relaxed text-body">
                {service.extendedContext}
              </p>
            </Reveal>

            <StaggerContainer className="mt-14 grid gap-px border border-border-subtle bg-border-subtle sm:grid-cols-2 lg:grid-cols-3">
              {service.capabilities.map((cap, idx) => (
                <StaggerItem key={cap}>
                  <div className="flex h-full flex-col justify-between bg-surface-light/70 p-7 transition-colors hover:bg-white">
                    <span className="font-mono text-xs font-semibold text-corporate-blue">
                      CAPABILITY 0{idx + 1}
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold text-heading">
                      {cap}
                    </h3>
                  </div>
                </StaggerItem>
              ))}
              <StaggerItem>
                <div className="flex h-full flex-col justify-between bg-navy p-7 text-white">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-accent">
                    Ideal Fit
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-slate-200">
                    {service.idealFor[0]}
                  </p>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>
      )}

      {variant === "spotlight" && (
        <section className="bg-white py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
            <div className="grid items-start gap-12 lg:grid-cols-12">
              <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
                <div className="border-t-4 border-corporate-blue bg-navy p-8 text-white sm:p-10">
                  <ServiceIcon
                    icon={service.icon}
                    className="h-7 w-7 text-teal-accent"
                  />
                  <h2 className="mt-5 font-display text-2xl font-bold leading-snug text-white">
                    Why {service.shortTitle} Matter
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {service.introduction}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {service.extendedContext}
                  </p>
                  <div className="mt-7 border-t border-white/15 pt-5">
                    <Link
                      href="/contact/#enquiry-form"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-teal-accent hover:text-white"
                    >
                      Request a Service Consultation
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Reveal>

              <div className="space-y-10 lg:col-span-7">
                <Reveal>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                    Core Capabilities
                  </p>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {service.capabilities.map((cap) => (
                      <div
                        key={cap}
                        className="flex items-start gap-3 border border-border-subtle bg-surface-light p-5"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-teal-accent"
                          aria-hidden="true"
                        />
                        <span className="font-display text-[15px] font-semibold text-heading">
                          {cap}
                        </span>
                      </div>
                    ))}
                  </div>
                </Reveal>

                <Reveal delay={0.1}>
                  <div className="border border-border-subtle bg-white p-8">
                    <h3 className="font-display text-lg font-bold text-heading">
                      Organizations We Support
                    </h3>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {service.idealFor.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-body"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-corporate-blue"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Key Business Benefits */}
      <section className="border-y border-border-subtle bg-surface-light py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
              <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
              Business Value
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              Key Business Benefits
            </h2>
          </Reveal>

          <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-2">
            {service.benefits.map((benefit, idx) => (
              <StaggerItem key={benefit.title}>
                <div className="flex h-full gap-5 border border-border-subtle bg-white p-7 sm:p-8">
                  <span className="font-mono text-sm font-semibold text-corporate-blue">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-heading">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-body">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Service Delivery Approach */}
      <section className="bg-navy py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-teal-accent">
              <span className="h-[1px] w-7 bg-teal-accent" aria-hidden="true" />
              How We Deliver
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Service Delivery Approach
            </h2>
          </Reveal>

          <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {service.deliveryApproach.map((phase) => (
              <StaggerItem key={phase.step}>
                <div className="flex h-full flex-col border-t-2 border-teal-accent/60 bg-navy-muted/55 p-6">
                  <span className="font-mono text-xs font-semibold tracking-widest text-teal-accent">
                    PHASE {phase.step}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold leading-snug text-white">
                    {phase.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {phase.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                Integrated Portfolio
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-heading sm:text-3xl">
                Related Services
              </h2>
            </div>
            <Link
              href="/services/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-corporate-blue hover:text-navy"
            >
              View All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="group flex flex-col border border-border-subtle bg-surface-light/60 transition-all hover:-translate-y-0.5 hover:border-corporate-blue/40 hover:bg-white hover:shadow-md"
              >
                <div className="aspect-[16/9] overflow-hidden bg-navy">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-mono text-[11px] font-semibold text-corporate-blue">
                    SERVICE {item.number}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-heading group-hover:text-corporate-blue">
                    {item.shortTitle}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-body">
                    {item.shortDescription}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-corporate-blue">
                    Explore Service
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        heading={`Ready to Explore ${service.shortTitle}?`}
        description="Connect with Trimbis Technology to request a tailored proposal or schedule a consultation aligned with your business objectives."
        primaryLabel="Request a Proposal"
        primaryHref="/partnership/?type=proposal"
        secondaryLabel="Schedule a Consultation"
        secondaryHref="/consultation/"
      />
    </>
  );
}
