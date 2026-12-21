import React from "react";
import Link from "next/link";
import { Network, ArrowRight } from "lucide-react";

/**
 * Modular organisational structure slot.
 * Displays an honest placeholder until the official management hierarchy is confirmed
 * without inventing department heads, employee counts, or reporting lines.
 */
export function OrgStructurePlaceholder() {
  return (
    <div className="border border-dashed border-corporate-blue/35 bg-surface-light p-8 sm:p-10">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-navy-primary text-bright-blue">
            <Network className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-corporate-blue">
              Organisational Structure
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-heading">
              Formal Hierarchy Pending Confirmation
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-body">
              Our published organisational chart will be enabled here once
              management approves the complete reporting hierarchy. In the
              meantime, you can view our founders and leadership team profiles.
            </p>
          </div>
        </div>
        <Link
          href="/team/"
          className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-navy-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue"
        >
          View Team
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
