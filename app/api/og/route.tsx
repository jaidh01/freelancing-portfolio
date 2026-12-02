import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const runtime = "nodejs";

const imageSize = {
  width: 1200,
  height: 630
};

const manrope = readFileSync(join(process.cwd(), "public/fonts/manrope.ttf"));
const instrumentSerif = readFileSync(
  join(process.cwd(), "public/fonts/instrument-serif-italic.woff")
);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") ?? "Jai Dhingra").slice(0, 110);
  const eyebrow = (searchParams.get("eyebrow") ?? "Digital product developer").slice(0, 60);
  const isLong = title.length > 56;
  const isVeryLong = title.length > 80;
  const displayTitle = /[.!?]$/.test(title) ? title : `${title}.`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F3EFE7",
          color: "#121311",
          padding: "58px 64px 48px",
          position: "relative",
          overflow: "hidden",
          fontFamily: "Manrope"
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-110px",
            top: "-160px",
            width: "450px",
            height: "450px",
            borderRadius: "999px",
            background: "#2146E8"
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "80px",
            top: "-40px",
            width: "290px",
            height: "290px",
            borderRadius: "999px",
            border: "1px solid rgba(255,255,255,0.24)"
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "2.6px",
            textTransform: "uppercase"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "28px",
                height: "28px",
                borderRadius: "7px",
                background: "#2146E8",
                color: "#FBF9F4",
                fontFamily: "Instrument Serif",
                fontStyle: "italic",
                fontSize: "23px"
              }}
            >
              J
            </div>
            <span>Jai Dhingra</span>
          </div>
          <span style={{ color: "rgba(251,249,244,0.9)" }}>jaidhingra</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "980px" }}>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              color: "#625F58",
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "2.4px",
              textTransform: "uppercase",
              marginBottom: "24px"
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "2px",
                background: "#D5653D"
              }}
            />
            {eyebrow}
          </span>
          <div
            style={{
              fontSize: isVeryLong ? "54px" : isLong ? "62px" : "76px",
              lineHeight: 0.98,
              letterSpacing: "-3.8px",
              fontWeight: 520,
              maxWidth: "1000px"
            }}
          >
            {displayTitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(18,19,17,0.18)",
            paddingTop: "22px",
            fontSize: "12px",
            color: "#625F58",
            letterSpacing: "1.2px",
            fontWeight: 600
          }}
        >
          <span>Digital product developer & technology partner</span>
          <span style={{ color: "#121311" }}>Websites · Software · AI</span>
        </div>
      </div>
    ),
    {
      ...imageSize,
      fonts: [
        {
          name: "Manrope",
          data: manrope,
          style: "normal",
          weight: 500
        },
        {
          name: "Instrument Serif",
          data: instrumentSerif,
          style: "italic",
          weight: 400
        }
      ],
      headers: {
        "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400"
      }
    }
  );
}
