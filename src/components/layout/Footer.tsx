import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";
import { BrandMark } from "@/components/shared/BrandMark";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-deep text-slate-300">
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-16 sm:px-8 lg:px-12 lg:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1 — Company */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block" aria-label={siteConfig.brandName}>
              <BrandMark variant="light" />
            </Link>
            <p className="mt-5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-white">
              {siteConfig.legalName}
            </p>
            <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-accent">
              {siteConfig.tagline}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-300">
              {siteConfig.brandStatement}
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {siteConfig.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Our Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Our Services
            </h3>
            <ul className="mt-5 space-y-3">
              {servicesData.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {service.footerTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact & Registered Office */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Contact &amp; Registered Office
            </h3>

            <div className="mt-5 space-y-3.5 text-sm">
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-slate-400">
                  Contact Numbers
                </p>
                <div className="mt-1 space-y-1">
                  <a
                    href={siteConfig.contact.primaryPhoneHref}
                    className="flex items-center gap-2 text-slate-200 transition-colors hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-teal-accent" aria-hidden="true" />
                    <span>{siteConfig.contact.primaryPhone}</span>
                  </a>
                  <a
                    href={siteConfig.contact.secondaryPhoneHref}
                    className="flex items-center gap-2 text-slate-200 transition-colors hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-teal-accent" aria-hidden="true" />
                    <span>{siteConfig.contact.secondaryPhone}</span>
                  </a>
                </div>
              </div>

              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-slate-400">
                  Business Email
                </p>
                <a
                  href={`mailto:${siteConfig.contact.businessEmail}`}
                  className="mt-1 flex items-center gap-2 text-slate-200 transition-colors hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-teal-accent" aria-hidden="true" />
                  <span className="break-all">{siteConfig.contact.businessEmail}</span>
                </a>
              </div>

              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-slate-400">
                  Customer Support
                </p>
                <a
                  href={`mailto:${siteConfig.contact.supportEmail}`}
                  className="mt-1 flex items-center gap-2 text-slate-200 transition-colors hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-teal-accent" aria-hidden="true" />
                  <span className="break-all">{siteConfig.contact.supportEmail}</span>
                </a>
              </div>

              <address className="flex items-start gap-2.5 pt-1 not-italic text-xs leading-relaxed text-slate-300">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-teal-accent"
                  aria-hidden="true"
                />
                <span>
                  {siteConfig.registeredOffice.line1}
                  <br />
                  {siteConfig.registeredOffice.line2}
                  <br />
                  {siteConfig.registeredOffice.line3}
                </span>
              </address>

              <div>
                <a
                  href={siteConfig.registeredOffice.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-accent transition-colors hover:text-white"
                >
                  View on Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Corporate Information Strip */}
        <div className="mt-14 flex flex-col gap-3 border-y border-white/12 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-white">
            {siteConfig.legalName}
          </p>
          <p className="font-mono text-xs tracking-wider text-slate-300">
            Corporate Identity Number: {siteConfig.cin}
          </p>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="mt-7 flex flex-col gap-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} Trimbis Technology Private Limited. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/privacy-policy/"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-slate-600">
              |
            </span>
            <Link
              href="/terms-and-conditions/"
              className="transition-colors hover:text-white"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
        <p className="mt-4 text-[11px] text-slate-500">
          Photography across this website is illustrative of modern corporate,
          BPO, and technology environments and does not depict actual company
          facilities or personnel.
        </p>
      </div>
    </footer>
  );
}
