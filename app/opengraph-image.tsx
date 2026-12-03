import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name}, Full Stack Engineer, Backend-Focused`;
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
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 80% 0%, rgba(94,234,212,0.18), transparent 55%), #0a0b0d",
          color: "#e8eaed",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: 14,
              border: "2px solid rgba(94,234,212,0.5)",
              color: "#5eead4",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            IA
          </div>
          <div style={{ fontSize: 24, color: "#9aa1ac" }}>{"// portfolio"}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -3, color: "#ffffff" }}>{profile.name}</div>
          <div style={{ fontSize: 38, marginTop: 8, color: "#5eead4" }}>Full Stack Engineer · Backend-Focused</div>
          <div style={{ fontSize: 26, marginTop: 28, color: "#9aa1ac" }}>
            Backend systems · System design · APIs & integrations · Automation & AI
          </div>
        </div>
      </div>
    ),
    size,
  );
}
