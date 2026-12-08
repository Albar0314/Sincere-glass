"use client";
// SG-PRODUCT-CTA-FIX-V1
import { useQuote } from "@/lib/QuoteContext";

export default function QuoteButton({
  product = "",
  label = "Get a Free Quote",
  className = "px-7 py-3.5 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-semibold rounded-md transition-colors cursor-pointer",
}: {
  product?: string;
  label?: string;
  className?: string;
}) {
  const { openQuote } = useQuote();
  return (
    <button type="button" onClick={() => openQuote(product)} className={className}>
      {label}
    </button>
  );
}
