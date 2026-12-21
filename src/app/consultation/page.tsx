import type { Metadata } from "next";
import { CalendarClock, Globe2, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { JsonLd } from "@/components/shared/JsonLd";
import { Reveal } from "@/components/shared/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title: "Schedule a Consultation | Trimbis Technology Private Limited",
  description:
    "Request a business consultation with Trimbis Technology Private Limited across international time zones to discuss BPO, CX, sales, or IT requirements.",
  path: "/consultation/",
  ogImage: "/images/corporate/mission-office.webp",
});

export default function ConsultationPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Schedule a Consultation", path: "/consultation/" },
        ])}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Schedule a Consultation" },
        ]}
        eyebrow="Schedule a Consultation"
        title="Let's Discuss Your Business Requirements."
        description="Submit your preferred date, time, and time zone. Our team will review your request and follow up to confirm meeting availability."
        image="/images/corporate/mission-office.webp"
        imageAlt="Illustrative photograph of business executives reviewing project plans on a tablet beside an office window"
        metaLabel="Meeting Status"
        metaValue="Confirmed by Team"
      />

      <section className="bg-surface-light py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="space-y-6 lg:col-span-4">
              <div className="border border-navy bg-navy p-8 text-white">
                <CalendarClock className="h-6 w-6 text-bright-blue" aria-hidden="true" />
                <h2 className="mt-4 font-display text-xl font-bold">
                  What to Expect
                </h2>
                <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-slate-300">
                  <li>
                    <strong className="text-white">01. Share Your Scope:</strong>{" "}
                    Outline your service interests and preferred meeting time.
                  </li>
                  <li>
                    <strong className="text-white">02. Time Alignment:</strong>{" "}
                    Our team reviews availability across domestic and
                    international time zones.
                  </li>
                  <li>
                    <strong className="text-white">03. Confirmation:</strong>{" "}
                    Your preferred meeting time will be confirmed directly by
                    our team — requests are not auto-booked.
                  </li>
                </ul>
              </div>

              <div className="border border-border-subtle bg-white p-7 space-y-4 text-sm">
                <div className="flex items-center gap-2.5 text-navy-primary">
                  <Globe2 className="h-4 w-4 text-corporate-blue" aria-hidden="true" />
                  <h3 className="font-display font-bold">Direct Assistance</h3>
                </div>
                <a
                  href={siteConfig.contact.primaryPhoneHref}
                  className="flex items-center gap-2 font-medium text-heading hover:text-corporate-blue"
                >
                  <Phone className="h-4 w-4 text-corporate-blue" aria-hidden="true" />
                  {siteConfig.contact.primaryPhone}
                </a>
                <a
                  href={siteConfig.contact.secondaryPhoneHref}
                  className="flex items-center gap-2 font-medium text-heading hover:text-corporate-blue"
                >
                  <Phone className="h-4 w-4 text-corporate-blue" aria-hidden="true" />
                  {siteConfig.contact.secondaryPhone}
                </a>
                <a
                  href={`mailto:${siteConfig.contact.businessEmail}`}
                  className="flex items-center gap-2 font-medium text-heading hover:text-corporate-blue"
                >
                  <Mail className="h-4 w-4 text-corporate-blue" aria-hidden="true" />
                  {siteConfig.contact.businessEmail}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-8">
              <ConsultationForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
