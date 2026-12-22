import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  HeroBackdropMotion,
  HeroEntrance,
} from "@/components/shared/MotionPrimitives";

export function HomeHero() {
  return (
    <section className="relative flex min-h-[620px] items-center overflow-hidden bg-navy text-white lg:min-h-[82vh]">
      <HeroBackdropMotion>
        <img
          src="/images/hero/bpo-operations-centre.webp"
          alt="Illustrative photograph of an international modern BPO and technology operations centre"
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
      </HeroBackdropMotion>

      {/* Refined logo-harmonized navy overlay for crisp readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#041223]/95 via-[#071B33]/84 to-[#062557]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#071B33]/90 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="max-w-3xl">
          <HeroEntrance delay={0.05}>
            <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.26em] text-bright-blue sm:text-[13px]">
              <span className="h-[1.5px] w-8 bg-bright-blue" aria-hidden="true" />
              {siteConfig.tagline}
            </p>
          </HeroEntrance>

          <HeroEntrance delay={0.13}>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[4rem]">
              Global Business Solutions.
              <br />
              <span className="text-slate-100">
                Powered by People, Processes &amp; Technology.
              </span>
            </h1>
          </HeroEntrance>

          <HeroEntrance delay={0.2}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg lg:text-[1.15rem]">
              Trimbis Technology delivers scalable BPO, customer experience,
              sales operations and technology solutions designed to support
              businesses across domestic and international markets.
            </p>
          </HeroEntrance>

          <HeroEntrance delay={0.28}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/partnership/?type=partnership"
                className="inline-flex items-center gap-2.5 rounded-sm bg-corporate-blue px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue-dark"
              >
                Partner With Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services/"
                className="inline-flex items-center gap-2.5 rounded-sm border border-white/35 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition-colors hover:border-white/75 hover:bg-white/12"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </HeroEntrance>

          <HeroEntrance delay={0.35}>
            <div className="mt-12 inline-flex flex-wrap items-center gap-4 border-t border-white/20 pt-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-bright-blue/40 bg-bright-blue/10 text-bright-blue">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  {siteConfig.industryExperience}
                </p>
                <p className="text-xs text-slate-300">
                  Domestic India &amp; International Business Engagement
                </p>
              </div>
            </div>
          </HeroEntrance>
        </div>
      </div>
    </section>
  );
}
