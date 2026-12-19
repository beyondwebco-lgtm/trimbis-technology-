import React from "react";
import { siteConfig } from "@/config/site";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/MotionPrimitives";

export function FounderSection() {
  return (
    <section
      id="our-founders"
      className="scroll-mt-24 border-t border-border-subtle bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <Reveal className="max-w-3xl">
          <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
            <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
            Meet Our Founders
          </p>
          <h2 className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-heading sm:text-4xl lg:text-[2.6rem]">
            Leadership Built on Vision, Experience &amp; Excellence.
          </h2>
          <p className="mt-5 text-[15.5px] leading-relaxed text-body">
            The founding team at Trimbis Technology shares a commitment to
            innovation, professional excellence and sustainable business growth.
            Together, they are focused on building a trusted business solutions
            company that delivers meaningful value to its clients.
          </p>
        </Reveal>

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {siteConfig.founders.map((founder) => (
            <StaggerItem key={founder.name} className="flex">
              <article className="group flex h-full w-full flex-col overflow-hidden border border-border-subtle bg-white transition-all duration-300 hover:-translate-y-1 hover:border-corporate-blue/40 hover:shadow-[0_18px_42px_rgba(7,27,51,0.08)]">
                {/* Image container prepared for official founder photographs */}
                <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-border-subtle bg-gradient-to-br from-navy via-[#0D2A4D] to-[#113A69]">
                  {founder.image ? (
                    <img
                      src={founder.image}
                      alt={`${founder.name}, ${founder.designation} at ${siteConfig.brandName}`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <>
                      <div
                        aria-hidden="true"
                        className="bg-enterprise-grid absolute inset-0 opacity-45"
                      />
                      <div
                        aria-hidden="true"
                        className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-sm transition-transform duration-300 group-hover:scale-105 group-hover:border-teal-accent/60"
                      >
                        <span className="font-display text-3xl font-bold tracking-[0.06em] text-white">
                          {founder.initials}
                        </span>
                      </div>
                    </>
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-corporate-blue to-teal-accent opacity-80"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-heading">
                      {founder.name}
                    </h3>
                    <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-corporate-blue">
                      {founder.designation}
                    </p>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
