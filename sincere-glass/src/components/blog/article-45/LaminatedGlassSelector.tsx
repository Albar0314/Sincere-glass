"use client";
// SG-ART45-LAMINATED-PILLAR-V1
import { useState, useMemo } from "react";
import { useQuote } from "@/lib/QuoteContext";

type ZoneKey = "curtain-wall" | "skylight-canopy" | "frameless-balustrade" | "acoustic-facade" | "jumbo-lobby";
type ClimateKey = "middle-east" | "southeast-asia" | "latam-coastal" | "temperate";

interface ZoneSpec {
  key: ZoneKey;
  label: string;
  interlayer: "Standard PVB" | "Acoustic PVB" | "SGP Structural";
  recommendedMakeup: string;
  totalMm: number;
  glassMm: number;
  interlayerKg: number;
  fobMin: number;
  fobMax: number;
  codeNote: string;
  thirdOption: string;
  requiresHST: boolean;
}

const ZONES: ZoneSpec[] = [
  {
    key: "curtain-wall",
    label: "High-Rise Curtain Wall / Facade",
    interlayer: "Standard PVB",
    recommendedMakeup: "8T + 1.52 PVB + 8T (or HS+HS)",
    totalMm: 17.52,
    glassMm: 16,
    interlayerKg: 1.63,
    fobMin: 40,
    fobMax: 54,
    codeNote: "Heat-strengthened (HS) plies hold rigid in the frame if cracked; add Low-E IGU outboard for solar control.",
    thirdOption: "Pair laminated inboard with tempered Low-E outboard as a laminated IGU (6T Low-E + 12Ar + 6T.1.52PVB.6T).",
    requiresHST: true,
  },
  {
    key: "skylight-canopy",
    label: "Overhead Skylight / Entrance Canopy",
    interlayer: "SGP Structural",
    recommendedMakeup: "10T + 1.52 SGP + 10T",
    totalMm: 21.52,
    glassMm: 20,
    interlayerKg: 1.5,
    fobMin: 72,
    fobMax: 98,
    codeNote: "Mandatory post-breakage retention under IBC 2405, EN 14449 & GB 15763.3. SGP prevents wet-edge delamination.",
    thirdOption: "For lower spans on 4-side supported frames, 8HS + 1.52 PVB + 8HS cuts interlayer cost by ~35%.",
    requiresHST: true,
  },
  {
    key: "frameless-balustrade",
    label: "Frameless Balustrade / Guardrail (Exposed Edge)",
    interlayer: "SGP Structural",
    recommendedMakeup: "8T + 1.52 SGP + 8T (or 10T+1.52SGP+10T)",
    totalMm: 17.52,
    glassMm: 16,
    interlayerKg: 1.5,
    fobMin: 64,
    fobMax: 88,
    codeNote: "Exposed exterior edges in humid climates blister standard PVB within 2-5 years. SGP resists edge moisture.",
    thirdOption: "Indoor dry balustrades can drop to 8T + 1.52 clear PVB + 8T with polished edges to save ~$22/m2.",
    requiresHST: true,
  },
  {
    key: "acoustic-facade",
    label: "Airport / Highway Hotel Acoustic Glazing",
    interlayer: "Acoustic PVB",
    recommendedMakeup: "6T + 0.76 Acoustic PVB + 8T (Asymmetric)",
    totalMm: 14.76,
    glassMm: 14,
    interlayerKg: 0.82,
    fobMin: 38,
    fobMax: 52,
    codeNote: "Asymmetric glass thickness + viscoelastic acoustic PVB suppresses the 1,600-3,150 Hz coincidence dip (STC 39-42).",
    thirdOption: "Combine asymmetric acoustic laminated with a 16 mm argon cavity (Acoustic Laminated IGU) to reach STC 45+.",
    requiresHST: false,
  },
  {
    key: "jumbo-lobby",
    label: "Jumbo Commercial Lobby / Structural Fin (>3.6 m)",
    interlayer: "SGP Structural",
    recommendedMakeup: "12T + 1.52 SGP + 12T (+ 3-Ply Fins)",
    totalMm: 25.52,
    glassMm: 24,
    interlayerKg: 1.5,
    fobMin: 88,
    fobMax: 145,
    codeNote: "Processed in our 3.3 m x 15 m Wuhan jumbo autoclave. Mandatory EN 14179 HST and Open-Top welded steel A-frame.",
    thirdOption: "Keep panel width <= 2,400 mm and height <= 3,660 mm if you want standard 40'HQ freight instead of Open-Top.",
    requiresHST: true,
  },
];

