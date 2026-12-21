import React from "react";
import { ceoMessageDraft } from "@/data/founders";

/**
 * CEO's Message component.
 * Remains UNPUBLISHED until the client formally approves the CEO's name,
 * official designation, photograph, and message copy.
 */
export function CeoMessageDraft() {
  if (!ceoMessageDraft.isPublished) {
    return null;
  }

  return (
    <section className="border-t border-border-subtle bg-surface-light py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-6 sm:px-8 lg:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-corporate-blue">
          CEO&apos;s Message
        </p>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-body">
          {ceoMessageDraft.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {ceoMessageDraft.authorName && (
          <div className="mt-8 border-t border-border-subtle pt-5">
            <p className="font-display text-base font-bold text-heading">
              {ceoMessageDraft.authorName}
            </p>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-corporate-blue">
              {ceoMessageDraft.authorDesignation}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
