import type { Metadata } from "next";
import { ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { ContactInformation } from "@/components/contact/ContactInformation";
import { ContactForm } from "@/components/contact/ContactForm";
import { DepartmentContacts } from "@/components/contact/DepartmentContacts";
import { JsonLd } from "@/components/shared/JsonLd";
import { Reveal } from "@/components/shared/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us | Trimbis Technology Private Limited",
  description:
    "Connect with Trimbis Technology Private Limited in Indore, Madhya Pradesh for BPO, customer support, sales outsourcing, careers, training and IT enquiries.",
  path: "/contact/",
  ogImage: "/images/corporate/contact-office.webp",
});

export default function ContactPage() {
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

      {/* Premium Two-Column Contact Section: Left Info / Right Form */}
      <section className="bg-surface-light py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <ContactInformation />
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Dedicated Departmental Contacts Section */}
      <DepartmentContacts />

      {/* Google Maps Section — Address Query Embed (No Invented Exact Coordinates) */}
      <section className="border-t border-border-subtle bg-surface-light py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
                Location Map
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-heading sm:text-3xl">
                Registered Office — Indore, Madhya Pradesh
              </h2>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-body">
                <MapPin className="h-4 w-4 shrink-0 text-corporate-blue" aria-hidden="true" />
                {siteConfig.registeredOffice.singleLine}
              </p>
            </div>
            <a
              href={siteConfig.registeredOffice.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-navy-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue"
            >
              Open Exact Pin in Google Maps
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="overflow-hidden border border-border-subtle bg-white">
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
