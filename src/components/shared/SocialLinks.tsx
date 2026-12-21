import React from "react";
import { siteConfig } from "@/config/site";

export function SocialLinks({
  variant = "light",
  size = "sm",
}: {
  variant?: "light" | "dark";
  size?: "sm" | "md";
}) {
  const links = [
    { key: "linkedin", label: "LinkedIn", href: siteConfig.social.linkedin },
    { key: "instagram", label: "Instagram", href: siteConfig.social.instagram },
    { key: "facebook", label: "Facebook", href: siteConfig.social.facebook },
    { key: "youtube", label: "YouTube", href: siteConfig.social.youtube },
    { key: "x", label: "X", href: siteConfig.social.x },
  ].filter((item) => Boolean(item.href));

  if (links.length === 0) return null;

  const isLight = variant === "light";
  const boxClass =
    size === "sm"
      ? "h-6 px-2 text-[10.5px]"
      : "h-8 px-2.5 text-xs";

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Official social media profiles">
      {links.map((item) => (
        <a
          key={item.key}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${siteConfig.brandName} on ${item.label}`}
          className={`inline-flex items-center justify-center rounded-sm border font-semibold transition-colors ${boxClass} ${
            isLight
              ? "border-white/20 text-slate-200 hover:border-bright-blue hover:text-white"
              : "border-border-subtle text-navy hover:border-corporate-blue hover:text-corporate-blue"
          }`}
        >
          {item.label}
        </a>
      ))}
    </div>
  );
}
