"use client";

import Link from "next/link";
import { trackQuoteClick } from "@/lib/analytics/ga4";

type CTAButtonProps = {
  href: string;
  label: string;
  variant?: "accent" | "ink" | "line";
  className?: string;
  /** When set and href is /contact, sends quote_click with this location (e.g. "hero", "header"). */
  trackQuoteLocation?: string;
};

export default function CTAButton({ href, label, variant = "accent", className = "", trackQuoteLocation }: CTAButtonProps) {
  const isQuote = trackQuoteLocation && href.endsWith("/contact");
  return (
    <Link
      href={href}
      className={`btn btn-${variant} ${className}`}
      onClick={() => isQuote && trackQuoteClick(trackQuoteLocation)}
    >
      {label}
    </Link>
  );
}
