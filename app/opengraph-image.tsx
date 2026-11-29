import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Blork Trading Company — physical energy, delivered accountable.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0c1a26",
          color: "#f3efe6",
          padding: "64px",
        }}
      >
        <div style={{ display: "flex", letterSpacing: "0.18em", fontSize: 20, color: "#e4d0aa" }}>
          BLORK TRADING COMPANY LLC
        </div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 0.95, letterSpacing: -2, maxWidth: 900 }}>
          Physical energy, delivered accountable.
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#d5cdb8" }}>
          Wilmington · Houston · Stamford · Rotterdam · Singapore
        </div>
      </div>
    ),
    { ...size },
  );
}
