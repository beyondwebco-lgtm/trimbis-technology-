"use client";

import React, { useState } from "react";
import { ChevronDown, Clock } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { credentialSlots } from "@/data/certifications";

export function CredentialAccordion() {
  const [openId, setOpenId] = useState<string | null>(credentialSlots[0]?.id ?? null);

  return (
    <div className="divide-y divide-border-subtle border border-border-subtle bg-white">
      {credentialSlots.map((slot) => {
        const isOpen = openId === slot.id;
        return (
          <div key={slot.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : slot.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-surface-light"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-corporate-blue">
                  {slot.category}
                </p>
                <p className="mt-1 font-display text-base font-bold text-heading">
                  {slot.title}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="hidden items-center gap-1.5 rounded-sm border border-border-subtle bg-surface-light px-2.5 py-1 text-[11px] font-semibold text-slate-600 sm:inline-flex">
                  <Clock className="h-3 w-3 text-corporate-blue" aria-hidden="true" />
                  {slot.status}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-navy transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-border-subtle/70 bg-surface-light/60 px-6 py-5 text-sm leading-relaxed text-body">
                    <p>{slot.summary}</p>
                    {slot.details && <p className="mt-2">{slot.details}</p>}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
