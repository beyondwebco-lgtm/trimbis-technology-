"use client";

import React, { useState } from "react";
import {
  Send,
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
  Info,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const ENQUIRY_TYPES = [
  "General Business Enquiry",
  "BPO Services",
  "Voice Process Solutions",
  "Chat Support",
  "Email Support",
  "Sales Process Solutions",
  "Back-Office Solutions",
  "IT & Digital Solutions",
  "Career Opportunities",
  "Customer Support",
  "Training & Development",
  "Other",
] as const;

interface FormState {
  fullName: string;
  companyName: string;
  emailAddress: string;
  phoneNumber: string;
  enquiryType: string;
  message: string;
}

const initialState: FormState = {
  fullName: "",
  companyName: "",
  emailAddress: "",
  phoneNumber: "",
  enquiryType: "",
  message: "",
};

type SubmitStatus =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; message: string }
  | { type: "error"; message: string }
  | { type: "unconfigured"; message: string };

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<SubmitStatus>({ type: "idle" });
  const [copied, setCopied] = useState(false);

  const formEndpoint = siteConfig.contact.formEndpoint;

  const buildSummaryText = () =>
    [
      `Enquiry — ${siteConfig.legalName}`,
      `Full Name: ${form.fullName}`,
      `Company Name: ${form.companyName}`,
      `Email Address: ${form.emailAddress}`,
      `Phone Number: ${form.phoneNumber}`,
      `Enquiry Type: ${form.enquiryType}`,
      `Message: ${form.message}`,
    ].join("\n");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status.type !== "idle") {
      setStatus({ type: "idle" });
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formEndpoint) {
      // Static-site honesty: never simulate a successful form submission without a live endpoint.
      setStatus({
        type: "unconfigured",
        message: `No live form submission endpoint is currently configured (set NEXT_PUBLIC_FORM_ENDPOINT). Your enquiry has not been sent automatically — please email us directly at ${siteConfig.contact.generalEmail} or copy your formatted enquiry summary below.`,
      });
      return;
    }

    setStatus({ type: "submitting" });

    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...form,
          source: siteConfig.legalName,
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission returned HTTP ${response.status}`);
      }

      setStatus({
        type: "success",
        message:
          "Thank you. Your enquiry has been transmitted to our team.",
      });
      setForm(initialState);
    } catch {
      setStatus({
        type: "error",
        message: `We could not submit your enquiry right now. Please try again later or email us directly at ${siteConfig.contact.generalEmail}.`,
      });
    }
  };

  const inputBase =
    "mt-2 block w-full rounded-sm border border-border-subtle bg-white px-4 py-3 text-sm text-heading placeholder:text-slate-400 transition-colors focus:border-corporate-blue focus:outline-none focus:ring-2 focus:ring-corporate-blue/15";

  return (
    <div id="enquiry-form" className="scroll-mt-24 border border-border-subtle bg-white p-7 sm:p-10">
      <div className="border-b border-border-subtle pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
          Enquiry Form
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold text-heading sm:text-3xl">
          Send Us a Message
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-body">
          Complete the form below and select the relevant enquiry type so we can
          review your requirements effectively.
        </p>
      </div>

      {!formEndpoint && (
        <div
          role="note"
          className="mt-6 flex items-start gap-3 border border-blue-200 bg-surface-light px-4 py-3.5 text-xs leading-relaxed text-slate-700"
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-corporate-blue"
            aria-hidden="true"
          />
          <p>
            <strong className="font-semibold text-navy">
              External Form Service Ready:
            </strong>{" "}
            Configure{" "}
            <code className="rounded border border-border-subtle bg-white px-1 py-0.5 font-mono text-[11px] text-navy">
              NEXT_PUBLIC_FORM_ENDPOINT
            </code>{" "}
            to activate live submissions, or contact us directly via{" "}
            <a
              href={`mailto:${siteConfig.contact.generalEmail}`}
              className="font-semibold text-corporate-blue hover:text-navy"
            >
              {siteConfig.contact.generalEmail}
            </a>
            .
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="fullName"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-heading"
            >
              Full Name <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className={inputBase}
            />
          </div>

          <div>
            <label
              htmlFor="companyName"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-heading"
            >
              Company Name
            </label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              autoComplete="organization"
              value={form.companyName}
              onChange={handleChange}
              placeholder="Your organization name"
              className={inputBase}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="emailAddress"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-heading"
            >
              Email Address <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="emailAddress"
              name="emailAddress"
              type="email"
              required
              autoComplete="email"
              value={form.emailAddress}
              onChange={handleChange}
              placeholder="name@company.com"
              className={inputBase}
            />
          </div>

          <div>
            <label
              htmlFor="phoneNumber"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-heading"
            >
              Phone Number <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="phoneNumber"
              name="phoneNumber"
              type="tel"
              required
              autoComplete="tel"
              value={form.phoneNumber}
              onChange={handleChange}
              placeholder="+91 XXXXX XXXXX"
              className={inputBase}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="enquiryType"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-heading"
          >
            Enquiry Type <span className="text-corporate-blue">*</span>
          </label>
          <select
            id="enquiryType"
            name="enquiryType"
            required
            value={form.enquiryType}
            onChange={handleChange}
            className={inputBase}
          >
            <option value="">Select enquiry type</option>
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-heading"
          >
            Message <span className="text-corporate-blue">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            value={form.message}
            onChange={handleChange}
            placeholder="Share details about your business requirements, support needs, career enquiry, or training request..."
            className={inputBase}
          />
        </div>

        {status.type === "success" && (
          <div
            role="status"
            className="flex items-start gap-3 border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-sm text-emerald-900"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <p>{status.message}</p>
          </div>
        )}

        {status.type === "error" && (
          <div
            role="alert"
            className="flex items-start gap-3 border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-900"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            <p>{status.message}</p>
          </div>
        )}

        {status.type === "unconfigured" && (
          <div
            role="status"
            className="space-y-3 border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-amber-950"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <p className="leading-relaxed">{status.message}</p>
            </div>
            <div className="flex flex-wrap gap-3 pl-8">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-sm border border-amber-300 bg-white px-4 py-2 text-xs font-semibold text-heading transition-colors hover:bg-amber-100"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    Enquiry Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Enquiry Summary
                  </>
                )}
              </button>
              <a
                href={`mailto:${siteConfig.contact.generalEmail}?subject=${encodeURIComponent(
                  form.enquiryType || "Business Enquiry"
                )}&body=${encodeURIComponent(buildSummaryText())}`}
                className="inline-flex items-center gap-2 rounded-sm bg-navy px-4 py-2 text-xs font-semibold text-white hover:bg-corporate-blue"
              >
                Open in Email Client
              </a>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={status.type === "submitting"}
            className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-navy px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue disabled:opacity-60"
          >
            {status.type === "submitting" ? "Submitting..." : "Submit Enquiry"}
            <Send className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}
