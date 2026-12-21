"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, FileUp, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { integrationsConfig } from "@/config/integrations";
import { careerDepartments } from "@/data/careers";
import {
  careerFormSchema,
  RESUME_ALLOWED_EXTENSIONS,
  RESUME_MAX_BYTES,
  validateFileMeta,
  type CareerFormValues,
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

const EXPERIENCE_RANGES = [
  "Fresher / Entry Level",
  "0–1 Years",
  "1–3 Years",
  "3–5 Years",
  "5–10 Years",
  "10+ Years",
] as const;

export function CareerApplicationForm() {
  const [resume, setResume] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const endpoint = integrationsConfig.formEndpoints.careers;
  const routingTarget = integrationsConfig.routingTargets.careers;

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CareerFormValues>({
    resolver: zodResolver(careerFormSchema),
    defaultValues: {
      fullName: "",
      emailAddress: "",
      contactNumber: "",
      location: "",
      highestQualification: "",
      yearsOfExperience: "",
      preferredDepartment: "",
      positionAppliedFor: "General Consideration",
      coverMessage: "",
    },
  });

  const watched = watch();

  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    setResumeError(null);
    if (!selected) {
      setResume(null);
      return;
    }
    const err = validateFileMeta(
      selected,
      RESUME_ALLOWED_EXTENSIONS,
      RESUME_MAX_BYTES,
      "Resume"
    );
    if (err) {
      setResumeError(err);
      setResume(null);
      e.target.value = "";
      return;
    }
    setResume(selected);
  };

  const summaryText = [
    `Career Application — ${siteConfig.legalName}`,
    `Full Name: ${watched.fullName}`,
    `Email: ${watched.emailAddress}`,
    `Phone: ${watched.contactNumber}`,
    `Location: ${watched.location}`,
    `Qualification: ${watched.highestQualification}`,
    `Experience: ${watched.yearsOfExperience}`,
    `Department: ${watched.preferredDepartment}`,
    `Position: ${watched.positionAppliedFor}`,
    `Resume: ${resume ? resume.name : "Not attached"}`,
    `Cover Message: ${watched.coverMessage || "None"}`,
  ].join("\n");

  const onSubmit = async (values: CareerFormValues) => {
    if (resumeError) return;
    setResult(null);

    const res = await submitExternalForm({
      endpoint,
      routingTarget,
      formType: "Career Application",
      fields: { ...values },
      file: resume,
      fileFieldName: "resume",
      successMessage:
        "Thank you. Your career application has been received by our HR team.",
    });

    setResult(res);
    if (res.status === "success") {
      trackEvent("career_application", {
        department: values.preferredDepartment,
      });
      reset();
      setResume(null);
    }
  };

  return (
    <div id="apply" className="scroll-mt-24 border border-border-subtle bg-white p-7 sm:p-10">
      <div className="border-b border-border-subtle pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
          Submit Your Application
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold text-heading sm:text-3xl">
          Career Application Form
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-body">
          Share your profile for future consideration. Please do{" "}
          <strong className="font-semibold text-heading">not</strong> include
          Aadhaar, PAN, bank details, or unnecessary sensitive personal IDs.
        </p>
      </div>

      <div className="mt-6">
        <FormIntegrationNotice
          configured={Boolean(endpoint)}
          routingTarget={routingTarget}
          extraNote={`General careers enquiries: ${siteConfig.contact.careersEmail}.`}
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
            <label htmlFor="cr-fullName" className={formLabelClass}>
              Full Name <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="cr-fullName"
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
            <label htmlFor="cr-email" className={formLabelClass}>
              Email Address <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="cr-email"
              type="email"
              placeholder="you@example.com"
              className={formInputClass}
              {...register("emailAddress")}
            />
            {errors.emailAddress && (
              <p className={formErrorClass}>{errors.emailAddress.message}</p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="cr-phone" className={formLabelClass}>
              Contact Number <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="cr-phone"
              type="tel"
              placeholder="+91 98765 43210"
              className={formInputClass}
              {...register("contactNumber")}
            />
            {errors.contactNumber && (
              <p className={formErrorClass}>{errors.contactNumber.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="cr-location" className={formLabelClass}>
              Location <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="cr-location"
              type="text"
              placeholder="City, State"
              className={formInputClass}
              {...register("location")}
            />
            {errors.location && (
              <p className={formErrorClass}>{errors.location.message}</p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="cr-qualification" className={formLabelClass}>
              Highest Qualification{" "}
              <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="cr-qualification"
              type="text"
              placeholder="e.g. Graduate, MBA, B.Tech"
              className={formInputClass}
              {...register("highestQualification")}
            />
            {errors.highestQualification && (
              <p className={formErrorClass}>
                {errors.highestQualification.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="cr-exp" className={formLabelClass}>
              Years of Experience <span className="text-corporate-blue">*</span>
            </label>
            <select
              id="cr-exp"
              className={formInputClass}
              {...register("yearsOfExperience")}
            >
              <option value="">Select experience</option>
              {EXPERIENCE_RANGES.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
            {errors.yearsOfExperience && (
              <p className={formErrorClass}>{errors.yearsOfExperience.message}</p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="cr-dept" className={formLabelClass}>
              Preferred Department{" "}
              <span className="text-corporate-blue">*</span>
            </label>
            <select
              id="cr-dept"
              className={formInputClass}
              {...register("preferredDepartment")}
            >
              <option value="">Select department</option>
              {careerDepartments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            {errors.preferredDepartment && (
              <p className={formErrorClass}>
                {errors.preferredDepartment.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="cr-position" className={formLabelClass}>
              Position Applied For{" "}
              <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="cr-position"
              type="text"
              className={formInputClass}
              {...register("positionAppliedFor")}
            />
            {errors.positionAppliedFor && (
              <p className={formErrorClass}>
                {errors.positionAppliedFor.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="cr-resume" className={formLabelClass}>
            Resume Upload (PDF, DOC, DOCX — max 5 MB)
          </label>
          <div className="mt-2 flex flex-wrap items-center gap-3 rounded-sm border border-dashed border-corporate-blue/35 bg-surface-light px-4 py-4">
            <FileUp className="h-4 w-4 text-corporate-blue" aria-hidden="true" />
            <input
              id="cr-resume"
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleResumeChange}
              className="text-xs text-body file:mr-3 file:rounded-sm file:border-0 file:bg-navy-primary file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-corporate-blue"
            />
            {resume && (
              <button
                type="button"
                onClick={() => setResume(null)}
                aria-label="Remove resume"
                className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:underline"
              >
                <X className="h-3.5 w-3.5" />
                Remove
              </button>
            )}
          </div>
          {resume && (
            <p className="mt-1.5 text-xs text-slate-600">
              Selected: <strong>{resume.name}</strong> ({(resume.size / 1024 / 1024).toFixed(2)} MB)
            </p>
          )}
          {resumeError && <p className={formErrorClass}>{resumeError}</p>}
        </div>

        <div>
          <label htmlFor="cr-cover" className={formLabelClass}>
            Cover Message
          </label>
          <textarea
            id="cr-cover"
            rows={4}
            placeholder="Briefly share your background and career interests..."
            className={formInputClass}
            {...register("coverMessage")}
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
              I agree to the processing of my application and resume in
              accordance with the{" "}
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
          subject={`Career Application — ${watched.positionAppliedFor || "General"}`}
        />

        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-navy-primary px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue disabled:opacity-60"
          >
            {isSubmitting ? "Submitting..." : "Submit Application"}
            <Send className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}
