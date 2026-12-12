import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { EVENT_DATA } from "@/data/event";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  const heroPath = path.join(
    process.cwd(),
    "public",
    "images",
    "original",
    "16.png"
  );
  const heroBase64 = fs.readFileSync(heroPath).toString("base64");
  const heroDataUrl = `data:image/png;base64,${heroBase64}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#092B23",
          color: "#FFF5E6",
          fontFamily: "sans-serif",
        }}
      >
        <img
          src={heroDataUrl}
          alt=""
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.42,
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            fontSize: "20px",
            letterSpacing: "0.22em",
            color: "#D8C49A",
            fontWeight: 700,
          }}
        >
          {EVENT_DATA.venue.name.toUpperCase()}
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <span
            style={{
              fontSize: "92px",
              fontWeight: 800,
              lineHeight: 0.92,
              color: "#D8C49A",
            }}
          >
            {EVENT_DATA.titleLine1}
          </span>
          <span
            style={{
              fontSize: "92px",
              fontWeight: 800,
              lineHeight: 0.92,
              color: "#FFF5E6",
            }}
          >
            {EVENT_DATA.titleLine2}
          </span>
          <span style={{ marginTop: "14px", fontSize: "30px", color: "#FFF5E6" }}>
            {EVENT_DATA.tagline}
          </span>
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "space-between",
            borderTop: "2px solid rgba(216, 196, 154, 0.35)",
            paddingTop: "20px",
            fontSize: "22px",
          }}
        >
          <span style={{ color: "#D8C49A", fontWeight: 700 }}>
            {EVENT_DATA.dateDisplay} • {EVENT_DATA.timeDisplay}
          </span>
          <span style={{ color: "#16A085", fontWeight: 700 }}>
            1–4 MEMBERS • ₹100/TEAM
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
