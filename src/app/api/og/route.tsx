import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#09090b",
          position: "relative",
          overflow: "hidden",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Orange radial glow — top center */}
        <div
          style={{
            position: "absolute",
            top: -160,
            left: "50%",
            marginLeft: -500,
            width: 1000,
            height: 600,
            background:
              "radial-gradient(ellipse at center, rgba(234,88,12,0.28) 0%, rgba(234,88,12,0.08) 45%, transparent 70%)",
            borderRadius: "50%",
          }}
        />

        {/* Subtle dot texture via repeating radial */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            opacity: 0.35,
          }}
        />

        {/* Content layer */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "52px 72px",
            height: "100%",
            position: "relative",
          }}
        >
          {/* Top row: logo + badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* Logo mark + wordmark */}
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 4 }}>
                <div
                  style={{
                    width: 14,
                    height: 14,
                    backgroundColor: "white",
                    borderRadius: 3,
                  }}
                />
                <div
                  style={{
                    width: 18,
                    height: 22,
                    backgroundColor: "white",
                    borderRadius: "3px 3px 3px 0",
                  }}
                />
              </div>
              <span
                style={{
                  color: "white",
                  fontSize: 30,
                  fontWeight: 700,
                  letterSpacing: "-0.5px",
                }}
              >
                Viloquent
              </span>
            </div>

            {/* Pill badge */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                border: "1px solid rgba(234,88,12,0.4)",
                borderRadius: 999,
                padding: "8px 18px",
                backgroundColor: "rgba(234,88,12,0.1)",
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: "#ea580c",
                }}
              />
              <span style={{ color: "#fca97a", fontSize: 16, fontWeight: 500 }}>
                AI Phone Agents
              </span>
            </div>
          </div>

          {/* Main headline */}
          <div
            style={{
              display: "flex",
              flex: 1,
              flexDirection: "column",
              justifyContent: "center",
              gap: 20,
              paddingTop: 8,
            }}
          >
            <div
              style={{
                color: "white",
                fontSize: 72,
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-2.5px",
                maxWidth: 880,
              }}
            >
              Every missed call is a booked job for your competitor.
            </div>

            <div
              style={{
                color: "rgba(161,161,170,0.9)",
                fontSize: 26,
                lineHeight: 1.5,
                maxWidth: 680,
                letterSpacing: "-0.3px",
              }}
            >
              AI agents that answer, qualify leads, and schedule jobs 24/7 —
              so your business never loses a customer to voicemail.
            </div>
          </div>

          {/* Bottom stats bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: 28,
              borderTop: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
              {[
                "< 3s answer time",
                "24/7 availability",
                "Trusted by 200+ businesses",
              ].map((stat) => (
                <div
                  key={stat}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      backgroundColor: "#ea580c",
                    }}
                  />
                  <span
                    style={{
                      color: "rgba(161,161,170,0.65)",
                      fontSize: 17,
                    }}
                  >
                    {stat}
                  </span>
                </div>
              ))}
            </div>

            <span
              style={{
                color: "rgba(161,161,170,0.35)",
                fontSize: 17,
                letterSpacing: "0.3px",
              }}
            >
              viloquent.com
            </span>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
