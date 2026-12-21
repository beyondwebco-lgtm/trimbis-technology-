"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Copy, Check, Info } from "lucide-react";
import type { SubmissionResult } from "@/lib/forms";

export function FormIntegrationNotice({
  configured,
  routingTarget,
  extraNote,
}: {
  configured: boolean;
  routingTarget: string;
  extraNote?: string;
}) {
  if (configured) return null;

  return (
    <div
      role="note"
      className="mb-6 flex items-start gap-3 border border-corporate-blue/25 bg-surface-light px-4 py-3.5 text-xs leading-relaxed text-slate-700"
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-corporate-blue" aria-hidden="true" />
      <p>
        <strong className="font-semibold text-navy">Integration Pending:</strong>{" "}
        This form is validated client-side and prepared for connection to a
        secure external endpoint routing to{" "}
        <a
          href={`mailto:${routingTarget}`}
          className="font-semibold text-corporate-blue hover:underline"
        >
          {routingTarget}
        </a>
        . Live submissions remain disabled until configured.
        {extraNote ? ` ${extraNote}` : ""}
      </p>
    </div>
  );
}

export function FormStatusAlert({
  result,
  summaryText,
  fallbackEmail,
  subject,
}: {
  result: SubmissionResult | null;
  summaryText: string;
  fallbackEmail: string;
  subject: string;
}) {
  const [copied, setCopied] = useState(false);

  if (!result) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (result.status === "success") {
    return (
      <div
        role="status"
        className="flex items-start gap-3 border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-sm text-emerald-900"
      >
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
        <p>{result.message}</p>
      </div>
    );
  }

  if (result.status === "error") {
    return (
      <div
        role="alert"
        className="flex items-start gap-3 border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-900"
      >
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
        <p>{result.message}</p>
      </div>
    );
  }

  return (
    <div
      role="status"
      className="space-y-3 border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-amber-950"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
        <p className="leading-relaxed">{result.message}</p>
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
              Summary Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy Summary
            </>
          )}
        </button>
        <a
          href={`mailto:${fallbackEmail}?subject=${encodeURIComponent(
            subject
          )}&body=${encodeURIComponent(summaryText)}`}
          className="inline-flex items-center gap-2 rounded-sm bg-navy px-4 py-2 text-xs font-semibold text-white hover:bg-corporate-blue"
        >
          Open in Email Client
        </a>
      </div>
    </div>
  );
}

export const formInputClass =
  "mt-2 block w-full rounded-sm border border-border-subtle bg-white px-4 py-3 text-sm text-heading placeholder:text-slate-400 transition-colors focus:border-corporate-blue focus:outline-none focus:ring-2 focus:ring-corporate-blue/15";

export const formLabelClass =
  "block text-xs font-semibold uppercase tracking-[0.12em] text-heading";

export const formErrorClass = "mt-1.5 text-xs font-medium text-red-600";
