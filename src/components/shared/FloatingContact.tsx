"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Phone, Mail, MessageSquare, X } from "lucide-react";
import { siteConfig } from "@/config/site";

export function FloatingContact() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const options = [
    {
      label: `Call: ${siteConfig.contact.primaryPhone}`,
      sublabel: "Primary Number",
      href: siteConfig.contact.primaryPhoneHref,
      icon: Phone,
    },
    {
      label: `Call: ${siteConfig.contact.secondaryPhone}`,
      sublabel: "Secondary Number",
      href: siteConfig.contact.secondaryPhoneHref,
      icon: Phone,
    },
    {
      label: `Email: ${siteConfig.contact.supportEmail}`,
      sublabel: "Customer Support",
      href: `mailto:${siteConfig.contact.supportEmail}`,
      icon: Mail,
    },
  ];

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end sm:bottom-6 sm:right-6"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            id="floating-contact-panel"
            role="region"
            aria-label="Quick contact options"
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.97 }
            }
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[290px] overflow-hidden border border-border-subtle bg-white shadow-[0_20px_50px_rgba(7,27,51,0.18)] sm:w-[310px]"
          >
            <div className="bg-navy px-5 py-3.5 text-white">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-teal-accent">
                Quick Connect
              </p>
              <p className="mt-0.5 font-display text-sm font-semibold">
                {siteConfig.brandName}
              </p>
            </div>
            <div className="divide-y divide-border-subtle/80">
              {options.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-center gap-3.5 px-5 py-3.5 transition-colors hover:bg-surface-light"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-border-subtle bg-surface-light text-corporate-blue transition-colors group-hover:border-corporate-blue group-hover:bg-corporate-blue group-hover:text-white">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] font-semibold text-heading group-hover:text-corporate-blue">
                        {item.label}
                      </span>
                      <span className="block text-[11px] text-slate-500">
                        {item.sublabel}
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="floating-contact-panel"
        aria-label={open ? "Close contact options" : "Open quick contact options"}
        className="inline-flex h-13 items-center gap-2.5 rounded-full bg-corporate-blue px-5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(20,86,232,0.38)] transition-all duration-200 hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-corporate-blue"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <MessageSquare className="h-5 w-5" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">{open ? "Close" : "Contact Us"}</span>
      </button>
    </div>
  );
}
