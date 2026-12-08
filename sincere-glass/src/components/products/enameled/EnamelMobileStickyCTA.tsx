"use client";
// SG-ENAMELED-V41-CONVERSION-ENGINE
import { useQuote } from "@/lib/QuoteContext";

export default function EnamelMobileStickyCTA() {
  const { openQuote } = useQuote();

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-brand-dark/95 backdrop-blur border-t border-white/15 px-4 py-3 flex items-center gap-3 shadow-2xl">
      <a
        href="https://wa.me/8613487671210?text=Hi%2C%20I%20need%20a%20factory%20quote%20for%20ceramic%20frit%20%2F%20enameled%20glass."
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 py-2.5 px-3 rounded-lg border border-white/25 text-white text-xs font-semibold text-center"
      >
        WhatsApp Specs
      </a>
      <button
        type="button"
        onClick={() => openQuote("Ceramic Frit Glass")}
        className="flex-[1.3] py-2.5 px-3 rounded-lg bg-brand-accent text-brand-dark text-xs font-bold text-center cursor-pointer"
      >
        Get 24h Factory Quote
      </button>
    </div>
  );
}
