import { ImageResponse } from "next/og";

export const alt = "Quantrelic Analytics — financial technology, thoughtfully engineered";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px", color: "#f2f0e9", background: "radial-gradient(ellipse at 84% 12%, rgba(76,111,255,.28), transparent 36%), radial-gradient(ellipse at 82% 90%, rgba(34,183,201,.16), transparent 36%), linear-gradient(135deg,#080b15,#0b1020 62%,#080a12)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ display: "flex", width: 52, height: 52, alignItems: "center", justifyContent: "center", borderRadius: 16, border: "1px solid rgba(111,227,240,.55)", color: "#6fe3f0", fontSize: 24, fontWeight: 600 }}>Q</div>
        <div style={{ display: "flex", fontSize: 21, fontWeight: 600, letterSpacing: "-.04em" }}>Quantrelic Analytics</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
        <div style={{ display: "flex", color: "#8fe5ef", fontSize: 15, letterSpacing: ".2em", textTransform: "uppercase" }}>Independent thinking. Intentional engineering.</div>
        <div style={{ display: "flex", marginTop: 23, fontSize: 58, fontWeight: 600, letterSpacing: "-.055em", lineHeight: 1.06 }}>Financial technology,<br />thoughtfully engineered.</div>
        <div style={{ display: "flex", marginTop: 30, color: "rgba(201,204,212,.75)", fontSize: 21 }}>Organisers of the Mumbai Trading Tournament</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,.14)", paddingTop: 20, color: "rgba(201,204,212,.55)", fontSize: 14, letterSpacing: ".12em", textTransform: "uppercase" }}>
        <span>Quantrelic Analytics Private Limited</span><span>India · Financial technology</span>
      </div>
    </div>,
    { ...size },
  );
}
