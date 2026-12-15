import { ImageResponse } from "next/og";

import { MTT_CAMPAIGN_ART_DATA_URI } from "@/lib/campaign-art-data";

export const alt = "Mumbai Trading Tournament, presented by Quantrelic Analytics";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function TournamentOpengraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden", background: "#08090b", color: "#f5f0e8" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={MTT_CAMPAIGN_ART_DATA_URI} alt="" width={1200} height={630} role="presentation" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", background: "linear-gradient(90deg, #07080af7 0%, #07080ad1 47%, #07080a14 100%), linear-gradient(0deg, #07080ac7, transparent 50%)" }} />
      <div style={{ position: "absolute", left: 72, top: 58, display: "flex", flexDirection: "column", width: 690, height: 510 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, color: "#ffc18c", fontSize: 17, letterSpacing: 4, textTransform: "uppercase" }}>
          <span style={{ width: 8, height: 8, borderRadius: 8, background: "#f18a42" }} />
          MTT / MUMBAI TRADING TOURNAMENT
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 56, fontSize: 83, fontWeight: 700, lineHeight: .92, letterSpacing: -5 }}>
          <span>THE MARKET</span>
          <span>IS YOUR</span>
          <span style={{ color: "#f3a265" }}>ARENA.</span>
        </div>
        <div style={{ display: "flex", marginTop: 31, color: "rgba(245,240,232,.78)", fontSize: 24 }}>
          A financial strategy competition
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: "auto", borderTop: "1px solid rgba(255,255,255,.26)", paddingTop: 19, color: "rgba(245,240,232,.72)", fontSize: 15, letterSpacing: 2, textTransform: "uppercase" }}>
          <span>Mumbai Trading Tournament</span><span style={{ color: "#f3a265" }}>·</span><span>Presented by Quantrelic Analytics</span>
        </div>
      </div>
      <div style={{ position: "absolute", right: 68, top: 60, display: "flex", border: "1px solid rgba(255,193,140,.55)", padding: "10px 13px", color: "#ffc18c", fontSize: 14, letterSpacing: 3 }}>MTT</div>
    </div>,
    { ...size },
  );
}
