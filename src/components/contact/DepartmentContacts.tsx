import React from "react";
import {
  Users,
  Headset,
  Building2,
  BriefcaseBusiness,
  GraduationCap,
  Mail,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig, type DepartmentIconKey } from "@/config/site";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/MotionPrimitives";

function DepartmentIcon({
  icon,
  className = "h-5 w-5",
}: {
  icon: DepartmentIconKey;
  className?: string;
}) {
  switch (icon) {
    case "users":
      return <Users className={className} strokeWidth={1.75} />;
    case "headset":
      return <Headset className={className} strokeWidth={1.75} />;
    case "building-2":
      return <Building2 className={className} strokeWidth={1.75} />;
    case "briefcase-business":
      return <BriefcaseBusiness className={className} strokeWidth={1.75} />;
    case "graduation-cap":
      return <GraduationCap className={className} strokeWidth={1.75} />;
  }
}

export function DepartmentContacts() {
  return (
    <section
      id="departments"
      className="scroll-mt-24 border-t border-border-subtle bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <Reveal className="max-w-3xl">
          <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
            <span className="h-[1px] w-7 bg-corporate-blue" aria-hidden="true" />
            Department Directory
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-heading sm:text-4xl">
            Connect With the Right Department
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-body">
            Reach out to the appropriate department for assistance with your
            business, support, employment or administrative requirements.
          </p>
        </Reveal>

        <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.departments.map((department) => (
            <StaggerItem key={department.id} className="flex">
              <article className="group flex h-full w-full flex-col border border-border-subtle bg-surface-light/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-corporate-blue/40 hover:bg-white hover:shadow-[0_16px_38px_rgba(7,27,51,0.07)]">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-border-subtle bg-white text-corporate-blue transition-colors group-hover:border-corporate-blue group-hover:bg-corporate-blue group-hover:text-white">
                    <DepartmentIcon icon={department.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-bold leading-snug text-heading">
                    {department.name}
                  </h3>
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-body">
                  {department.description}
                </p>

                <div className="mt-6 border-t border-border-subtle pt-4">
                  <a
                    href={`mailto:${department.email}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-corporate-blue"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-corporate-blue"
                      aria-hidden="true"
                    />
                    <span className="break-all">{department.email}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
