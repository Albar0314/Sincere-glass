"use client";

import { useState } from "react";

type ToolingMode = "bending-tempering" | "hot-bent";

const AREAS = [15, 30, 50, 80, 120, 200];

export default function MoldAmortizationSVG() {
  const [mode, setMode] = useState<ToolingMode>("bending-tempering");
  const [radiiCount, setRadiiCount] = useState<number>(3);

  const feePerRadius = mode === "bending-tempering" ? 450 : 1450;
  const totalFee = feePerRadius * radiiCount;

  const maxY = 140;
  const xStart = 65;
  const xEnd = 555;
  const yTop = 30;
  const yBottom = 210;

  const getX = (idx: number) =>
    xStart + (idx / (AREAS.length - 1)) * (xEnd - xStart);
  const getY = (usdPerM2: number) => {
    const clamped = Math.min(usdPerM2, maxY);
    return yBottom - (clamped / maxY) * (yBottom - yTop);
  };

  const singlePoints = AREAS.map((a, i) => ({
    area: a,
    val: feePerRadius / a,
    x: getX(i),
    y: getY(feePerRadius / a),
  }));

  const multiPoints = AREAS.map((a, i) => ({
    area: a,
    val: totalFee / a,
    x: getX(i),
    y: getY(totalFee / a),
  }));

  const toPath = (pts: Array<{ x: number; y: number }>) =>
    pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

  return (
    <div className="my-8 rounded-2xl border border-[#3A4250]/60 bg-[#1B222C] p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-1">
            Tooling Dilution Curve
          </p>
          <h3 className="text-lg font-bold text-[#F2F0ED] m-0">
            How Order Area &amp; Unique Radii Shift Mold Cost Per m&sup2;
          </h3>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setMode("bending-tempering")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition-colors ${
              mode === "bending-tempering"
                ? "border-[#DAA745] bg-[#DAA745]/20 text-[#DAA745]"
                : "border-[#3A4250] bg-[#131820] text-[#8B95A5]"
            }`}
          >
            Bending-Tempering ($450/R)
          </button>
          <button
            type="button"
            onClick={() => setMode("hot-bent")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition-colors ${
              mode === "hot-bent"
                ? "border-[#DAA745] bg-[#DAA745]/20 text-[#DAA745]"
                : "border-[#3A4250] bg-[#131820] text-[#8B95A5]"
            }`}
          >
            Hot-Bent Steel Mold ($1,450/R)
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 mb-4 text-xs text-[#8B95A5]">
        <span>Compare 1 standardized radius vs.</span>
        {[2, 3, 5].map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRadiiCount(r)}
            className={`rounded-md px-2.5 py-1 border font-medium ${
              radiiCount === r
                ? "border-[#DAA745] text-[#F2F0ED] bg-[#DAA745]/15"
                : "border-[#3A4250] text-[#8B95A5] bg-[#131820]"
            }`}
          >
            {r} unique radii (${(feePerRadius * r).toLocaleString("en-US")})
          </button>
        ))}
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 600 255"
          className="w-full max-w-[600px] mx-auto h-auto"
          role="img"
          aria-label="Chart showing curved glass mold cost per square meter declining as order area increases from 15 to 200 square meters"
        >
          {[0, 35, 70, 105, 140].map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={xStart}
                  y1={y}
                  x2={xEnd}
                  y2={y}
                  stroke="#3A4250"
                  strokeOpacity="0.45"
                  strokeDasharray="3 3"
                />
                <text
                  x={xStart - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill="#8B95A5"
                  fontSize="11"
                >
                  ${tick}
                </text>
              </g>
            );
          })}

          {AREAS.map((a, i) => (
            <text
              key={a}
              x={getX(i)}
              y={yBottom + 20}
              textAnchor="middle"
              fill="#8B95A5"
              fontSize="11"
            >
              {a} m2
            </text>
          ))}

          <path
            d={toPath(multiPoints)}
            fill="none"
            stroke="#EF4444"
            strokeWidth="2.5"
          />
          {multiPoints.map((p) => (
            <g key={`m-${p.area}`}>
              <circle cx={p.x} cy={p.y} r="4.5" fill="#EF4444" />
              <text
                x={p.x}
                y={Math.max(18, p.y - 10)}
                textAnchor="middle"
                fill="#FCA5A5"
                fontSize="10"
                fontWeight="600"
              >
                ${Math.round(p.val)}
              </text>
            </g>
          ))}

          <path
            d={toPath(singlePoints)}
            fill="none"
            stroke="#DAA745"
            strokeWidth="2.5"
          />
          {singlePoints.map((p) => (
            <g key={`s-${p.area}`}>
              <circle cx={p.x} cy={p.y} r="4.5" fill="#DAA745" />
              <text
                x={p.x}
                y={Math.min(yBottom - 6, p.y + 16)}
                textAnchor="middle"
                fill="#FDE68A"
                fontSize="10"
                fontWeight="600"
              >
                ${Math.round(p.val)}
              </text>
            </g>
          ))}

          <g transform="translate(75, 244)">
            <circle cx="0" cy="-4" r="4" fill="#DAA745" />
            <text x="10" y="0" fill="#F2F0ED" fontSize="11">
              1 Standardized Radius (${feePerRadius.toLocaleString("en-US")})
            </text>
            <circle cx="240" cy="-4" r="4" fill="#EF4444" />
            <text x="250" y="0" fill="#F2F0ED" fontSize="11">
              {radiiCount} Unique Radii (${totalFee.toLocaleString("en-US")})
            </text>
          </g>
        </svg>
      </div>

      <p className="mt-3 text-xs text-[#8B95A5] leading-relaxed m-0">
        At 50 m&sup2;, splitting a curved balustrade across {radiiCount} slightly
        different radii adds{" "}
        <strong className="text-[#F2F0ED]">
          ${Math.round(totalFee / 50)}/m&sup2;
        </strong>{" "}
        in tooling vs.{" "}
        <strong className="text-[#DAA745]">
          ${Math.round(feePerRadius / 50)}/m&sup2;
        </strong>{" "}
        for a single harmonized radius&mdash;saving{" "}
        <strong className="text-[#F2F0ED]">
          ${(totalFee - feePerRadius).toLocaleString("en-US")}
        </strong>{" "}
        before a single sheet of glass is heated.
      </p>
    </div>
  );
}
