// SG-GSC-OPT-202612-V1
import type { Metadata } from "next";
import { makeAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Vidrio Insulado y Doble Acristalamiento (DVH) | Fabricante",
  description: "Fabricante directo de vidrio insulado (DVH/IGU) en Wuhan, China. Control solar Low-E, argón 90%, doble sello, hasta 3.3x15m. Certificación 3C y cotización 24h.",
  openGraph: {
    title: "Vidrio Insulado (DVH/IGU) | Fabricante en China - Sincere Glass",
    description: "Unidades de doble y triple acristalamiento (DVH) con Low-E de control solar, relleno de argón 90% y doble sello. Plazo 10-18 días desde fábrica en Wuhan.",
    url: "https://sincereglass.com/es/products/insulated-glass",
    images: [{ url: "https://sincereglass.com/images/products/insulated.jpg" }],
  },
  alternates: makeAlternates("/products/insulated-glass", "es"),
};

export default function EsInsulatedGlassLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
