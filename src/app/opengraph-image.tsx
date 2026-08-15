import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Branded link-preview card (WhatsApp, iMessage, Slack, Facebook, X).
 * Rendered once at build time — matches the site's ink/cream/gold theme.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#16181d",
          backgroundImage:
            "radial-gradient(circle at 85% 10%, rgba(176,141,87,0.35), transparent 55%), radial-gradient(circle at 10% 95%, rgba(176,141,87,0.25), transparent 50%)",
          color: "#faf8f3",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            borderTop: "3px solid #faf8f3",
            borderBottom: "3px solid #faf8f3",
            padding: "24px 56px",
          }}
        >
          <div
            style={{
              fontSize: 96,
              fontWeight: 700,
              letterSpacing: "0.35em",
              display: "flex",
            }}
          >
            <span>REV</span>
            <span style={{ color: "#d4b98c" }}>I</span>
            <span>VE</span>
          </div>
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 30,
            letterSpacing: "0.3em",
            color: "#d4b98c",
            textTransform: "uppercase",
          }}
        >
          Primary Care and Med Spa
        </div>
        <div style={{ marginTop: 48, fontSize: 38, color: "#faf8f3", opacity: 0.9 }}>
          {site.tagline}
        </div>
        <div
          style={{
            marginTop: 24,
            display: "flex",
            alignItems: "center",
            gap: 18,
            fontSize: 26,
            color: "#faf8f3",
            opacity: 0.55,
          }}
        >
          <span>Highland Village</span>
          <span style={{ color: "#b08d57" }}>·</span>
          <span>Highland Park</span>
          <span style={{ color: "#b08d57" }}>·</span>
          <span>Rated {site.googleRating} on Google</span>
        </div>
      </div>
    ),
    size,
  );
}
