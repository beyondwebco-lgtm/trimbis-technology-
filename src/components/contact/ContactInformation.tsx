import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Building2,
  ArrowUpRight,
  Clock,
  Info,
} from "lucide-react";
import { siteConfig } from "@/config/site";

export function ContactInformation() {
  const { contact, social } = siteConfig;
  const socialLinks = [
    { label: "LinkedIn", url: social.linkedin },
    { label: "X", url: social.x },
    { label: "Facebook", url: social.facebook },
    { label: "Instagram", url: social.instagram },
  ].filter((item) => Boolean(item.url));

  return (
    <div className="space-y-6">
      {/* Registered Office Card */}
      <div className="border border-navy bg-navy p-8 text-white">
        <div className="flex items-center gap-3 text-teal-accent">
          <Building2 className="h-5 w-5" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-[0.2em]">
            Registered Office
          </p>
        </div>

        <h2 className="mt-4 font-display text-lg font-bold leading-snug text-white">
          {siteConfig.legalName}
        </h2>

        <address className="mt-4 flex items-start gap-3 not-italic text-sm leading-relaxed text-slate-300">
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

        <div className="mt-6 border-t border-white/15 pt-5 text-xs text-slate-300">
          <p>
            <span className="text-slate-400">CIN:</span>{" "}
            <span className="font-mono tracking-wider text-white">
              {siteConfig.cin}
            </span>
          </p>
        </div>

        <div className="mt-6">
          <a
            href={siteConfig.registeredOffice.mapsQueryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal-accent transition-colors hover:text-white"
          >
            Open Address in Google Maps
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Direct Contact Numbers & General Email */}
      <div className="border border-border-subtle bg-white p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
          Official Contact Details
        </p>
        <h3 className="mt-2 font-display text-xl font-bold text-heading">
          Reach Our Team Directly
        </h3>

        <ul className="mt-6 space-y-5">
          <li className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-border-subtle bg-surface-light text-corporate-blue">
              <Phone className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                Primary Contact Number
              </p>
              <a
                href={contact.primaryPhoneHref}
                className="mt-0.5 block font-display text-[15.5px] font-semibold text-heading transition-colors hover:text-corporate-blue"
              >
                {contact.primaryPhone}
              </a>
            </div>
          </li>

          <li className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-border-subtle bg-surface-light text-corporate-blue">
              <Phone className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                Secondary Contact Number
              </p>
              <a
                href={contact.secondaryPhoneHref}
                className="mt-0.5 block font-display text-[15.5px] font-semibold text-heading transition-colors hover:text-corporate-blue"
              >
                {contact.secondaryPhone}
              </a>
            </div>
          </li>

          <li className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-border-subtle bg-surface-light text-corporate-blue">
              <Mail className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                General Email
              </p>
              <a
                href={`mailto:${contact.generalEmail}`}
                className="mt-0.5 block break-all text-[15px] font-semibold text-heading transition-colors hover:text-corporate-blue"
              >
                {contact.generalEmail}
              </a>
            </div>
          </li>

          {contact.businessHours && (
            <li className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-border-subtle bg-surface-light text-corporate-blue">
                <Clock className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Business Hours
                </p>
                <p className="mt-0.5 text-sm text-body">
                  {contact.businessHours}
                </p>
              </div>
            </li>
          )}
        </ul>

        {/* Business Enquiry Note */}
        <div className="mt-7 flex items-start gap-3 border-t border-border-subtle pt-5 text-xs leading-relaxed text-body">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-corporate-blue"
            aria-hidden="true"
          />
          <p>
            For specific business, customer support, HR, career, or training
            requests, use the enquiry form or select the relevant email from our{" "}
            <a
              href="#departments"
              className="font-semibold text-corporate-blue hover:text-navy"
            >
              department directory below
            </a>
            .
          </p>
        </div>

        {socialLinks.length > 0 && (
          <div className="mt-6 border-t border-border-subtle pt-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Social Profiles
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-sm border border-border-subtle px-3 py-1.5 text-xs font-semibold text-heading transition-colors hover:border-corporate-blue hover:text-corporate-blue"
                >
                  {item.label}
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
