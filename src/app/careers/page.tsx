import type { Metadata } from "next";
import {
  BriefcaseBusiness,
  Mail,
  MapPin,
  Clock,
  IndianRupee,
  ArrowRight,
  Phone,
} from "lucide-react";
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
  title: "Careers | We're Hiring – Join Trimbis Technology",
  description:
    "Explore current job openings at Trimbis Technology Private Limited including Human Resources Executive, Customer Support Executive, Telecaller, Quality Analyst and Back Office Executive.",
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
        <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
          <Reveal className="mb-10 max-w-3xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
              <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
              Current Job Openings
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              We&apos;re Hiring – Join Our Team!
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-body">
              We are always looking for talented, motivated, and dedicated
              individuals to join our growing team. Explore our current job
              openings and apply for the position that best matches your skills
              and experience.
            </p>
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
            <div className="space-y-8">
              <div className="grid gap-5 md:grid-cols-2">
                {jobOpenings.map((job, idx) => (
                  <Reveal key={job.id} delay={idx * 0.04} className="flex">
                    <article className="group flex h-full w-full flex-col justify-between border border-border-subtle bg-white p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-corporate-blue/45 hover:shadow-[0_16px_36px_rgba(7,27,51,0.07)]">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <span className="font-mono text-xs font-semibold text-corporate-blue">
                            0{idx + 1}
                          </span>
                          {job.department && (
                            <span className="rounded-sm border border-corporate-blue/25 bg-surface-light px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-corporate-blue">
                              {job.department}
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3 font-display text-xl font-bold text-heading">
                          {job.title}
                        </h3>

                        <dl className="mt-5 grid gap-3 border-t border-border-subtle pt-4 text-sm sm:grid-cols-2">
                          <div className="flex items-start gap-2">
                            <BriefcaseBusiness
                              className="mt-0.5 h-4 w-4 shrink-0 text-corporate-blue"
                              aria-hidden="true"
                            />
                            <div>
                              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                Experience
                              </dt>
                              <dd className="font-semibold text-heading">
                                {job.experience}
                              </dd>
                            </div>
                          </div>

                          {job.salary && (
                            <div className="flex items-start gap-2">
                              <IndianRupee
                                className="mt-0.5 h-4 w-4 shrink-0 text-corporate-blue"
                                aria-hidden="true"
                              />
                              <div>
                                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                  Salary
                                </dt>
                                <dd className="font-semibold text-heading">
                                  {job.salary}
                                </dd>
                              </div>
                            </div>
                          )}

                          {job.location && (
                            <div className="flex items-start gap-2">
                              <MapPin
                                className="mt-0.5 h-4 w-4 shrink-0 text-corporate-blue"
                                aria-hidden="true"
                              />
                              <div>
                                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                  Location
                                </dt>
                                <dd className="font-medium text-heading">
                                  {job.location}
                                </dd>
                              </div>
                            </div>
                          )}

                          {job.employmentType && (
                            <div className="flex items-start gap-2">
                              <Clock
                                className="mt-0.5 h-4 w-4 shrink-0 text-corporate-blue"
                                aria-hidden="true"
                              />
                              <div>
                                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                  Type
                                </dt>
                                <dd className="font-medium text-heading">
                                  {job.employmentType}
                                </dd>
                              </div>
                            </div>
                          )}
                        </dl>

                        {job.description && (
                          <p className="mt-4 text-sm leading-relaxed text-body">
                            {job.description}
                          </p>
                        )}
                      </div>

                      <div className="mt-6 pt-2">
                        <a
                          href="#apply"
                          className="inline-flex items-center gap-2 rounded-sm bg-navy-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue"
                        >
                          Apply Now
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>

              {/* Apply Now Summary Strip */}
              <Reveal>
                <div className="border-l-4 border-corporate-blue bg-white p-7 sm:p-8">
                  <h3 className="font-display text-xl font-bold text-heading">
                    Apply Now
                  </h3>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-body">
                    Interested candidates can apply for the above positions by
                    submitting their updated resume through our Careers page or
                    contacting our HR team.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                    <a
                      href={`mailto:${siteConfig.contact.hrEmail}`}
                      className="inline-flex items-center gap-2 font-semibold text-corporate-blue hover:text-navy"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      HR: {siteConfig.contact.hrEmail}
                    </a>
                    <a
                      href={`mailto:${siteConfig.contact.careersEmail}`}
                      className="inline-flex items-center gap-2 font-semibold text-navy-primary hover:text-corporate-blue"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Careers: {siteConfig.contact.careersEmail}
                    </a>
                    <a
                      href={siteConfig.contact.primaryPhoneHref}
                      className="inline-flex items-center gap-2 font-semibold text-navy-primary hover:text-corporate-blue"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      {siteConfig.contact.primaryPhone}
                    </a>
                  </div>
                </div>
              </Reveal>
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