const CLIMATES: { key: ClimateKey; label: string; advice: string; uplift: number }[] = [
  {
    key: "middle-east",
    label: "Middle East GCC (High Sun / Heat)",
    advice: "High thermal stress: specify EN 14179 HST on tempered plies; pair with Low-E IGU for SHGC <= 0.28; SABER docs supported.",
    uplift: 1.06,
  },
  {
    key: "southeast-asia",
    label: "Southeast Asia (High Humidity / ASEAN)",
    advice: "High moisture edge risk: avoid exposed PVB outdoors (use SGP or sealed frames); export with anti-mold foil & FORM E.",
    uplift: 1.04,
  },
  {
    key: "latam-coastal",
    label: "Latin America (Coastal / Seismic)",
    advice: "Seismic drift & coastal wind: SGP or thick 1.52-2.28 mm PVB holds fragments during frame racking.",
    uplift: 1.05,
  },
  {
    key: "temperate",
    label: "Temperate / General Commercial",
    advice: "Standard PVB performs reliably in 4-side framed glazing; step up to SGP only for point-fixed or exposed edges.",
    uplift: 1.0,
  },
];

export default function LaminatedGlassSelector() {
  const { openQuote } = useQuote();
  const [zoneKey, setZoneKey] = useState<ZoneKey>("curtain-wall");
  const [climateKey, setClimateKey] = useState<ClimateKey>("middle-east");
  const [panelW, setPanelW] = useState<number>(1800);
  const [panelH, setPanelH] = useState<number>(3200);
  const [exposedEdge, setExposedEdge] = useState<boolean>(false);

  const zone = useMemo(() => ZONES.find((z) => z.key === zoneKey) || ZONES[0], [zoneKey]);
  const climate = useMemo(() => CLIMATES.find((c) => c.key === climateKey) || CLIMATES[0], [climateKey]);

  const result = useMemo(() => {
    const w = Math.max(400, Math.min(3300, panelW || 1800));
    const h = Math.max(600, Math.min(15000, panelH || 3200));
    const area = (w / 1000) * (h / 1000);
    const kgPerM2 = zone.glassMm * 2.5 + zone.interlayerKg;
    const panelKg = Math.round(area * kgPerM2);

    const isJumbo = w > 2400 || h > 3660;
    const forceSgp = exposedEdge && zone.interlayer !== "SGP Structural";
    const finalInterlayer = forceSgp ? "SGP Structural (Upgraded for Exposed Edge)" : zone.interlayer;

    const sgpMult = forceSgp ? 1.45 : 1.0;
    const jumboMult = isJumbo ? 1.2 : 1.0;
    const fobMin = Math.round(zone.fobMin * climate.uplift * sgpMult * jumboMult);
    const fobMax = Math.round(zone.fobMax * climate.uplift * sgpMult * jumboMult);

    return {
      w,
      h,
      area,
      kgPerM2,
      panelKg,
      isJumbo,
      finalInterlayer,
      fobMin,
      fobMax,
      container: isJumbo
        ? "40' Open-Top / Steel A-Frame (Exceeds 40'HQ 2.4x3.6m limit)"
        : "Standard 20'GP / 40'HQ Export Plywood Crates",
    };
  }, [zone, climate, panelW, panelH, exposedEdge]);

  const handleQuote = () => {
    const msg =
      "Laminated Glass Pillar Spec Request: " +
      zone.label +
      " | Climate: " +
      climate.label +
      " | Rec. Interlayer: " +
      result.finalInterlayer +
      " (" +
      zone.recommendedMakeup +
      ") | Panel: " +
      result.w +
      "x" +
      result.h +
      "mm (~" +
      result.panelKg +
      " kg/pc) | Container: " +
      result.container +
      ". Please send 24h FOB Wuhan quote.";
    openQuote(result.isJumbo ? "Jumbo Glass" : "Laminated Glass", msg);
  };

  return (
    <div className="not-prose my-8 rounded-2xl border border-[#3A4250]/60 bg-[#1B212C] p-5 sm:p-6 text-[#F2F0ED] shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
            Interactive Spec Builder
          </span>
          <h3 className="text-lg font-bold text-white mt-0.5">
            Laminated Glass Interlayer, Weight &amp; Container Configurator
          </h3>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-white/10 text-[#CBD5E1]">
          Wuhan Autoclave Max: 3.3 m x 15 m
        </span>
      </div>

      <div className="mt-4">
        <label className="block text-xs font-semibold text-[#CBD5E1] mb-2">
          1. Project Application Zone
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {ZONES.map((z) => {
            const active = z.key === zoneKey;
            return (
              <button
                key={z.key}
                type="button"
                onClick={() => setZoneKey(z.key)}
                className={
                  "text-left px-3 py-2 rounded-lg border text-xs transition-all cursor-pointer " +
                  (active
                    ? "bg-[#DAA745]/20 border-[#DAA745] text-white font-semibold"
                    : "bg-white/5 border-white/10 text-[#94A3B8] hover:border-white/25")
                }
              >
                {z.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-5">
          <label htmlFor="lam-climate" className="block text-xs font-semibold text-[#CBD5E1] mb-1.5">
            2. Destination Climate / Region
          </label>
          <select
            id="lam-climate"
            value={climateKey}
            onChange={(e) => setClimateKey(e.target.value as ClimateKey)}
            className="w-full rounded-lg bg-[#12161F] border border-white/20 px-3 py-2 text-xs text-white focus:border-[#DAA745] focus:outline-none"
          >
            {CLIMATES.map((c) => (
              <option key={c.key} value={c.key}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2">
          <label htmlFor="lam-w" className="block text-xs font-semibold text-[#CBD5E1] mb-1.5">
            Width (mm)
          </label>
          <input
            id="lam-w"
            type="number"
            min={400}
            max={3300}
            step={100}
            value={panelW}
            onChange={(e) => setPanelW(Number(e.target.value))}
            className="w-full rounded-lg bg-[#12161F] border border-white/20 px-2.5 py-2 text-xs text-white focus:border-[#DAA745] focus:outline-none"
          />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="lam-h" className="block text-xs font-semibold text-[#CBD5E1] mb-1.5">
            Height (mm)
          </label>
          <input
            id="lam-h"
            type="number"
            min={600}
            max={15000}
            step={200}
            value={panelH}
            onChange={(e) => setPanelH(Number(e.target.value))}
            className="w-full rounded-lg bg-[#12161F] border border-white/20 px-2.5 py-2 text-xs text-white focus:border-[#DAA745] focus:outline-none"
          />
        </div>
        <div className="md:col-span-3 flex items-end">
          <label className="flex items-center gap-2 rounded-lg bg-[#12161F] border border-white/15 px-3 py-2 text-xs text-[#CBD5E1] cursor-pointer w-full">
            <input
              type="checkbox"
              checked={exposedEdge}
              onChange={(e) => setExposedEdge(e.target.checked)}
              className="accent-[#DAA745]"
            />
            <span>Exposed Outdoor Edge?</span>
          </label>
        </div>
      </div>

      <div className="mt-5 rounded-xl bg-[#12161F] border border-white/10 p-4 space-y-3">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-lg bg-white/5 p-3">
            <div className="text-[11px] text-[#8B95A5]">Recommended Interlayer</div>
            <div className="text-sm font-bold text-[#DAA745] mt-0.5">{result.finalInterlayer}</div>
          </div>
          <div className="rounded-lg bg-white/5 p-3">
            <div className="text-[11px] text-[#8B95A5]">Baseline Make-Up</div>
            <div className="text-sm font-bold text-white mt-0.5">{zone.recommendedMakeup}</div>
          </div>
          <div className="rounded-lg bg-white/5 p-3">
            <div className="text-[11px] text-[#8B95A5]">Single Panel Weight</div>
            <div className="text-sm font-bold text-white mt-0.5">
              {result.panelKg} kg ({result.kgPerM2.toFixed(1)} kg/m2)
            </div>
          </div>
          <div className="rounded-lg bg-[#DAA745]/15 border border-[#DAA745]/30 p-3">
            <div className="text-[11px] text-[#DAA745]">2026 FOB Wuhan Ref.</div>
            <div className="text-sm font-bold text-white mt-0.5">
              ${result.fobMin}-${result.fobMax} / m2
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-white/10 space-y-1.5 text-xs text-[#CBD5E1]">
          <p className="m-0">
            <strong className="text-white">Container &amp; Envelope:</strong>{" "}
            <span className={result.isJumbo ? "text-amber-300 font-semibold" : "text-emerald-300"}>
              {result.container}
            </span>
          </p>
          <p className="m-0">
            <strong className="text-white">Code &amp; Climate Note:</strong> {zone.codeNote} {climate.advice}
          </p>
          <p className="m-0">
            <strong className="text-white">Alternative / Value-Engineering Option:</strong> {zone.thirdOption}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-[11px] text-[#8B95A5]">
          Standard MOQ: 100 m2 (PVB) / 200 m2 (SGP or Jumbo). Lead time: 10-25 working days EXW/FOB Wuhan.
        </span>
        <button
          type="button"
          onClick={handleQuote}
          className="px-5 py-2.5 rounded-lg bg-[#DAA745] hover:bg-[#e5b85c] text-[#14171D] text-xs font-bold transition-colors cursor-pointer"
        >
          Request 24h Factory Quote With This Spec
        </button>
      </div>
    </div>
  );
}
