import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Luna Estética Lima — Estética facial en Los Olivos";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/images/og-hero.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#FDF9F7",
          color: "#4E2A3D",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "72px 64px",
            width: 720,
          }}
        >
          <div style={{ fontSize: 24, letterSpacing: 8, textTransform: "uppercase", color: "#8A4B63" }}>
            Estética facial · Los Olivos
          </div>
          <div style={{ fontSize: 92, lineHeight: 1, marginTop: 28 }}>Luna Estética Lima</div>
          <div style={{ fontSize: 32, marginTop: 32, color: "#5B4650", fontFamily: "sans-serif" }}>
            Limpieza facial · Dermaplaning · Dermapen · Peeling · Lifting de pestañas y cejas
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 480 }}>
          <img
            src={src}
            alt=""
            width={360}
            height={470}
            style={{ objectFit: "cover", borderRadius: "200px 200px 28px 28px" }}
          />
        </div>
      </div>
    ),
    size,
  );
}
