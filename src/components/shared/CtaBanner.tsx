import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./MotionPrimitives";

interface CtaBannerProps {
  heading?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBanner({
  heading = "Let's Build Something Great Together.",
  description = "Looking for a reliable partner for your BPO, Customer Support, Sales, or IT requirements? Let's connect and explore how Trimbis Technology can support your business objectives.",
  primaryLabel = "Discuss Your Requirements",
  primaryHref = "/contact/",
  secondaryLabel = "Contact Our Team",
  secondaryHref = "/contact/#enquiry-form",
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#071B33] py-20 text-white sm:py-24 lg:py-28">
      {/* Subtle architectural grid & ambient glow */}
      <div aria-hidden="true" className="bg-enterprise-grid absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#1456E8]/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-[#00B8A9]/15 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 border-t border-white/15 pt-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-teal-accent">
              <span className="h-[1px] w-7 bg-teal-accent" aria-hidden="true" />
              Partner With Us
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              {heading}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {description}
            </p>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5 lg:justify-self-end">
            <div className="flex flex-col gap-3.5 sm:flex-row lg:flex-col xl:flex-row">
              <Link
                href={primaryHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-corporate-blue px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue-dark whitespace-nowrap"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/30 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/10 whitespace-nowrap"
              >
                {secondaryLabel}
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
