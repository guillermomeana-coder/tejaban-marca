import brandData from "@/app/data/brand-data.json";

export default function DiagnosticSection() {
  const { title, issues } = brandData.diagnostic;

  return (
    <section id="diagnostico" className="r-section" style={{ paddingTop: 64, paddingBottom: 64 }}>
      <div
        className="r-1col"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          minHeight: 480,
        }}
      >
        {/* Left half: terracotta with annotated logo */}
        <div
          style={{
            background: "#C4502E",
            color: "#F3F1EA",
            padding: "48px 40px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
            minHeight: 380,
          }}
        >
          <p
            style={{
              position: "absolute",
              top: 24,
              left: 24,
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              opacity: 0.6,
            }}
          >
            Logo actual &middot; Sin el n&uacute;mero
          </p>

          {/* Logo via CSS mask */}
          <div
            style={{
              width: 100,
              height: 150,
              background: "#F3F1EA",
              WebkitMask:
                "url(/svgs/tj-icono.svg) center/contain no-repeat",
              mask: "url(/svgs/tj-icono.svg) center/contain no-repeat",
              opacity: 0.55,
            }}
          />

          {/* Guide ring that ties the numbered notes to the logo */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: 264,
              height: 264,
              marginTop: -132,
              marginLeft: -132,
              border: "1px dashed rgba(243,241,234,0.35)",
              borderRadius: "50%",
              pointerEvents: "none",
            }}
          />

          {/* Annotation badges */}
          {issues.map((_, i) => {
            // Position badges around the logo area
            // Evenly spaced on the guide ring, clockwise from the top right
            const angle = ((-54 + i * (360 / issues.length)) * Math.PI) / 180;
            const pos = {
              top: `calc(50% + ${(Math.sin(angle) * 132 - 11).toFixed(1)}px)`,
              left: `calc(50% + ${(Math.cos(angle) * 132 - 11).toFixed(1)}px)`,
            };
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  ...pos,
                  width: 22,
                  height: 22,
                  background: "#F3F1EA",
                  color: "#C4502E",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  fontWeight: 700,
                  borderRadius: "50%",
                }}
              >
                {i + 1}
              </div>
            );
          })}
        </div>

        {/* Right half: white with observations */}
        <div
          className="r-pad"
          style={{
            background: "#FBFAF7",
            padding: "48px 40px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <h2
            style={{
              fontWeight: 800,
              fontSize: 24,
              color: "#2A251E",
              marginBottom: 32,
              lineHeight: 1.3,
            }}
          >
            {title}
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {issues.map((issue, i) => (
              <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                {/* Number circle */}
                <div
                  style={{
                    width: 22,
                    height: 22,
                    minWidth: 22,
                    background: "#C4502E",
                    color: "#F3F1EA",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    fontWeight: 700,
                    borderRadius: "50%",
                    marginTop: 2,
                  }}
                >
                  {i + 1}
                </div>
                <div>
                  <p
                    style={{
                      fontWeight: 700,
                      fontSize: 14,
                      color: "#2A251E",
                      marginBottom: 2,
                    }}
                  >
                    {issue.label}
                  </p>
                  <p style={{ fontSize: 13, color: "#4A4A4A", lineHeight: 1.5 }}>
                    {issue.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
