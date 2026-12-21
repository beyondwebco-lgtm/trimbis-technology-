"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarClock, Info } from "lucide-react";
import { siteConfig } from "@/config/site";
import { integrationsConfig } from "@/config/integrations";
import {
  consultationFormSchema,
  COUNTRIES,
  TIME_ZONES,
  type ConsultationFormValues,
} from "@/lib/validation";
import { submitExternalForm, type SubmissionResult } from "@/lib/forms";
import { trackEvent } from "@/lib/analytics";
import {
  FormIntegrationNotice,
  FormStatusAlert,
  formInputClass,
  formLabelClass,
  formErrorClass,
} from "@/components/forms/FormAlerts";

const MEETING_PURPOSES = [
  "Introductory Discovery Call",
  "BPO & Customer Support Outsourcing",
  "Sales Process Outsourcing",
  "Back-Office & Non-Voice Operations",
  "IT & Digital Solutions Project",
  "Strategic Partnership Discussion",
  "Other",
] as const;

export function ConsultationForm() {
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const endpoint = integrationsConfig.formEndpoints.consultation;
  const routingTarget = integrationsConfig.routingTargets.consultation;
  const bookingUrl = integrationsConfig.bookingWidgetUrl;

  const todayISO = useMemo(() => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }, []);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationFormValues>({
    resolver: zodResolver(consultationFormSchema),
    defaultValues: {
      fullName: "",
      companyName: "",
      businessEmail: "",
      contactNumber: "",
      country: "India",
      preferredDate: "",
      preferredTime: "",
      timeZone: TIME_ZONES[0],
      meetingPurpose: "",
      additionalRequirements: "",
    },
  });

  const watched = watch();
  const summaryText = [
    `Consultation Request — ${siteConfig.legalName}`,
    `Full Name: ${watched.fullName}`,
    `Company: ${watched.companyName}`,
    `Business Email: ${watched.businessEmail}`,
    `Contact Number: ${watched.contactNumber}`,
    `Country: ${watched.country}`,
    `Preferred Date: ${watched.preferredDate}`,
    `Preferred Time: ${watched.preferredTime}`,
    `Time Zone: ${watched.timeZone}`,
    `Meeting Purpose: ${watched.meetingPurpose}`,
    `Notes: ${watched.additionalRequirements || "None"}`,
  ].join("\n");

  const onSubmit = async (values: ConsultationFormValues) => {
    setResult(null);
    const res = await submitExternalForm({
      endpoint,
      routingTarget,
      formType: "Consultation Request",
      fields: {
        ...values,
      },
      successMessage:
        "Thank you. Your consultation request has been received. Your preferred meeting time will be confirmed by our team.",
    });

    setResult(res);
    if (res.status === "success") {
      trackEvent("consultation_request", { time_zone: values.timeZone });
      reset();
    }
  };

  if (bookingUrl) {
    return (
      <div className="border border-border-subtle bg-white p-4 sm:p-6">
        <p className="mb-4 text-sm text-body">
          Select an available time slot using our authorized scheduling widget:
        </p>
        <iframe
          title="Schedule a Consultation with Trimbis Technology"
          src={bookingUrl}
          className="h-[640px] w-full border-0"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className="border border-border-subtle bg-white p-7 sm:p-10">
      <div className="border-b border-border-subtle pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
          Consultation Request
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold text-heading sm:text-3xl">
          Request a Business Meeting
        </h2>
        <div className="mt-3 flex items-start gap-2.5 text-sm text-navy-primary">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-corporate-blue" aria-hidden="true" />
          <p className="font-medium">
            Your preferred meeting time will be confirmed by our team.
          </p>
        </div>
      </div>

      <div className="mt-6">
        <FormIntegrationNotice
          configured={Boolean(endpoint)}
          routingTarget={routingTarget}
          extraNote="Until an authorized Calendly/Cal.com calendar is connected, submissions are treated as requests rather than confirmed bookings."
        />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
          {...register("website")}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="cs-fullName" className={formLabelClass}>
              Full Name <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="cs-fullName"
              type="text"
              placeholder="Enter your full name"
              className={formInputClass}
              {...register("fullName")}
            />
            {errors.fullName && (
              <p className={formErrorClass}>{errors.fullName.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="cs-companyName" className={formLabelClass}>
              Company Name <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="cs-companyName"
              type="text"
              placeholder="Organization name"
              className={formInputClass}
              {...register("companyName")}
            />
            {errors.companyName && (
              <p className={formErrorClass}>{errors.companyName.message}</p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="cs-businessEmail" className={formLabelClass}>
              Business Email <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="cs-businessEmail"
              type="email"
              placeholder="name@company.com"
              className={formInputClass}
              {...register("businessEmail")}
            />
            {errors.businessEmail && (
              <p className={formErrorClass}>{errors.businessEmail.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="cs-contactNumber" className={formLabelClass}>
              Contact Number <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="cs-contactNumber"
              type="tel"
              placeholder="+91 98765 43210"
              className={formInputClass}
              {...register("contactNumber")}
            />
            {errors.contactNumber && (
              <p className={formErrorClass}>{errors.contactNumber.message}</p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="cs-country" className={formLabelClass}>
              Country <span className="text-corporate-blue">*</span>
            </label>
            <select id="cs-country" className={formInputClass} {...register("country")}>
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="cs-purpose" className={formLabelClass}>
              Meeting Purpose <span className="text-corporate-blue">*</span>
            </label>
            <select id="cs-purpose" className={formInputClass} {...register("meetingPurpose")}>
              <option value="">Select meeting purpose</option>
              {MEETING_PURPOSES.map((purpose) => (
                <option key={purpose} value={purpose}>
                  {purpose}
                </option>
              ))}
            </select>
            {errors.meetingPurpose && (
              <p className={formErrorClass}>{errors.meetingPurpose.message}</p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label htmlFor="cs-date" className={formLabelClass}>
              Preferred Date <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="cs-date"
              type="date"
              min={todayISO}
              className={formInputClass}
              {...register("preferredDate")}
            />
            {errors.preferredDate && (
              <p className={formErrorClass}>{errors.preferredDate.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="cs-time" className={formLabelClass}>
              Preferred Time <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="cs-time"
              type="time"
              className={formInputClass}
              {...register("preferredTime")}
            />
            {errors.preferredTime && (
              <p className={formErrorClass}>{errors.preferredTime.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="cs-tz" className={formLabelClass}>
              Time Zone <span className="text-corporate-blue">*</span>
            </label>
            <select id="cs-tz" className={formInputClass} {...register("timeZone")}>
              {TIME_ZONES.map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="cs-notes" className={formLabelClass}>
            Additional Requirements
          </label>
          <textarea
            id="cs-notes"
            rows={4}
            placeholder="Any topics, questions, or participants you would like us to prepare for..."
            className={formInputClass}
            {...register("additionalRequirements")}
          />
        </div>

        <div className="pt-1">
          <label className="flex items-start gap-3 text-xs leading-relaxed text-body">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 rounded border-border-subtle text-corporate-blue focus:ring-corporate-blue"
              {...register("privacyConsent")}
            />
            <span>
              I agree to the processing of my consultation request in accordance
              with the{" "}
              <Link
                href="/privacy-policy/"
                className="font-semibold text-corporate-blue underline-offset-2 hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.privacyConsent && (
            <p className={formErrorClass}>{errors.privacyConsent.message}</p>
          )}
        </div>

        <FormStatusAlert
          result={result}
          summaryText={summaryText}
          fallbackEmail={routingTarget}
          subject={`Consultation Request — ${watched.preferredDate || "TBD"}`}
        />

        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-navy-primary px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue disabled:opacity-60"
          >
            {isSubmitting ? "Submitting..." : "Request Consultation"}
            <CalendarClock className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}
