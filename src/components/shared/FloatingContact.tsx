"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Phone, Mail, MessageSquare, X } from "lucide-react";
import { siteConfig } from "@/config/site";

function WhatsAppGlyph({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z" />
    </svg>
  );
}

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
      label: `WhatsApp: ${siteConfig.contact.primaryPhone}`,
      sublabel: "Chat on WhatsApp",
      href: siteConfig.contact.whatsappHref,
      external: true,
      icon: "whatsapp" as const,
    },
    {
      label: `Call: ${siteConfig.contact.primaryPhone}`,
      sublabel: "Primary Number",
      href: siteConfig.contact.primaryPhoneHref,
      external: false,
      icon: "phone" as const,
    },
    {
      label: `Call: ${siteConfig.contact.secondaryPhone}`,
      sublabel: "Secondary Number",
      href: siteConfig.contact.secondaryPhoneHref,
      external: false,
      icon: "phone" as const,
    },
    {
      label: `Email: ${siteConfig.contact.supportEmail}`,
      sublabel: "Customer Support",
      href: `mailto:${siteConfig.contact.supportEmail}`,
      external: false,
      icon: "mail" as const,
    },
  ];

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6"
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
            className="w-[290px] overflow-hidden border border-border-subtle bg-white shadow-[0_20px_50px_rgba(7,27,51,0.18)] sm:w-[310px]"
          >
            <div className="bg-navy px-5 py-3.5 text-white">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-bright-blue">
                Quick Connect
              </p>
              <p className="mt-0.5 font-display text-sm font-semibold">
                {siteConfig.brandName}
              </p>
            </div>
            <div className="divide-y divide-border-subtle/80">
              {options.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  onClick={() => setOpen(false)}
                  className="group flex items-center gap-3.5 px-5 py-3.5 transition-colors hover:bg-surface-light"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                      item.icon === "whatsapp"
                        ? "border-[#25D366]/30 bg-[#25D366]/10 text-[#1DA851] group-hover:border-[#25D366] group-hover:bg-[#25D366] group-hover:text-white"
                        : "border-border-subtle bg-surface-light text-corporate-blue group-hover:border-corporate-blue group-hover:bg-corporate-blue group-hover:text-white"
                    }`}
                  >
                    {item.icon === "whatsapp" ? (
                      <WhatsAppGlyph className="h-4 w-4" />
                    ) : item.icon === "phone" ? (
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    )}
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
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Direct WhatsApp Symbol Button */}
      <a
        href={siteConfig.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp (${siteConfig.contact.primaryPhone})`}
        title={`WhatsApp: ${siteConfig.contact.primaryPhone}`}
        className="inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_26px_rgba(37,211,102,0.42)] transition-all duration-200 hover:scale-105 hover:bg-[#1DA851] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
      >
        <WhatsAppGlyph className="h-7 w-7" />
      </a>

      {/* Quick Connect Drawer Toggle */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="floating-contact-panel"
        aria-label={open ? "Close contact options" : "Open quick contact options"}
        className="inline-flex h-13 items-center gap-2.5 rounded-full bg-corporate-blue px-5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(0,118,207,0.38)] transition-all duration-200 hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-corporate-blue"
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
