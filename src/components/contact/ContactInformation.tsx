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
import { SocialLinks } from "@/components/shared/SocialLinks";

export function ContactInformation() {
  const { contact } = siteConfig;
  const hasSocialLinks = Boolean(
    siteConfig.social.linkedin ||
      siteConfig.social.instagram ||
      siteConfig.social.facebook ||
      siteConfig.social.youtube ||
      siteConfig.social.x
  );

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
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#25D366]/30 bg-[#25D366]/10 text-[#1DA851]">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="h-4 w-4"
              >
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z" />
              </svg>
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                WhatsApp
              </p>
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-0.5 block font-display text-[15.5px] font-semibold text-heading transition-colors hover:text-[#1DA851]"
              >
                {contact.primaryPhone}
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

        {hasSocialLinks && (
          <div className="mt-6 border-t border-border-subtle pt-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Social Profiles
            </p>
            <div className="mt-3">
              <SocialLinks variant="dark" size="md" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
