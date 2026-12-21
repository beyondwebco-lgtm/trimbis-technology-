import type { Metadata } from "next";
import { BriefcaseBusiness, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { careerBenefits, jobOpenings } from "@/data/careers";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { CareerApplicationForm } from "@/components/forms/CareerApplicationForm";
import { JsonLd } from "@/components/shared/JsonLd";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title: "Careers | Build Your Future With Trimbis Technology",
  description:
    "Explore career opportunities at Trimbis Technology Private Limited in Indore. Submit your profile and resume for future consideration.",
  path: "/careers/",
  ogImage: "/images/services/sales-process.webp",
});

export default function CareersPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers/" },
        ])}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Careers" },
        ]}
        eyebrow="Careers"
        title="Build Your Future With Trimbis Technology."
        description="Join a professional environment focused on learning, collaboration, accountability and continuous growth."
        image="/images/services/sales-process.webp"
        imageAlt="Illustrative photograph of professionals collaborating around a modern office table"
        ctaLabel="Submit Your Application"
        ctaHref="#apply"
        secondaryCtaLabel="Team Culture"
        secondaryCtaHref="/culture/"
        metaLabel="Careers Contact"
        metaValue={siteConfig.contact.careersEmail}
      />

      {/* Four Career Highlights */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {careerBenefits.map((item, idx) => (
              <StaggerItem key={item.title}>
                <div className="flex h-full flex-col border-t-2 border-corporate-blue bg-surface-light p-7">
                  <span className="font-mono text-xs font-semibold text-corporate-blue">
                    0{idx + 1}
                  </span>
                  <h2 className="mt-4 font-display text-lg font-bold text-heading">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-body">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Current Job Openings (Scalable Data-Driven Section) */}
      <section id="openings" className="border-y border-border-subtle bg-surface-light py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
          <Reveal className="mb-10">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
              <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
              Current Job Openings
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              Explore Active Roles
            </h2>
          </Reveal>

          {jobOpenings.length === 0 ? (
            <Reveal>
              <div className="border border-border-subtle bg-white p-8 sm:p-10">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-surface-light text-corporate-blue border border-border-subtle">
                    <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-heading">
                      No Active Vacancies Listed Right Now
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-body">
                      Current opportunities will be announced here. You may
                      submit your profile for future consideration using the
                      application form below or email our careers desk directly.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-4 text-sm">
                      <a
                        href={`mailto:${siteConfig.contact.careersEmail}`}
                        className="inline-flex items-center gap-2 font-semibold text-corporate-blue hover:text-navy"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        {siteConfig.contact.careersEmail}
                      </a>
                      <a
                        href={`mailto:${siteConfig.contact.hrEmail}`}
                        className="inline-flex items-center gap-2 font-semibold text-navy-primary hover:text-corporate-blue"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        HR: {siteConfig.contact.hrEmail}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ) : (
            <div className="space-y-6">
              {jobOpenings.map((job) => (
                <article key={job.id} className="border border-border-subtle bg-white p-7 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-corporate-blue">
                        {job.department}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold text-heading">
                        {job.title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-3 text-xs font-medium text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-corporate-blue" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-corporate-blue" />
                        {job.employmentType}
                      </span>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-body">
                    {job.description}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Application Form */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-6 sm:px-8 lg:px-12">
          <CareerApplicationForm />
        </div>
      </section>
    </>
  );
}
