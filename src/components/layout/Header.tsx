"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X, ArrowRight, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";
import { BrandMark } from "@/components/shared/BrandMark";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { trackEvent } from "@/lib/analytics";

type DropdownKey = "company" | "services" | "global";

function isActivePath(pathname: string, href: string): boolean {
  const cleanCurrent = pathname.replace(/\/+$/, "") || "/";
  const cleanTarget = href.split("#")[0].replace(/\/+$/, "") || "/";
  if (cleanTarget === "/") return cleanCurrent === "/";
  return cleanCurrent === cleanTarget || cleanCurrent.startsWith(`${cleanTarget}/`);
}

export function Header() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<DropdownKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<DropdownKey | null>(null);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const headerRef = useRef<HTMLElement>(null);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpenMenu(null);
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
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpenMenu(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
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
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const toggleDropdown = (key: DropdownKey) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-border-subtle bg-white/98 shadow-[0_8px_30px_rgba(7,27,51,0.08)] backdrop-blur-md"
          : "border-b border-border-subtle bg-white"
      }`}
    >
      {/* Top Contact Bar */}
      <div className="hidden bg-navy text-slate-200 md:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-6 text-[11.5px] sm:px-8 lg:px-12">
          <div className="flex items-center gap-5">
            <a
              href={siteConfig.contact.primaryPhoneHref}
              onClick={() => trackEvent("phone_click", { location: "header_bar" })}
              className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-bright-blue"
            >
              <Phone className="h-3 w-3 text-bright-blue" aria-hidden="true" />
              {siteConfig.contact.primaryPhone}
            </a>
            <a
              href={siteConfig.contact.secondaryPhoneHref}
              onClick={() => trackEvent("phone_click", { location: "header_bar" })}
              className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-bright-blue"
            >
              <Phone className="h-3 w-3 text-bright-blue" aria-hidden="true" />
              {siteConfig.contact.secondaryPhone}
            </a>
            <a
              href={`mailto:${siteConfig.contact.businessEmail}`}
              onClick={() => trackEvent("email_click", { location: "header_bar" })}
              className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-bright-blue"
            >
              <Mail className="h-3 w-3 text-bright-blue" aria-hidden="true" />
              {siteConfig.contact.businessEmail}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden text-[10.5px] font-medium uppercase tracking-[0.16em] text-slate-400 lg:inline">
              {siteConfig.tagline}
            </span>
            <SocialLinks variant="light" size="sm" />
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-corporate-blue"
          aria-label={`${siteConfig.brandName} — Home`}
        >
          <BrandMark variant="dark" />
        </Link>

        {/* Desktop Single-Line Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          {siteConfig.navigation.map((item) => {
            const active =
              isActivePath(pathname, item.href) ||
              (item.dropdownKey === "company" &&
                siteConfig.companyMenu.some((link) =>
                  isActivePath(pathname, link.href)
                )) ||
              (item.dropdownKey === "global" &&
                siteConfig.globalMenu.some((link) =>
                  isActivePath(pathname, link.href)
                ));

            if (item.dropdownKey) {
              const key = item.dropdownKey;
              const isOpen = openMenu === key;

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(key)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      className={`relative inline-flex items-center gap-0.5 whitespace-nowrap px-2.5 py-2 text-[13.5px] font-medium transition-colors xl:px-3 xl:text-[14px] ${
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
                          toggleDropdown(key);
                        }}
                        aria-expanded={isOpen}
                        aria-haspopup="menu"
                        aria-label={`Toggle ${item.label} menu`}
                        className="ml-0.5 inline-flex items-center justify-center rounded-sm p-0.5 text-current"
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-2.5 -bottom-[25px] h-[2px] bg-corporate-blue"
                        />
                      )}
                    </Link>
                  </div>

                  <AnimatePresence>
                    {isOpen && key === "company" && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        role="menu"
                        className="absolute left-0 top-full w-[380px] pt-4"
                      >
                        <div className="border border-border-subtle bg-white p-2.5 shadow-[0_24px_60px_rgba(7,27,51,0.14)]">
                          {siteConfig.companyMenu.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              role="menuitem"
                              className="group block rounded-sm px-3.5 py-2.5 transition-colors hover:bg-surface-light"
                            >
                              <span className="block font-display text-[13.5px] font-semibold text-heading group-hover:text-corporate-blue">
                                {sub.label}
                              </span>
                              {sub.description && (
                                <span className="mt-0.5 block text-[11.5px] text-body">
                                  {sub.description}
                                </span>
                              )}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {isOpen && key === "services" && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        role="menu"
                        className="absolute left-1/2 top-full w-[620px] -translate-x-1/2 pt-4"
                      >
                        <div className="border border-border-subtle bg-white p-3 shadow-[0_24px_60px_rgba(7,27,51,0.14)]">
                          <div className="grid grid-cols-2 gap-1">
                            {servicesData.map((service) => {
                              const serviceActive = isActivePath(pathname, service.href);
                              return (
                                <Link
                                  key={service.slug}
                                  href={service.href}
                                  role="menuitem"
                                  className={`group flex items-start gap-3 rounded-sm p-3 transition-colors ${
                                    serviceActive ? "bg-surface-light" : "hover:bg-surface-light"
                                  }`}
                                >
                                  <span
                                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                                      serviceActive
                                        ? "border-corporate-blue bg-corporate-blue text-white"
                                        : "border-border-subtle bg-white text-navy-primary group-hover:border-corporate-blue group-hover:text-corporate-blue"
                                    }`}
                                  >
                                    <ServiceIcon icon={service.icon} className="h-4 w-4" />
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block font-display text-[13.5px] font-semibold leading-snug text-heading group-hover:text-corporate-blue">
                                      {service.shortTitle}
                                    </span>
                                    <span className="mt-0.5 block text-[11.5px] text-body">
                                      Service {service.number}
                                    </span>
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                          <div className="mt-2 flex items-center justify-between border-t border-border-subtle px-3 pb-1 pt-3">
                            <Link
                              href="/partnership/?type=proposal"
                              className="text-xs font-semibold text-navy-primary hover:text-corporate-blue"
                            >
                              Request a Proposal
                            </Link>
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

                    {isOpen && key === "global" && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        role="menu"
                        className="absolute right-0 top-full w-[340px] pt-4"
                      >
                        <div className="border border-border-subtle bg-white p-2.5 shadow-[0_24px_60px_rgba(7,27,51,0.14)]">
                          {siteConfig.globalMenu.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              role="menuitem"
                              className="group block rounded-sm px-3.5 py-2.5 transition-colors hover:bg-surface-light"
                            >
                              <span className="block font-display text-[13.5px] font-semibold text-heading group-hover:text-corporate-blue">
                                {sub.label}
                              </span>
                              {sub.description && (
                                <span className="mt-0.5 block text-[11.5px] text-body">
                                  {sub.description}
                                </span>
                              )}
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
                className={`relative whitespace-nowrap px-2.5 py-2 text-[13.5px] font-medium transition-colors xl:px-3 xl:text-[14px] ${
                  active ? "text-corporate-blue" : "text-heading hover:text-corporate-blue"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2.5 -bottom-[25px] h-[2px] bg-corporate-blue"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Prominent Let's Connect + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/contact/"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm bg-navy-primary px-3.5 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-corporate-blue sm:px-5 sm:py-2.5 sm:text-[13.5px]"
          >
            Let&apos;s Connect
            <ArrowRight className="hidden h-3.5 w-3.5 sm:inline" aria-hidden="true" />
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

      {/* Mobile Drawer */}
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
            <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col px-6 py-5 sm:px-8">
              {siteConfig.navigation.map((item) => {
                const active = isActivePath(pathname, item.href);

                if (item.dropdownKey) {
                  const key = item.dropdownKey;
                  const expanded = mobileSubmenu === key;
                  const items =
                    key === "company"
                      ? siteConfig.companyMenu
                      : key === "global"
                        ? siteConfig.globalMenu
                        : servicesData.map((s) => ({
                            label: s.shortTitle,
                            href: s.href,
                          }));

                  return (
                    <div key={item.label} className="border-b border-border-subtle/80 py-2">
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
                          onClick={() => setMobileSubmenu(expanded ? null : key)}
                          aria-expanded={expanded}
                          aria-label={`Expand ${item.label}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-navy hover:bg-surface-light"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              expanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>
                      <AnimatePresence>
                        {expanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="mb-2 mt-1 flex flex-col gap-1 border-l-2 border-corporate-blue/30 pl-4">
                              {items.map((sub) => (
                                <Link
                                  key={sub.href}
                                  href={sub.href}
                                  className="py-2 text-sm text-body hover:text-corporate-blue"
                                >
                                  {sub.label}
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
                    className={`border-b border-border-subtle/80 py-4 text-base font-medium ${
                      active ? "text-corporate-blue" : "text-heading hover:text-corporate-blue"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-5 space-y-2 border-t border-border-subtle pt-4 text-xs text-body">
                <a
                  href={siteConfig.contact.primaryPhoneHref}
                  className="flex items-center gap-2 font-medium text-heading"
                >
                  <Phone className="h-3.5 w-3.5 text-corporate-blue" />
                  {siteConfig.contact.primaryPhone}
                </a>
                <a
                  href={siteConfig.contact.secondaryPhoneHref}
                  className="flex items-center gap-2 font-medium text-heading"
                >
                  <Phone className="h-3.5 w-3.5 text-corporate-blue" />
                  {siteConfig.contact.secondaryPhone}
                </a>
                <a
                  href={`mailto:${siteConfig.contact.businessEmail}`}
                  className="flex items-center gap-2 font-medium text-heading"
                >
                  <Mail className="h-3.5 w-3.5 text-corporate-blue" />
                  {siteConfig.contact.businessEmail}
                </a>
              </div>

              <div className="pt-5">
                <Link
                  href="/partnership/?type=proposal"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-corporate-blue px-6 py-3.5 text-sm font-semibold text-white hover:bg-corporate-blue-dark"
                >
                  Request a Proposal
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
