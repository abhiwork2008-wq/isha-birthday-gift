import { ImageResponse } from "next/og";
import { content } from "@/data/content";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const dots: Array<{ top: number; left: number; size: number; color: string }> = [
  { top: 40, left: 60, size: 46, color: "#f48ca7" },
  { top: 90, left: 1080, size: 34, color: "#fff1c9" },
  { top: 520, left: 1120, size: 40, color: "#e85d75" },
  { top: 540, left: 40, size: 32, color: "#f7c8d4" },
  { top: 30, left: 560, size: 22, color: "#fff5f8" },
  { top: 560, left: 620, size: 22, color: "#f48ca7" },
];

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
          backgroundColor: "#bfd8cc",
          fontFamily: "sans-serif",
        }}
      >
        {dots.map((dot, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              position: "absolute",
              top: dot.top,
              left: dot.left,
              width: dot.size,
              height: dot.size,
              borderRadius: "4px",
              backgroundColor: dot.color,
              opacity: 0.75,
            }}
          />
        ))}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            backgroundColor: "#fff5f8",
            border: "5px solid #5a3846",
            padding: "48px 64px",
            boxShadow: "10px 10px 0 #d494a4",
          }}
        >
          <div style={{ display: "flex", fontSize: 96 }}>🎀</div>
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 800,
              color: "#5a3846",
              textAlign: "center",
            }}
          >
            {`Happy Birthday, ${content.partnerName}`}
          </div>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: "#a83353" }}>
            A retro digital gift, made for Tia 🍒
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
