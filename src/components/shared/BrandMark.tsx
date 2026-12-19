import React from "react";
import { siteConfig } from "@/config/site";

interface BrandMarkProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
  className?: string;
}

export function BrandMark({
  variant = "dark",
  className = "",
}: BrandMarkProps) {
  const isLight = variant === "light";

  if (isLight) {
    // Dark navy footer: display the complete official Trimbis Technology logo lockup
    // inside a crisp white plaque to preserve authentic brand colors and contrast.
    return (
      <span
        className={`inline-flex items-center rounded-sm bg-white px-4 py-3 shadow-sm ${className}`}
      >
        <img
          src="/images/brand/trimbis-logo-full.webp"
          alt={`${siteConfig.brandName} — ${siteConfig.tagline}`}
          width={1709}
          height={879}
          className="h-auto w-[220px] max-w-full object-contain sm:w-[240px]"
        />
      </span>
    );
  }

  // Light header: display the crisp horizontal lockup (T globe + Trimbis Technology®)
  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/images/brand/trimbis-logo-header.webp"
        alt={siteConfig.brandName}
        width={1709}
        height={607}
        className="h-11 w-auto object-contain sm:h-12 lg:h-[52px]"
      />
    </span>
  );
}
