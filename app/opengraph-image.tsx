import { ImageResponse } from "next/og";
import { siteName } from "@/lib/site";

export const alt = `${siteName} — Websites, Web Apps & IT Products`;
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
          padding: 72,
          background: "#06080f",
          color: "#e8edf5",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: "#2dd4bf",
            fontSize: 28,
            fontWeight: 600,
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 10,
              background: "#0f1524",
              border: "1px solid rgba(232, 237, 245, 0.12)",
              fontSize: 20,
              fontWeight: 700,
              color: "#2dd4bf",
            }}
          >
            CT
          </div>
          {siteName}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              maxWidth: 900,
            }}
          >
            Websites, Web Apps & IT Products
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "rgba(232, 237, 245, 0.72)",
              maxWidth: 820,
            }}
          >
            Website development, web apps, and custom software—plus cloud,
            automation, and IT strategy for teams worldwide.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
