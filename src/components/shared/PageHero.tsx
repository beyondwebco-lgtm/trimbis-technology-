import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumb, type BreadcrumbItem } from "./Breadcrumb";
import { HeroBackdropMotion, HeroEntrance } from "./MotionPrimitives";

interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  metaLabel?: string;
  metaValue?: string;
}

export function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  ctaLabel,
  ctaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  metaLabel,
  metaValue,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <HeroBackdropMotion>
        <img
          src={image}
          alt={imageAlt}
          className="h-full w-full object-cover object-center"
        />
      </HeroBackdropMotion>

      {/* Architectural navy overlay ensuring strong text contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#071B33]/95 via-[#071B33]/82 to-[#071B33]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#071B33]/75 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-28 sm:px-8 lg:px-12 lg:pb-24 lg:pt-36">
        <HeroEntrance delay={0.05}>
          <Breadcrumb items={breadcrumbs} variant="light" />
        </HeroEntrance>

        <div className="mt-8 grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <HeroEntrance delay={0.1}>
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-teal-accent">
                <span className="h-[1px] w-7 bg-teal-accent" aria-hidden="true" />
                {eyebrow}
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.16}>
              <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                {title}
              </h1>
            </HeroEntrance>

            <HeroEntrance delay={0.22}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {description}
              </p>
            </HeroEntrance>

            {(ctaLabel || secondaryCtaLabel) && (
              <HeroEntrance delay={0.28}>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  {ctaLabel && ctaHref && (
                    <Link
                      href={ctaHref}
                      className="inline-flex items-center gap-2.5 rounded-sm bg-corporate-blue px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue-dark"
                    >
                      {ctaLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                  {secondaryCtaLabel && secondaryCtaHref && (
                    <Link
                      href={secondaryCtaHref}
                      className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-white/10"
                    >
                      {secondaryCtaLabel}
                    </Link>
                  )}
                </div>
              </HeroEntrance>
            )}
          </div>

          {metaLabel && metaValue && (
            <HeroEntrance delay={0.3} className="lg:col-span-4 lg:justify-self-end">
              <div className="border-l-2 border-teal-accent bg-navy-deep/65 px-6 py-5 backdrop-blur-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300">
                  {metaLabel}
                </p>
                <p className="mt-1.5 font-display text-lg font-semibold text-white">
                  {metaValue}
                </p>
              </div>
            </HeroEntrance>
          )}
        </div>
      </div>
    </section>
  );
}
