import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "MVK Housing | Building Spaces Made for Living";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #100d0b 0%, #1c1815 60%, #2a231c 100%)",
          color: "#f6f1e7",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 20,
              background: "#1c1815",
              border: "3px solid #b6924f",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 52,
              color: "#d9b876",
            }}
          >
            M
          </div>
          <div style={{ fontSize: 56, fontWeight: 700, letterSpacing: 2 }}>
            MVK <span style={{ fontWeight: 400, marginLeft: 14 }}>Housing</span>
          </div>
        </div>
        <div style={{ marginTop: 56, fontSize: 72, lineHeight: 1.1 }}>Building Spaces.</div>
        <div style={{ fontSize: 72, lineHeight: 1.1, color: "#d9b876", fontStyle: "italic" }}>
          Made for Living.
        </div>
        <div style={{ marginTop: 40, fontSize: 28, color: "rgba(246,241,231,0.7)" }}>
          Chennai · Kanchipuram · Chengalpattu · Thiruvallur
        </div>
      </div>
    ),
    size
  );
}
