import type { Metadata } from 'next';

// SG-GSC-OPT-202612-V1
export const metadata: Metadata = {
  title: "Insulated Glazing & IGU Manufacturer China | Double & Triple",
  description: "Factory-direct insulated glazing (IGU) from Wuhan, China. Solar-control Low-E, 90%+ argon fill, dual seal, up to 3.3x15m. 3C certified, 24h FOB quote.",
  openGraph: {
    title: "Insulated Glazing & IGU Manufacturer China - Sincere Glass",
    description: "Double & triple insulated glazing units (IGU) with solar-control Low-E, 90%+ argon fill, and dual seal. 3C certified, Wuhan factory direct.",
    url: "https://sincereglass.com/products/insulated-glass",
    images: [{ url: "https://sincereglass.com/images/products/insulated.jpg" }],
  },
};

export default function InsulatedGlassLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
