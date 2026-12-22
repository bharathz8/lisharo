import { BRAND } from "@/config/brand";
import Image from "next/image";

interface BrandWordmarkProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "footer";
  showSubmark?: boolean;
}

/**
 * Temporary typographic LISHARO wordmark.
 * Automatically swaps to an SVG logo if BRAND.logo.svgPath is configured.
 */
export function BrandWordmark({
  className = "",
  size = "md",
  showSubmark = false,
}: BrandWordmarkProps) {
  if (BRAND.logo.svgPath) {
    return (
      <Image
        src={BRAND.logo.svgPath}
        alt={BRAND.logo.alt}
        width={160}
        height={40}
        className={className}
        priority
      />
    );
  }

  const sizeClasses = {
    sm: "text-lg tracking-[0.26em]",
    md: "text-xl sm:text-2xl tracking-[0.28em]",
    lg: "text-3xl sm:text-4xl tracking-[0.3em]",
    footer: "text-[clamp(3.25rem,11vw,11rem)] tracking-[0.18em] leading-none",
  }[size];

  return (
    <span className={`inline-flex flex-col ${className}`}>
      <span
        className={`font-serif font-medium uppercase text-charcoal select-none ${sizeClasses}`}
      >
        {BRAND.logo.wordmark}
      </span>
      {showSubmark && (
        <span className="font-mono text-[10px] tracking-[0.24em] text-muted uppercase mt-1">
          {BRAND.logo.submark}
        </span>
      )}
    </span>
  );
}

