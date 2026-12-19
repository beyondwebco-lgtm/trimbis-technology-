import type { Metadata } from "next";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  ArrowUpRight,
  Building2,
  MessageCircle,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { JsonLd } from "@/components/shared/JsonLd";
import { Reveal } from "@/components/shared/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us | Trimbis Technology Private Limited",
  description:
    "Connect with Trimbis Technology Private Limited in Indore, Madhya Pradesh to discuss your BPO, customer support, sales outsourcing and IT requirements.",
  path: "/contact/",
  ogImage: "/images/corporate/contact-office.webp",
});

export default function ContactPage() {
  const { contact, social } = siteConfig;
  const whatsappClean = contact.whatsappNumber.replace(/[^\d]/g, "");
  const hasAnyDirectChannel = Boolean(
    contact.email || contact.phone || whatsappClean || contact.businessHours
  );
  const socialLinks = [
    { label: "LinkedIn", url: social.linkedin },
    { label: "X", url: social.x },
    { label: "Facebook", url: social.facebook },
    { label: "Instagram", url: social.instagram },
  ].filter((item) => Boolean(item.url));

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact/" },
        ])}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
        eyebrow="Contact Us"
        title="Let's Connect."
        description="Tell us about your business requirements and discover how Trimbis Technology can support your growth."
        image="/images/corporate/contact-office.webp"
        imageAlt="Illustrative architectural photograph of a minimalist modern corporate reception and client lounge"
        metaLabel="Registered Office"
        metaValue="Indore, Madhya Pradesh"
      />

      <section className="bg-surface-light py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Form */}
            <Reveal className="lg:col-span-7">
              <ContactForm />
            </Reveal>

            {/* Right Column: Registered Office & Configurable Channels */}
            <Reveal delay={0.1} className="space-y-6 lg:col-span-5">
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

              {/* Configurable Direct Contact Channels */}
              <div className="border border-border-subtle bg-white p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                  Direct Communication
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-heading">
                  Official Contact Channels
                </h3>

                {hasAnyDirectChannel ? (
                  <ul className="mt-5 space-y-4">
                    {contact.email && (
                      <li className="flex items-start gap-3 text-sm">
                        <Mail className="mt-0.5 h-4 w-4 shrink-0 text-corporate-blue" />
                        <a
                          href={`mailto:${contact.email}`}
                          className="font-medium text-heading hover:text-corporate-blue"
                        >
                          {contact.email}
                        </a>
                      </li>
                    )}
                    {contact.phone && (
                      <li className="flex items-start gap-3 text-sm">
                        <Phone className="mt-0.5 h-4 w-4 shrink-0 text-corporate-blue" />
                        <a
                          href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                          className="font-medium text-heading hover:text-corporate-blue"
                        >
                          {contact.phone}
                        </a>
                      </li>
                    )}
                    {whatsappClean && (
                      <li className="flex items-start gap-3 text-sm">
                        <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-corporate-blue" />
                        <a
                          href={`https://wa.me/${whatsappClean}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-heading hover:text-corporate-blue"
                        >
                          WhatsApp Business
                        </a>
                      </li>
                    )}
                    {contact.businessHours && (
                      <li className="flex items-start gap-3 text-sm">
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-corporate-blue" />
                        <span className="text-body">{contact.businessHours}</span>
                      </li>
                    )}
                  </ul>
                ) : (
                  <p className="mt-4 text-sm leading-relaxed text-body">
                    Official email, telephone, WhatsApp, and social media links
                    are centrally configurable in{" "}
                    <code className="rounded border border-border-subtle bg-surface-light px-1.5 py-0.5 font-mono text-xs text-navy">
                      src/config/site.ts
                    </code>{" "}
                    (or via environment variables) and will appear here once
                    supplied.
                  </p>
                )}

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
            </Reveal>
          </div>
        </div>
      </section>

      {/* Google Maps Section — Address Query Embed (No Invented Exact Coordinates) */}
      <section className="border-t border-border-subtle bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                Location Map
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-heading sm:text-3xl">
                Registered Office Area — Indore, Madhya Pradesh
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-slate-500">
              Map displays the general address query provided for the
              registered office without asserting a custom pinned coordinate.
            </p>
          </div>

          <div className="overflow-hidden border border-border-subtle bg-surface-light">
            <iframe
              title="Map showing the registered office address area of Trimbis Technology Private Limited in Indore, Madhya Pradesh"
              src={siteConfig.registeredOffice.mapsEmbedUrl}
              width="100%"
              height="400"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
