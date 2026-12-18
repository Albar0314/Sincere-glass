"use client";

import React, { useState } from "react";
type RouteId = "bent_tempered" | "hot_bent_annealed" | "cold_bent";
interface RouteSpec {
  id: RouteId;
  shortLabel: string;
  title: string;
  minRadius: string;
  strength: string;
  geometry: string;
  interlayer: string;
  summary: string;
  bestFor: string;
  watchOut: string;
  outerPath: string;
  midPath: string;
  innerPath: string;
}
const ROUTES: RouteSpec[] = [{
  id: "bent_tempered",
  shortLabel: "1. Curved Tempered Laminated",
  title: "Vidrio laminado templado curvado (curvado-templado + autoclave)",
  minRadius: "Rmin 500 mm (6 mm) to 2,200 mm (19 mm)",
  strength: "4-5x annealed strength + post-breakage retention",
  geometry: "Single-axis cylindrical or conical",
  interlayer: "1.52-2.28 mm PVB or 1.52 mm SGP",
  summary: "Cada hoja de vidrio se calienta a ~620 deg C, se conforma sobre un molde de acero CNC, se somete a enfriamiento rápido con aire hasta obtener vidrio de seguridad totalmente templado y, a continuación, se une con PVB (polivinil butiral) o SGP (SentryGlas Plus) en un autoclave de alta presión (140 deg C, 12 bar).",
  bestFor: "Commercial curtain walls, hotel lobby balustrades, panoramic elevator shafts, revolving door drums, and wind-loaded facades in GCC/ASEAN/LATAM.",
  watchOut: "Requires a dedicated steel mold per unique radius and matching inner/outer radii (R2 = R1 + t1 + til). Cannot produce double-curved spheres.",
  outerPath: "M 55 155 Q 240 45 425 155",
  midPath: "M 62 167 Q 240 62 418 167",
  innerPath: "M 69 179 Q 240 79 411 179"
}, {
  id: "hot_bent_annealed",
  shortLabel: "2. Hot-Bent Annealed Laminated",
  title: "Vidrio laminado recocido curvado en caliente (por gravedad)",
  minRadius: "Down to 250-350 mm tight radii",
  strength: "1x annealed (relies on PVB/EVA for safety retention)",
  geometry: "Single-axis tight curves, J-curves, or mild double curves",
  interlayer: "1.52 mm PVB or 1.52 mm EVA (vacuum bag / autoclave)",
  summary: "Dos hojas planas se apoyan una dentro de otra sobre un molde hembra de acero en un horno de curvado (~580-600 deg C) hasta que la gravedad las curva al unísono, seguido de un recocido lento y laminado.",
  bestFor: "Tight-radius boutique showcases, luxury reception desks, heritage curved windows, and decorative interior partitions without high thermal-shock exposure.",
  watchOut: "Annealed plies are vulnerable to thermal breakage under intense Middle East/tropical sun if tinted or partially shaded, and cannot handle point-fixed spider fittings.",
  outerPath: "M 95 170 Q 240 20 385 170",
  midPath: "M 103 177 Q 240 34 377 177",
  innerPath: "M 111 184 Q 240 48 369 184"
}, {
  id: "cold_bent",
  shortLabel: "3. Cold-Bent Laminated",
  title: "Vidrio laminado curvado en frío (templado plano + SGP en obra)",
  minRadius: "Gentle radii only (typically R >= 6,000-10,000 mm)",
  strength: "4-5x tempered plies under permanent bending preload",
  geometry: "Twisted / warped / double-curved skylight & atrium grids",
  interlayer: "1.52-2.28 mm SGP (structural ionoplast required)",
  summary: "Las hojas planas templadas se laminan con SGP rígido en nuestro autoclave plano de 3.3 m x 15 m y, posteriormente, se curvan mecánicamente en un bastidor de montantes curvo en obra (o se pretensan en taller).",
  bestFor: "Free-form airport canopies, twisted commercial mall domes, and gentle large-radius facades where custom steel molds for every unique panel would break the budget.",
  watchOut: "Permanent mechanical stress reduces allowable live wind-load margin; requires structural-engineer FEA verification and heavy-duty perimeter clamping.",
  outerPath: "M 45 140 Q 240 102 435 140",
  midPath: "M 47 151 Q 240 113 433 151",
  innerPath: "M 49 162 Q 240 124 431 162"
}];
export default function CurvedBuildUpAnatomySVG() {
  const [activeId, setActiveId] = useState<RouteId>("bent_tempered");
  const active = ROUTES.find(r => r.id === activeId)!;
  return <div className="my-8 rounded-2xl border border-[#3A4250]/60 bg-[#1B222C] p-6 shadow-lg">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
            Anatomía de la sección transversal
          </p>
          <h3 className="text-lg font-bold text-[#F2F0ED]">
            Compare las 3 rutas de fabricación de vidrio laminado curvado
          </h3>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-5 grid gap-2 sm:grid-cols-3">
        {ROUTES.map(route => <button key={route.id} type="button" onClick={() => setActiveId(route.id)} className={`rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition-all ${route.id === activeId ? "border-[#DAA745] bg-[#DAA745]/15 text-[#F2F0ED]" : "border-[#3A4250]/60 bg-[#131820] text-[#8B95A5] hover:border-[#DAA745]/40"}`}>
            {route.shortLabel}
          </button>)}
      </div>

      <div className="grid items-center gap-6 md:grid-cols-5">
        {/* SVG Panel */}
        <div className="md:col-span-3 rounded-xl border border-[#3A4250]/40 bg-[#131820] p-4">
          <svg viewBox="0 0 480 230" className="h-auto w-full" role="img" aria-label={active.title}>
            {/* Subtle grid lines */}
            <line x1="20" y1="195" x2="460" y2="195" stroke="#3A4250" strokeDasharray="4 4" strokeWidth="1" />
            <line x1="240" y1="20" x2="240" y2="210" stroke="#3A4250" strokeDasharray="3 4" strokeWidth="1" />

            {/* Outer Glass Ply */}
            <path d={active.outerPath} fill="none" stroke="#7DD3FC" strokeWidth="9" strokeLinecap="round" />
            {/* Interlayer */}
            <path d={active.midPath} fill="none" stroke="#DAA745" strokeWidth="4.5" strokeLinecap="round" strokeDasharray={active.id === "cold_bent" ? "none" : "none"} />
            {/* Inner Glass Ply */}
            <path d={active.innerPath} fill="none" stroke="#38BDF8" strokeWidth="9" strokeLinecap="round" />

            {/* Radius callout line */}
            <line x1="240" y1="205" x2="240" y2="85" stroke="#DAA745" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="240" cy="205" r="3.5" fill="#DAA745" />

            {/* Labels */}
            <text x="24" y="28" fill="#7DD3FC" fontSize="11" fontWeight="600">
              Hoja de vidrio exterior (R2 = R1 + t1 + til)
            </text>
            <text x="24" y="45" fill="#DAA745" fontSize="11" fontWeight="600">
              Lámina intermedia ({active.interlayer})
            </text>
            <text x="24" y="62" fill="#38BDF8" fontSize="11" fontWeight="600">
              Hoja de vidrio interior (R1)
            </text>
            <text x="248" y="198" fill="#F2F0ED" fontSize="11">
              Centro de curvatura
            </text>
          </svg>
        </div>

        {/* Details Panel */}
        <div className="md:col-span-2 space-y-3 text-xs">
          <div className="font-semibold text-sm text-[#F2F0ED]">{active.title}</div>
          <p className="leading-relaxed text-[#8B95A5]">{active.summary}</p>
          <div className="space-y-1.5 rounded-lg border border-[#3A4250]/50 bg-[#131820] p-3">
            <div>
              <span className="text-[#8B95A5]">Radio mínimo: </span>
              <span className="font-medium text-[#F2F0ED]">{active.minRadius}</span>
            </div>
            <div>
              <span className="text-[#8B95A5]">Resistencia: </span>
              <span className="font-medium text-[#F2F0ED]">{active.strength}</span>
            </div>
            <div>
              <span className="text-[#8B95A5]">Geometría: </span>
              <span className="font-medium text-[#F2F0ED]">{active.geometry}</span>
            </div>
          </div>
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-2.5 text-[#8B95A5]">
            <strong className="text-emerald-300">Ideal para: </strong>
            {active.bestFor}
          </div>
          <div className="rounded-lg border border-amber-400/30 bg-amber-500/5 p-2.5 text-[#8B95A5]">
            <strong className="text-amber-200">Advertencia de ingeniería: </strong>
            {active.watchOut}
          </div>
        </div>
      </div>
    </div>;
}