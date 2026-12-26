import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

/**
 * The social image, drawn from src/lib/site.ts when the site is built. To use a picture instead,
 * delete this file and put an opengraph-image.png (1200×630) in its place.
 */
export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// ImageResponse only reads inline styles, so this file can't use Tailwind or the theme's variables
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 24,
          padding: 96,
          background: "#0a0a0a",
          color: "#fafafa",
        }}
      >
        <div style={{ fontSize: 88, letterSpacing: "-0.03em" }}>{site.name}</div>
        <div style={{ fontSize: 40, color: "#a1a1a1" }}>{site.description}</div>
      </div>
    ),
    size,
  );
}
