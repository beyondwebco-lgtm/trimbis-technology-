"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";
import { BrandMark } from "@/components/shared/BrandMark";
import { ServiceIcon } from "@/components/shared/ServiceIcon";

function isActivePath(pathname: string, href: string): boolean {
  const cleanCurrent = pathname.replace(/\/+$/, "") || "/";
  const cleanTarget = href.replace(/\/+$/, "") || "/";
  if (cleanTarget === "/") return cleanCurrent === "/";
  return cleanCurrent === cleanTarget || cleanCurrent.startsWith(`${cleanTarget}/`);
}

export function Header() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const dropdownRef = useRef<HTMLDivElement>(null);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setDropdownOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-border-subtle bg-white/97 shadow-[0_6px_28px_rgba(7,27,51,0.06)] backdrop-blur-md"
          : "border-b border-border-subtle/80 bg-white"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
        {/* Left: Brand */}
        <Link
          href="/"
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-corporate-blue"
          aria-label={`${siteConfig.brandName} — Home`}
        >
          <BrandMark variant="dark" showTagline />
        </Link>

        {/* Center: Desktop Single-Line Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          {siteConfig.navigation.map((item) => {
            const active = isActivePath(pathname, item.href);

            if (item.hasDropdown) {
              return (
                <div
                  key={item.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      className={`relative inline-flex items-center gap-1 whitespace-nowrap px-2.5 py-2 text-[13.5px] font-medium transition-colors xl:px-3 xl:text-[14px] ${
                        active
                          ? "text-corporate-blue"
                          : "text-heading hover:text-corporate-blue"
                      }`}
                    >
                      {item.label}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setDropdownOpen((prev) => !prev);
                        }}
                        aria-expanded={dropdownOpen}
                        aria-haspopup="menu"
                        aria-label="Toggle services submenu"
                        className="ml-0.5 inline-flex items-center justify-center rounded-sm p-0.5 text-current"
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            dropdownOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-3 -bottom-[26px] h-[2px] bg-corporate-blue"
                        />
                      )}
                    </Link>
                  </div>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        role="menu"
                        className="absolute left-1/2 top-full w-[580px] -translate-x-1/2 pt-4"
                      >
                        <div className="border border-border-subtle bg-white p-3 shadow-[0_24px_60px_rgba(7,27,51,0.12)]">
                          <div className="grid grid-cols-2 gap-1">
                            {servicesData.map((service) => {
                              const serviceActive = isActivePath(
                                pathname,
                                service.href
                              );
                              return (
                                <Link
                                  key={service.slug}
                                  href={service.href}
                                  role="menuitem"
                                  className={`group flex items-start gap-3 rounded-sm p-3 transition-colors ${
                                    serviceActive
                                      ? "bg-surface-light text-corporate-blue"
                                      : "hover:bg-surface-light"
                                  }`}
                                >
                                  <span
                                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                                      serviceActive
                                        ? "border-corporate-blue/30 bg-corporate-blue text-white"
                                        : "border-border-subtle bg-white text-navy group-hover:border-corporate-blue group-hover:text-corporate-blue"
                                    }`}
                                  >
                                    <ServiceIcon
                                      icon={service.icon}
                                      className="h-4 w-4"
                                    />
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block font-display text-[13.5px] font-semibold leading-snug text-heading group-hover:text-corporate-blue">
                                      {service.shortTitle}
                                    </span>
                                    <span className="mt-0.5 block text-[12px] leading-snug text-body">
                                      Service {service.number}
                                    </span>
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                          <div className="mt-2 flex items-center justify-between border-t border-border-subtle px-3 pb-1 pt-3">
                            <span className="text-xs font-medium text-body">
                              Integrated BPO &amp; IT capabilities
                            </span>
                            <Link
                              href="/services/"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-corporate-blue hover:text-navy"
                            >
                              View All Services
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap px-2.5 py-2 text-[13.5px] font-medium transition-colors xl:px-3 xl:text-[14px] ${
                  active
                    ? "text-corporate-blue"
                    : "text-heading hover:text-corporate-blue"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-[26px] h-[2px] bg-corporate-blue"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact/"
            className="hidden items-center gap-2 whitespace-nowrap rounded-sm bg-navy px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-corporate-blue lg:inline-flex"
          >
            Let&apos;s Connect
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border-subtle text-navy transition-colors hover:bg-surface-light lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-border-subtle bg-white lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-7xl flex-col px-6 py-5 sm:px-8"
            >
              {siteConfig.navigation.map((item) => {
                const active = isActivePath(pathname, item.href);

                if (item.hasDropdown) {
                  return (
                    <div
                      key={item.href}
                      className="border-b border-border-subtle/70 py-2"
                    >
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          className={`py-2 text-base font-medium ${
                            active ? "text-corporate-blue" : "text-heading"
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen((prev) => !prev)}
                          aria-expanded={mobileServicesOpen}
                          aria-label="Expand services list"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-navy hover:bg-surface-light"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              mobileServicesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>

                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="mb-2 mt-1 flex flex-col gap-1 border-l-2 border-corporate-blue/25 pl-4">
                              {servicesData.map((service) => (
                                <Link
                                  key={service.slug}
                                  href={service.href}
                                  className={`py-2 text-sm transition-colors ${
                                    isActivePath(pathname, service.href)
                                      ? "font-semibold text-corporate-blue"
                                      : "text-body hover:text-corporate-blue"
                                  }`}
                                >
                                  {service.shortTitle}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`border-b border-border-subtle/70 py-4 text-base font-medium transition-colors ${
                      active ? "text-corporate-blue" : "text-heading hover:text-corporate-blue"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-5">
                <Link
                  href="/contact/"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-navy px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue"
                >
                  Let&apos;s Connect
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
