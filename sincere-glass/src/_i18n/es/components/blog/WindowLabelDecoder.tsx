"use client";

import { useState } from "react";

// Interactive NFRC-style window label. Click a metric cell to decode what the number means
// and what a good range looks like. Default selection is U-Factor, so SSR shows a real panel.
// ASCII-only body. No backticks, no template interpolation.

type Key = "u" | "shgc" | "vt" | "al" | "cr";
interface Metric {
  key: Key;
  name: string;
  value: string;
  blurb: string;
  scale: string;
}
const METRICS: Metric[] = [{
  key: "u",
  name: "U-Factor",
  value: "0.30",
  blurb: "Velocidad a la que la ventana completa pierde calor. Cuanto más bajo, mejor. Este es el valor que determina el confort en invierno y los costos de calefacción.",
  scale: "Scale 0.10 (best) to 1.20 (single pane). Code minimum in cold US zones is near 0.30."
}, {
  key: "shgc",
  name: "SHGC",
  value: "0.25",
  blurb: "Coeficiente de Ganancia de Calor Solar: la fracción del calor solar que atraviesa el vidrio. Un valor más bajo mantiene el interior fresco en verano; un valor más alto es beneficioso en climas fríos.",
  scale: "Scale 0 to 1. Hot climates want 0.25 or less; cold-climate south glass can use 0.40 or more."
}, {
  key: "vt",
  name: "VT",
  value: "0.51",
  blurb: "VLT (Transmitancia de Luz Visible): cantidad de luz natural que penetra. Un valor más alto equivale a una habitación más luminosa. Un buen recubrimiento de baja emisividad (Low-E) mantiene el VLT elevado mientras reduce el FS.",
  scale: "Scale 0 to 1. Clear double glazing is around 0.50 to 0.70."
}, {
  key: "al",
  name: "Infiltración de Aire",
  value: "0.20",
  blurb: "Aire forzado a través del conjunto bajo presión. Un valor menor indica mayor hermeticidad. Parámetro opcional en la etiqueta, determinado por el marco y no por el vidrio.",
  scale: "Scale: code caps near 0.30; 0.20 and below is good."
}, {
  key: "cr",
  name: "Resistencia a la Condensación",
  value: "55",
  blurb: "Capacidad de la ventana para resistir la condensación interior. Un valor mayor indica mejor resistencia. Parámetro opcional, determinado principalmente por el perfil separador y el marco.",
  scale: "Scale 1 to 100."
}];
function cell(active: boolean) {
  return {
    flex: "1 1 90px",
    textAlign: "center" as const,
    padding: "10px 6px",
    borderRadius: 8,
    border: active ? "1px solid #C9A227" : "1px solid #2A2E37",
    background: active ? "#1E2128" : "#0D0F13",
    cursor: "pointer"
  };
}
export default function WindowLabelDecoder() {
  const [sel, setSel] = useState<Key>("u");
  const active = METRICS.find(m => m.key === sel) || METRICS[0];
  return <div style={{
    border: "1px solid #2A2E37",
    borderRadius: 12,
    padding: 20,
    background: "#13161C",
    color: "#E6E8EC",
    margin: "24px 0"
  }}>
      <div style={{
      fontSize: 13,
      letterSpacing: 1,
      textTransform: "uppercase",
      color: "#9AA0AA",
      marginBottom: 12
    }}>
        Descifre la Etiqueta de una Ventana (haga clic en un número)
      </div>

      <div style={{
      display: "flex",
      flexWrap: "wrap",
      gap: 8,
      marginBottom: 16
    }}>
        {METRICS.map(m => <div key={m.key} role="button" tabIndex={0} onClick={() => setSel(m.key)} onKeyDown={e => {
        if (e.key === "Enter" || e.key === " ") setSel(m.key);
      }} style={cell(m.key === sel)}>
            <div style={{
          fontSize: 22,
          fontWeight: 700,
          color: "#C9A227"
        }}>{m.value}</div>
            <div style={{
          fontSize: 11,
          color: "#9AA0AA",
          marginTop: 2
        }}>{m.name}</div>
          </div>)}
      </div>

      <div style={{
      background: "#0D0F13",
      borderRadius: 10,
      padding: 16
    }}>
        <div style={{
        fontSize: 16,
        fontWeight: 700,
        marginBottom: 6
      }}>
          {active.name} = {active.value}
        </div>
        <p style={{
        fontSize: 14,
        lineHeight: 1.6,
        color: "#C3C7CE",
        margin: "0 0 8px"
      }}>
          {active.blurb}
        </p>
        <p style={{
        fontSize: 13,
        color: "#9AA0AA",
        margin: 0
      }}>{active.scale}</p>
      </div>

      <p style={{
      fontSize: 11,
      color: "#6B717B",
      margin: "12px 0 0"
    }}>
        Valores de muestra correspondientes a una UVA (Unidad de Vidrio Aislante) típica de doble acristalamiento con vidrio de baja emisividad (Low-E) y relleno de argón. El factor U y el FS (Factor Solar) son las dos clasificaciones que todo código energético verifica en primer lugar.
      </p>
    </div>;
}