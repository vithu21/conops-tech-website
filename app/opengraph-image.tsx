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
          background: "#f5f7fa",
          color: "#0f172a",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: "#0f766e",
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
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              fontSize: 20,
              fontWeight: 700,
              color: "#12355b",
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
              color: "#12355b",
            }}
          >
            Websites, Web Apps & IT Products
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "#64748b",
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
