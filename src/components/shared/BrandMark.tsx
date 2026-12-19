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
    // prominently inside a crisp white card to preserve exact brand colors and legibility.
    return (
      <span
        className={`inline-flex items-center overflow-hidden rounded-sm bg-white p-3 shadow-md ${className}`}
      >
        <img
          src="/images/brand/trimbis-logo-footer.webp"
          alt={`${siteConfig.brandName} — ${siteConfig.tagline}`}
          width={1600}
          height={800}
          className="h-auto w-[270px] max-w-full object-contain sm:w-[300px]"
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
