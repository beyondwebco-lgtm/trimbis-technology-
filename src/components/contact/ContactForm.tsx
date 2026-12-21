"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { integrationsConfig } from "@/config/integrations";
import {
  contactFormSchema,
  CONTACT_SERVICE_OPTIONS,
  COUNTRIES,
  type ContactFormValues,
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

export function ContactForm() {
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const endpoint = integrationsConfig.formEndpoints.contact;
  const routingTarget = integrationsConfig.routingTargets.contact;

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      companyName: "",
      businessEmail: "",
      phoneNumber: "",
      country: "India",
      serviceRequired: "",
      enquiryDetails: "",
      website: "",
    },
  });

  const watched = watch();
  const summaryText = [
    `General Business Enquiry — ${siteConfig.legalName}`,
    `Full Name: ${watched.fullName}`,
    `Company: ${watched.companyName || "N/A"}`,
    `Business Email: ${watched.businessEmail}`,
    `Contact Number: ${watched.phoneNumber}`,
    `Country: ${watched.country}`,
    `Service Required: ${watched.serviceRequired}`,
    `Details: ${watched.enquiryDetails}`,
  ].join("\n");

  const onSubmit = async (values: ContactFormValues) => {
    setResult(null);
    const res = await submitExternalForm({
      endpoint,
      routingTarget,
      formType: "General Business Enquiry",
      fields: {
        fullName: values.fullName,
        companyName: values.companyName || "",
        businessEmail: values.businessEmail,
        phoneNumber: values.phoneNumber,
        country: values.country,
        serviceRequired: values.serviceRequired,
        enquiryDetails: values.enquiryDetails,
        privacyConsent: values.privacyConsent,
      },
      successMessage:
        "Thank you. Your business enquiry has been received by our team.",
    });

    setResult(res);
    if (res.status === "success") {
      trackEvent("generate_lead", { form_type: "contact" });
      reset();
    }
  };

  return (
    <div id="enquiry-form" className="scroll-mt-24 border border-border-subtle bg-white p-7 sm:p-10">
      <div className="border-b border-border-subtle pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
          General Business Enquiry
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold text-heading sm:text-3xl">
          Send a Business Enquiry
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-body">
          Share your operational, customer experience, sales, or technology
          requirements below.
        </p>
      </div>

      <div className="mt-6">
        <FormIntegrationNotice
          configured={Boolean(endpoint)}
          routingTarget={routingTarget}
        />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        {/* Honeypot anti-spam */}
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
            <label htmlFor="contact-fullName" className={formLabelClass}>
              Full Name <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="contact-fullName"
              type="text"
              autoComplete="name"
              placeholder="Enter your full name"
              className={formInputClass}
              {...register("fullName")}
            />
            {errors.fullName && (
              <p className={formErrorClass}>{errors.fullName.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="contact-companyName" className={formLabelClass}>
              Company Name
            </label>
            <input
              id="contact-companyName"
              type="text"
              autoComplete="organization"
              placeholder="Your organization name"
              className={formInputClass}
              {...register("companyName")}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-businessEmail" className={formLabelClass}>
              Business Email Address <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="contact-businessEmail"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              className={formInputClass}
              {...register("businessEmail")}
            />
            {errors.businessEmail && (
              <p className={formErrorClass}>{errors.businessEmail.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="contact-phoneNumber" className={formLabelClass}>
              Contact Number (with Country Code){" "}
              <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="contact-phoneNumber"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              className={formInputClass}
              {...register("phoneNumber")}
            />
            {errors.phoneNumber && (
              <p className={formErrorClass}>{errors.phoneNumber.message}</p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-country" className={formLabelClass}>
              Country <span className="text-corporate-blue">*</span>
            </label>
            <select
              id="contact-country"
              className={formInputClass}
              {...register("country")}
            >
              {COUNTRIES.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
            {errors.country && (
              <p className={formErrorClass}>{errors.country.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="contact-serviceRequired" className={formLabelClass}>
              Service Required <span className="text-corporate-blue">*</span>
            </label>
            <select
              id="contact-serviceRequired"
              className={formInputClass}
              {...register("serviceRequired")}
            >
              <option value="">Select a service</option>
              {CONTACT_SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.serviceRequired && (
              <p className={formErrorClass}>{errors.serviceRequired.message}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="contact-enquiryDetails" className={formLabelClass}>
            Enquiry Details <span className="text-corporate-blue">*</span>
          </label>
          <textarea
            id="contact-enquiryDetails"
            rows={5}
            placeholder="Describe your operational objectives, expected channels, or enquiry details..."
            className={formInputClass}
            {...register("enquiryDetails")}
          />
          {errors.enquiryDetails && (
            <p className={formErrorClass}>{errors.enquiryDetails.message}</p>
          )}
        </div>

        <div className="pt-1">
          <label className="flex items-start gap-3 text-xs leading-relaxed text-body">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 rounded border-border-subtle text-corporate-blue focus:ring-corporate-blue"
              {...register("privacyConsent")}
            />
            <span>
              I agree to the processing of my enquiry details in accordance with
              the{" "}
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
          subject={`Business Enquiry — ${watched.serviceRequired || "General"}`}
        />

        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-navy-primary px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue disabled:opacity-60"
          >
            {isSubmitting ? "Sending..." : "Send Business Enquiry"}
            <Send className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}
