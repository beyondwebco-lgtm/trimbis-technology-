"use client";

import React, { useState } from "react";
import {
  Send,
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
  MessageCircle,
  Info,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";

interface FormState {
  fullName: string;
  companyName: string;
  businessEmail: string;
  phoneNumber: string;
  requiredService: string;
  businessRequirements: string;
}

const initialState: FormState = {
  fullName: "",
  companyName: "",
  businessEmail: "",
  phoneNumber: "",
  requiredService: "",
  businessRequirements: "",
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
  const whatsappNumber = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, "");

  const buildSummaryText = () =>
    [
      `Business Enquiry — ${siteConfig.legalName}`,
      `Full Name: ${form.fullName}`,
      `Company Name: ${form.companyName}`,
      `Business Email: ${form.businessEmail}`,
      `Phone Number: ${form.phoneNumber}`,
      `Required Service: ${form.requiredService}`,
      `Business Requirements: ${form.businessRequirements}`,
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
      // Static-site honesty: never fake a successful form submission when no endpoint is wired.
      setStatus({
        type: "unconfigured",
        message:
          "This static website is prepared for form integration, but no live submission endpoint is currently configured. Please connect NEXT_PUBLIC_FORM_ENDPOINT (e.g., Formspree or Web3Forms) or NEXT_PUBLIC_WHATSAPP_NUMBER before publishing, or copy your enquiry summary below.",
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
          "Thank you. Your business enquiry has been transmitted to the configured endpoint.",
      });
      setForm(initialState);
    } catch {
      setStatus({
        type: "error",
        message:
          "We could not submit your enquiry right now. Please try again later or reach out using the official contact channels listed on this page.",
      });
    }
  };

  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        buildSummaryText()
      )}`
    : "";

  const inputBase =
    "mt-2 block w-full rounded-sm border border-border-subtle bg-white px-4 py-3 text-sm text-heading placeholder:text-slate-400 transition-colors focus:border-corporate-blue focus:outline-none focus:ring-2 focus:ring-corporate-blue/15";

  return (
    <div id="enquiry-form" className="border border-border-subtle bg-white p-7 sm:p-10">
      <div className="border-b border-border-subtle pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
          Business Enquiry
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold text-heading sm:text-3xl">
          Share Your Requirements
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-body">
          Complete the form below to outline your operational, customer support,
          sales, or IT requirements.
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
              Static Site Integration Notice:
            </strong>{" "}
            This enquiry form is ready for connection to a third-party form
            processor (set{" "}
            <code className="rounded bg-white px-1 py-0.5 font-mono text-[11px] text-navy border border-border-subtle">
              NEXT_PUBLIC_FORM_ENDPOINT
            </code>
            ) or WhatsApp Business (set{" "}
            <code className="rounded bg-white px-1 py-0.5 font-mono text-[11px] text-navy border border-border-subtle">
              NEXT_PUBLIC_WHATSAPP_NUMBER
            </code>
            ). Live submissions are disabled until configured.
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
              Company Name <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              required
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
              htmlFor="businessEmail"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-heading"
            >
              Business Email <span className="text-corporate-blue">*</span>
            </label>
            <input
              id="businessEmail"
              name="businessEmail"
              type="email"
              required
              autoComplete="email"
              value={form.businessEmail}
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
            htmlFor="requiredService"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-heading"
          >
            Required Service <span className="text-corporate-blue">*</span>
          </label>
          <select
            id="requiredService"
            name="requiredService"
            required
            value={form.requiredService}
            onChange={handleChange}
            className={inputBase}
          >
            <option value="">Select a service area</option>
            {servicesData.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Multiple / Integrated Services">
              Multiple / Integrated Services
            </option>
            <option value="General Business Enquiry">
              General Business Enquiry
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="businessRequirements"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-heading"
          >
            Business Requirements <span className="text-corporate-blue">*</span>
          </label>
          <textarea
            id="businessRequirements"
            name="businessRequirements"
            rows={5}
            required
            value={form.businessRequirements}
            onChange={handleChange}
            placeholder="Briefly describe your operational goals, expected volumes, preferred channels, or project scope..."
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
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-navy px-4 py-2 text-xs font-semibold text-white hover:bg-corporate-blue"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Continue on WhatsApp
                </a>
              )}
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

          {whatsappHref && formEndpoint && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-border-subtle bg-surface-light px-6 py-3.5 text-sm font-semibold text-heading transition-colors hover:border-corporate-blue hover:text-corporate-blue"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Send via WhatsApp
            </a>
          )}
        </div>
      </form>
    </div>
  );
}
