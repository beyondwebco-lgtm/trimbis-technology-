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
    <section className="relative flex min-h-[640px] items-center overflow-hidden bg-navy text-white lg:min-h-[82vh]">
      <HeroBackdropMotion>
        <img
          src="/images/hero/bpo-operations-centre.webp"
          alt="Illustrative photograph of a modern BPO and technology operations centre with glass meeting rooms and dual-monitor workstations"
          className="h-full w-full object-cover object-center"
        />
      </HeroBackdropMotion>

      {/* Refined dark navy overlay tuned for crisp editorial contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#041223]/95 via-[#071B33]/82 to-[#071B33]/42"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#071B33]/90 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="max-w-3xl">
          <HeroEntrance delay={0.06}>
            <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.26em] text-teal-accent sm:text-[13px]">
              <span className="h-[1.5px] w-8 bg-teal-accent" aria-hidden="true" />
              {siteConfig.tagline}
            </p>
          </HeroEntrance>

          <HeroEntrance delay={0.14}>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[4.25rem]">
              Your Growth Partner
              <br />
              in Business Excellence.
            </h1>
          </HeroEntrance>

          <HeroEntrance delay={0.22}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg lg:text-[1.18rem]">
              Delivering smarter business solutions through people, processes
              and technology.
            </p>
          </HeroEntrance>

          <HeroEntrance delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/services/"
                className="inline-flex items-center gap-2.5 rounded-sm bg-corporate-blue px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue-dark"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 rounded-sm border border-white/35 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/70 hover:bg-white/12"
              >
                Let&apos;s Connect
              </Link>
            </div>
          </HeroEntrance>

          <HeroEntrance delay={0.38}>
            <div className="mt-14 inline-flex flex-wrap items-center gap-6 border-t border-white/20 pt-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-teal-accent/40 bg-teal-accent/10 text-teal-accent">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    {siteConfig.industryExperience}
                  </p>
                  <p className="text-xs text-slate-300">
                    Domestic India &amp; International Business Operations
                  </p>
                </div>
              </div>
            </div>
          </HeroEntrance>
        </div>
      </div>
    </section>
  );
}
