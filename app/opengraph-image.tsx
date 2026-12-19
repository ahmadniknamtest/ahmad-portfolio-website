import { ImageResponse } from "next/og";

export const alt = "Ahmad Niknam — Information Security and IT Systems Administrator";
export const contentType = "image/png";
export const size = {
  width: 1200,
  height: 630
};

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 80% 24%, rgba(38, 53, 72, 0.55), transparent 380px), radial-gradient(circle at 18% 82%, rgba(101, 191, 175, 0.14), transparent 320px), linear-gradient(135deg, #0b1120 0%, #151e2d 62%, #263548 100%)",
          color: "#f1f5f9",
          fontFamily:
            'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          padding: 64
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "1px solid rgba(38, 53, 72, 0.9)",
            borderRadius: 24,
            background: "rgba(21, 30, 45, 0.78)",
            padding: 60
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between"
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                color: "#65bfaf",
                fontSize: 21,
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase"
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 12,
                  background: "#0b1120",
                  border: "1px solid rgba(101, 191, 175, 0.45)",
                  color: "#65bfaf",
                  fontSize: 23,
                  fontWeight: 700
                }}
              >
                AN
              </div>
              Regina, Saskatchewan · AZ-104
            </div>
            <div
              style={{
                color: "#94a3b8",
                fontSize: 20,
                fontWeight: 500
              }}
            >
              ahmadniknam.com
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div
              style={{
                color: "#f1f5f9",
                fontSize: 82,
                fontWeight: 700,
                letterSpacing: "-0.04em",
                lineHeight: 1.0
              }}
            >
              Ahmad Niknam
            </div>
            <div
              style={{
                color: "#65bfaf",
                fontSize: 33,
                fontWeight: 600,
                letterSpacing: "-0.015em"
              }}
            >
              Information Security &amp; IT Systems Administrator
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              color: "#cbd5e1",
              fontSize: 23,
              fontWeight: 500
            }}
          >
            Azure · Entra ID · IT Governance · Zero Trust · PowerShell Automation
          </div>
        </div>
      </div>
    ),
    size
  );
}
