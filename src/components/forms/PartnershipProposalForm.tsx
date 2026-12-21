"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, Paperclip, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { integrationsConfig } from "@/config/integrations";
import { servicesData } from "@/data/services";
import { industriesData } from "@/data/industries";
import {
  partnershipFormSchema,
  COUNTRIES,
  PROPOSAL_ALLOWED_EXTENSIONS,
  PROPOSAL_MAX_BYTES,
  validateFileMeta,
  type PartnershipFormValues,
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

export function PartnershipProposalForm() {
  const searchParams = useSearchParams();
  const initialParam =
    searchParams.get("type") === "proposal" ? "proposal" : "partnership";

  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PartnershipFormValues>({
    resolver: zodResolver(partnershipFormSchema),
    defaultValues: {
      enquiryCategory: initialParam,
      companyName: "",
      contactPerson: "",
      businessEmail: "",
      contactNumber: "",
      country: "India",
      industry: "",
      requiredServices: [],
      estimatedProjectSize: "",
      expectedTimeline: "",
      businessRequirements: "",
      website: "",
    },
  });

  useEffect(() => {
    const param = searchParams.get("type");
    if (param === "proposal" || param === "partnership") {
      setValue("enquiryCategory", param);
    }
  }, [searchParams, setValue]);

  const category = watch("enquiryCategory");
  const selectedServices = watch("requiredServices");
  const watched = watch();

  const endpoint =
    category === "proposal"
      ? integrationsConfig.formEndpoints.proposal
      : integrationsConfig.formEndpoints.partnership;
  const routingTarget =
    category === "proposal"
      ? integrationsConfig.routingTargets.proposal
      : integrationsConfig.routingTargets.partnership;

  const toggleService = (serviceTitle: string) => {
    const exists = selectedServices.includes(serviceTitle);
    const next = exists
      ? selectedServices.filter((s) => s !== serviceTitle)
      : [...selectedServices, serviceTitle];
    setValue("requiredServices", next, { shouldValidate: true });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    setFileError(null);
    if (!selected) {
      setFile(null);
      return;
    }
    const err = validateFileMeta(
      selected,
      PROPOSAL_ALLOWED_EXTENSIONS,
      PROPOSAL_MAX_BYTES,
      "Attachment"
    );
    if (err) {
      setFileError(err);
      setFile(null);
      e.target.value = "";
      return;
    }
    setFile(selected);
  };

  const summaryText = [
    `${category === "proposal" ? "Business Proposal Request" : "Business Partnership Enquiry"} — ${siteConfig.legalName}`,
    `Company: ${watched.companyName}`,
    `Contact Person: ${watched.contactPerson}`,
    `Email: ${watched.businessEmail}`,
    `Phone: ${watched.contactNumber}`,
    `Country: ${watched.country}`,
    `Industry: ${watched.industry}`,
    `Required Services: ${watched.requiredServices.join(", ")}`,
    `Estimated Project Size: ${watched.estimatedProjectSize || "Not specified"}`,
    `Expected Timeline: ${watched.expectedTimeline || "Not specified"}`,
    `Attachment: ${file ? file.name : "None"}`,
    `Requirements: ${watched.businessRequirements}`,
  ].join("\n");

  const onSubmit = async (values: PartnershipFormValues) => {
    if (fileError) return;
    setResult(null);

    const res = await submitExternalForm({
      endpoint,
      routingTarget,
      formType:
        values.enquiryCategory === "proposal"
          ? "Request a Business Proposal"
          : "Business Partnership Enquiry",
      fields: {
        enquiryCategory: values.enquiryCategory,
        companyName: values.companyName,
        contactPerson: values.contactPerson,
        businessEmail: values.businessEmail,
        contactNumber: values.contactNumber,
        country: values.country,
        industry: values.industry,
        requiredServices: values.requiredServices,
        estimatedProjectSize: values.estimatedProjectSize || "",
        expectedTimeline: values.expectedTimeline || "",
        businessRequirements: values.businessRequirements,
        privacyConsent: values.privacyConsent,
      },
      file,
      fileFieldName: "proposalDocument",
      successMessage:
        values.enquiryCategory === "proposal"
          ? "Thank you. Your proposal request has been transmitted to our team."
          : "Thank you. Your partnership enquiry has been transmitted to our team.",
    });

    setResult(res);
    if (res.status === "success") {
      trackEvent(
        values.enquiryCategory === "proposal"
          ? "proposal_submit"
          : "partnership_submit",
        { has_attachment: Boolean(file) }
      );
      reset({ ...values, requiredServices: [], businessRequirements: "" });
      setFile(null);
    }
  };

  return (
    <div className="border border-border-subtle bg-white p-7 sm:p-10">
      {/* Category Tabs */}
      <div
        role="tablist"
        aria-label="Enquiry category"
        className="grid grid-cols-2 border border-border-subtle bg-surface-light p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={category === "partnership"}
          onClick={() => setValue("enquiryCategory", "partnership")}
          className={`rounded-sm px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition-colors sm:text-sm ${
            category === "partnership"
              ? "bg-navy-primary text-white shadow-sm"
              : "text-heading hover:text-corporate-blue"
          }`}
        >
          Business Partnership
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={category === "proposal"}
          onClick={() => setValue("enquiryCategory", "proposal")}
          className={`rounded-sm px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition-colors sm:text-sm ${
            category === "proposal"
              ? "bg-navy-primary text-white shadow-sm"
              : "text-heading hover:text-corporate-blue"
          }`}
        >
          Request a Proposal
        </button>
      </div>

      <div className="mt-6">
        <FormIntegrationNotice
          configured={Boolean(endpoint)}
          routingTarget={routingTarget}
          extraNote="Uploaded documents require secure private storage on the receiving endpoint."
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
            <label htmlFor="pp-companyName" className={formLabelClass}>
              Company Name <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="pp-companyName"
              type="text"
              placeholder="Organization name"
              className={formInputClass}
              {...register("companyName")}
            />
            {errors.companyName && (
              <p className={formErrorClass}>{errors.companyName.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="pp-contactPerson" className={formLabelClass}>
              Contact Person <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="pp-contactPerson"
              type="text"
              placeholder="Full name"
              className={formInputClass}
              {...register("contactPerson")}
            />
            {errors.contactPerson && (
              <p className={formErrorClass}>{errors.contactPerson.message}</p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="pp-businessEmail" className={formLabelClass}>
              Business Email <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="pp-businessEmail"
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
            <label htmlFor="pp-contactNumber" className={formLabelClass}>
              Contact Number <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="pp-contactNumber"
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
            <label htmlFor="pp-country" className={formLabelClass}>
              Country <span className="text-corporate-blue">*</span>
            </label>
            <select id="pp-country" className={formInputClass} {...register("country")}>
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {errors.country && (
              <p className={formErrorClass}>{errors.country.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="pp-industry" className={formLabelClass}>
              Industry <span className="text-corporate-blue">*</span>
            </label>
            <select id="pp-industry" className={formInputClass} {...register("industry")}>
              <option value="">Select industry</option>
              {industriesData.map((ind) => (
                <option key={ind.slug} value={ind.name}>
                  {ind.name}
                </option>
              ))}
              <option value="Other">Other</option>
            </select>
            {errors.industry && (
              <p className={formErrorClass}>{errors.industry.message}</p>
            )}
          </div>
        </div>

        {/* Multi-select Required Services */}
        <fieldset>
          <legend className={formLabelClass}>
            Required Services <span className="text-corporate-blue">*</span>
          </legend>
          <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service) => {
              const checked = selectedServices.includes(service.title);
              return (
                <button
                  key={service.slug}
                  type="button"
                  onClick={() => toggleService(service.title)}
                  aria-pressed={checked}
                  className={`rounded-sm border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                    checked
                      ? "border-corporate-blue bg-corporate-blue text-white"
                      : "border-border-subtle bg-surface-light/70 text-heading hover:border-corporate-blue/50"
                  }`}
                >
                  {service.shortTitle}
                </button>
              );
            })}
          </div>
          {errors.requiredServices && (
            <p className={formErrorClass}>{errors.requiredServices.message}</p>
          )}
        </fieldset>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="pp-size" className={formLabelClass}>
              Estimated Project Size
            </label>
            <select id="pp-size" className={formInputClass} {...register("estimatedProjectSize")}>
              <option value="">Select (optional)</option>
              <option value="Pilot / Small Team">Pilot / Small Team</option>
              <option value="Mid-Sized Operations">Mid-Sized Operations</option>
              <option value="Enterprise / Multi-Channel">Enterprise / Multi-Channel</option>
              <option value="To Be Discussed">To Be Discussed</option>
            </select>
          </div>

          <div>
            <label htmlFor="pp-timeline" className={formLabelClass}>
              Expected Project Timeline
            </label>
            <select id="pp-timeline" className={formInputClass} {...register("expectedTimeline")}>
              <option value="">Select (optional)</option>
              <option value="Immediate (Within 30 days)">Immediate (Within 30 days)</option>
              <option value="1–3 Months">1–3 Months</option>
              <option value="3–6 Months">3–6 Months</option>
              <option value="Exploratory / Planning">Exploratory / Planning</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="pp-requirements" className={formLabelClass}>
            Detailed Business Requirements{" "}
            <span className="text-corporate-blue">*</span>
          </label>
          <textarea
            id="pp-requirements"
            rows={5}
            placeholder="Outline your operational scope, target markets, channel volumes, or proposal expectations..."
            className={formInputClass}
            {...register("businessRequirements")}
          />
          {errors.businessRequirements && (
            <p className={formErrorClass}>{errors.businessRequirements.message}</p>
          )}
        </div>

        {/* Optional Document Attachment */}
        <div>
          <label htmlFor="pp-attachment" className={formLabelClass}>
            Document Attachment (Optional — PDF, DOC, DOCX, XLS, XLSX, max 10 MB)
          </label>
          <div className="mt-2 flex flex-wrap items-center gap-3 rounded-sm border border-dashed border-corporate-blue/35 bg-surface-light px-4 py-4">
            <Paperclip className="h-4 w-4 text-corporate-blue" aria-hidden="true" />
            <input
              id="pp-attachment"
              type="file"
              accept=".pdf,.doc,.docx,.xls,.xlsx"
              onChange={handleFileChange}
              className="text-xs text-body file:mr-3 file:rounded-sm file:border-0 file:bg-navy-primary file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-corporate-blue"
            />
            {file && (
              <button
                type="button"
                onClick={() => setFile(null)}
                aria-label="Remove attachment"
                className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:underline"
              >
                <X className="h-3.5 w-3.5" />
                Remove
              </button>
            )}
          </div>
          {file && (
            <p className="mt-1.5 text-xs text-slate-600">
              Selected: <strong>{file.name}</strong> ({(file.size / 1024 / 1024).toFixed(2)} MB)
            </p>
          )}
          {fileError && <p className={formErrorClass}>{fileError}</p>}
        </div>

        <div className="pt-1">
          <label className="flex items-start gap-3 text-xs leading-relaxed text-body">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 rounded border-border-subtle text-corporate-blue focus:ring-corporate-blue"
              {...register("privacyConsent")}
            />
            <span>
              I agree to the processing of this enquiry and any attached
              document in accordance with the{" "}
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
          subject={
            category === "proposal"
              ? "Request a Business Proposal"
              : "Business Partnership Enquiry"
          }
        />

        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-corporate-blue px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue-dark disabled:opacity-60"
          >
            {isSubmitting ? "Submitting..." : "Submit Business Proposal"}
            <Send className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}
