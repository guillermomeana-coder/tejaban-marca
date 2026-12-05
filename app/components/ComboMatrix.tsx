import brandData from "@/app/data/brand-data.json";
import LogoVisual from "./LogoVisuals";

const directions = brandData.directions;
const allLogos = [
  ...brandData.logos.new.map((l) => ({ ...l, category: "nuevo" })),
  ...brandData.logos.adjustments.map((l) => ({ ...l, category: "ajuste" })),
];

const dirColors: Record<string, { bg: string; fg: string }> = {
  barro: { bg: "#F3F1EA", fg: "#C4502E" },
  talavera: { bg: "#F3F1EA", fg: "#1F3A4D" },
  noche: { bg: "#2A251E", fg: "#C5994E" },
  toldo: { bg: "#F3F1EA", fg: "#C4502E" },
};

function PatternStrip({ dirId }: { dirId: string }) {
  const h = 22;
  if (dirId === "barro") {
    return (
      <div
        style={{
          height: h,
          background: "#C4502E",
          backgroundImage:
            "radial-gradient(circle 6px at 10px 11px, #7E2F18 5px, transparent 5.5px), radial-gradient(circle 6px at 26px 11px, #7E2F18 5px, transparent 5.5px)",
          backgroundSize: "32px 22px",
        }}
      />
    );
  }
  if (dirId === "talavera") {
    return (
      <div style={{ height: h, display: "flex" }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              background:
                i % 3 === 0 ? "#1F3A4D" : i % 3 === 1 ? "#5E95A4" : "#F3F1EA",
            }}
          />
        ))}
      </div>
    );
  }
  if (dirId === "noche") {
    return (
      <div
        style={{
          height: h,
          background: "#2A251E",
          borderTop: "1px solid #C5994E",
          borderBottom: "1px solid #C5994E",
        }}
      />
    );
  }
  // toldo
  return (
    <div
      style={{
        height: h,
        background: `repeating-linear-gradient(
          90deg,
          #C4502E 0px,
          #C4502E 12px,
          #F3F1EA 12px,
          #F3F1EA 24px
        )`,
      }}
    />
  );
}

export default function ComboMatrix() {
  return (
    <section
      id="combinaciones"
      className="r-section"
      style={{ paddingTop: 64, paddingBottom: 64 }}
    >
      <h2
        style={{
          fontWeight: 800,
          fontSize: 28,
          color: "#2A251E",
          marginBottom: 8,
        }}
      >
        Matriz de combinaciones
      </h2>
      <p style={{ fontSize: 14, color: "#4A4A4A", marginBottom: 32 }}>
        17 logos × 4 direcciones = 68 opciones. Cada celda muestra el logo con los colores y el patrón de la dirección.
      </p>

      <p className="r-only-mobile" style={{ fontSize: 12, fontWeight: 600, color: "#C4502E", marginBottom: 10 }}>
        &#8594; Desliza la tabla hacia los lados para ver las 4 direcciones
      </p>

      {/* Grid */}
      <div style={{ overflowX: "auto", border: "1px solid #D9D3C7" }}>
        <div
          className="r-matrix"
          style={{
            display: "grid",
            gridTemplateColumns: "190px repeat(4, 1fr)",
            gap: 1,
            background: "#D9D3C7",
            minWidth: 700,
          }}
        >
          {/* Header row */}
          <div className="matrix-name" style={{ background: "#E4E1DA", padding: "10px 12px" }} />
          {directions.map((dir) => (
            <div
              key={dir.id}
              style={{
                background: "#E4E1DA",
                padding: "10px 12px",
                textAlign: "center",
              }}
            >
              <p
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#2A251E",
                }}
              >
                {dir.name}
              </p>
            </div>
          ))}

          {/* Logo rows */}
          {allLogos.map((logo) => (
            <div key={logo.id} style={{ display: "contents" }}>
              {/* Left cell: logo name */}
              <div
                className="matrix-name"
                style={{
                  background: "#FBFAF7",
                  padding: "12px 14px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <p style={{ fontSize: 13, fontWeight: 700, color: "#2A251E", lineHeight: 1.3 }}>
                  <span
                    style={{
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: 10,
                      color: "#4A4A4A",
                      opacity: 0.5,
                      marginRight: 6,
                    }}
                  >
                    {logo.id.toUpperCase()}
                  </span>
                  {logo.name}
                </p>
                <p
                  style={{
                    fontSize: 10,
                    color: "#4A4A4A",
                    opacity: 0.5,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginTop: 2,
                  }}
                >
                  {logo.category === "nuevo" ? "Nuevo" : "Ajuste"}
                </p>
              </div>

              {/* 4 direction cells */}
              {directions.map((dir) => {
                const c = dirColors[dir.id];
                return (
                  <div
                    key={`${logo.id}-${dir.id}`}
                    className="matrix-cell"
                    style={{
                      background: "#FBFAF7",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    {/* Logo preview */}
                    <div
                      style={{
                        flex: 1,
                        background: c.bg,
                        color: c.fg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "14px 4px",
                        minHeight: 84,
                      }}
                    >
                      <LogoVisual logoId={logo.id} size={46} />
                    </div>
                    {/* Pattern strip */}
                    <PatternStrip dirId={dir.id} />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
