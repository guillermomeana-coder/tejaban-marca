import brandData from "@/app/data/brand-data.json";
import LogoVisual from "./LogoVisuals";
import ScrollReveal from "./ScrollReveal";

const steps = [
  {
    number: "1",
    title: "Elijan un logo",
    description:
      "De los 17 que siguen: 6 son nuevos y 11 son ajustes del actual sin el 59.",
  },
  {
    number: "2",
    title: "Elijan una dirección",
    description:
      "Barro, Talavera, Noche y Oro, o Toldo. Cada una cambia colores, voz y materiales.",
  },
  {
    number: "3",
    title: "Se combinan",
    description:
      "El logo elegido toma los colores y el patrón de la dirección. 68 combinaciones posibles.",
  },
];

const recColors: Record<
  string,
  { label: string; palette: string[] }
> = {
  "La Segura": {
    label: "LA SEGURA",
    palette: ["#C4502E", "#7E2F18", "#F3F1EA", "#1F3A4D"],
  },
  "La Recomendada": {
    label: "LA RECOMENDADA",
    palette: ["#C4502E", "#7E2F18", "#F3F1EA", "#1F3A4D"],
  },
  "La Atrevida": {
    label: "LA ATREVIDA",
    palette: ["#2A251E", "#C5994E", "#F3F1EA", "#C4502E"],
  },
};

export default function GuideSection() {
  return (
    <section id="guia" className="r-section" style={{ paddingTop: 56, paddingBottom: 64 }}>
      {/* Eyebrow */}
      <p
        className="animate-title"
        style={{
          fontSize: 11,
          fontWeight: 800,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "#C4502E",
          marginBottom: 12,
        }}
      >
        El Tejaban by Miguel&apos;s &middot; Propuestas de marca
      </p>

      {/* Title */}
      <h1
        className="r-title animate-title"
        style={{
          fontFamily: "var(--font-montserrat), sans-serif",
          fontWeight: 800,
          fontSize: 42,
          color: "#2A251E",
          marginBottom: 40,
          lineHeight: 1.1,
        }}
      >
        Gu&iacute;a para elegir
      </h1>

      {/* 3 steps in a row */}
      <div
        className="r-1col"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 32,
          marginBottom: 64,
        }}
      >
        {steps.map((step, i) => (
          <ScrollReveal key={step.number} delay={i * 0.1}>
            <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              {/* Circled number */}
              <div
                style={{
                  width: 34,
                  height: 34,
                  minWidth: 34,
                  background: "#2A251E",
                  color: "#F3F1EA",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                  fontWeight: 700,
                  fontFamily: "var(--font-montserrat), sans-serif",
                  borderRadius: "50%",
                }}
              >
                {step.number}
              </div>
              <div>
                <p
                  style={{
                    fontWeight: 700,
                    fontSize: 15,
                    color: "#2A251E",
                    marginBottom: 4,
                  }}
                >
                  {step.title}
                </p>
                <p style={{ fontSize: 14, color: "#4A4A4A", lineHeight: 1.5 }}>
                  {step.description}
                </p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Recommended combos subtitle */}
      <h2
        style={{
          fontWeight: 800,
          fontSize: 22,
          color: "#2A251E",
          marginBottom: 24,
        }}
      >
        Tres combinaciones recomendadas
      </h2>

      {/* 3 recommendation cards */}
      <div
        className="r-1col"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 20,
          marginBottom: 72,
        }}
      >
        {brandData.recommendations.map((rec) => {
          const meta = recColors[rec.name] || recColors["La Segura"];
          const dirId = rec.direction;
          const bgColor = dirId === "noche" ? "#2A251E" : "#F3F1EA";
          const logoColor = dirId === "noche" ? "#C5994E" : "#C4502E";

          return (
            <div
              key={rec.name}
              className="rec-card"
              style={{
                background: "#FBFAF7",
                border: "1px solid #D9D3C7",
                padding: 24,
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Label */}
              <p
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: "0.2em",
                  color: "#C4502E",
                  textTransform: "uppercase",
                  marginBottom: 6,
                }}
              >
                {meta.label}
              </p>
              {/* Headline */}
              <p
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#2A251E",
                  marginBottom: 16,
                  lineHeight: 1.2,
                  flex: 1,
                }}
              >
                {rec.subtitle}
              </p>

              {/* Logo preview */}
              <div
                style={{
                  background: bgColor,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: 190,
                  marginBottom: 10,
                  color: logoColor,
                }}
              >
                <LogoVisual logoId={rec.logo} size={112} />
              </div>

              {/* 4-color palette strip */}
              <div
                style={{
                  display: "flex",
                  height: 14,
                  marginBottom: 14,
                }}
              >
                {meta.palette.map((c, i) => (
                  <div
                    key={i}
                    style={{ flex: 1, background: c }}
                  />
                ))}
              </div>

              {/* Description */}
              <p style={{ fontSize: 13, color: "#4A4A4A", lineHeight: 1.5, minHeight: 40 }}>
                {rec.description}
              </p>
              <p
                style={{
                  fontSize: 11,
                  color: "#4A4A4A",
                  opacity: 0.5,
                  marginTop: 8,
                  fontFamily: "var(--font-jetbrains), monospace",
                }}
              >
                {rec.logo.toUpperCase()} + {brandData.directions.find((d) => d.id === rec.direction)?.name ?? rec.direction}
              </p>
            </div>
          );
        })}
      </div>

      {/* Los 11 logos de un vistazo */}
      <h2
        style={{
          fontWeight: 800,
          fontSize: 22,
          color: "#2A251E",
          marginBottom: 20,
        }}
      >
        Los 17 logos de un vistazo
      </h2>

      {/* New logos row */}
      <p
        style={{
          fontSize: 11,
          fontWeight: 800,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "#C4502E",
          marginBottom: 12,
        }}
      >
        Logos nuevos
      </p>
      <div
        className="r-thumbs"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: 12,
          marginBottom: 24,
        }}
      >
        {brandData.logos.new.map((logo) => (
          <a
            key={logo.id}
            href={`#logo-${logo.id}`}
            className="thumb-hover"
            aria-label={`Ver detalle del logo ${logo.id.toUpperCase()} ${logo.name}`}
            style={{
              background: "#F3F1EA",
              border: "1px solid #D9D3C7",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              padding: "18px 8px 12px",
              color: "#2A251E",
              textDecoration: "none",
            }}
          >
            <div style={{ height: 76, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <LogoVisual logoId={logo.id} size={62} />
            </div>
            <p
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: "#2A251E",
                marginTop: 12,
                textAlign: "center",
                lineHeight: 1.6,
              }}
            >
              <span
                style={{
                  background: "#2A251E",
                  color: "#F3F1EA",
                  padding: "2px 6px",
                  fontSize: 9,
                  fontWeight: 700,
                  marginRight: 6,
                  whiteSpace: "nowrap",
                }}
              >
                {logo.id.toUpperCase()}
              </span>
              {logo.name}
            </p>
          </a>
        ))}
      </div>

      {/* Adjustment logos row */}
      <p
        style={{
          fontSize: 11,
          fontWeight: 800,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "#C4502E",
          marginBottom: 12,
        }}
      >
        Ajustes del logo actual
      </p>
      <div
        className="r-thumbs"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: 12,
          marginBottom: 48,
        }}
      >
        {brandData.logos.adjustments.map((logo) => (
          <a
            key={logo.id}
            href={`#logo-${logo.id}`}
            className="thumb-hover"
            aria-label={`Ver detalle del logo ${logo.id.toUpperCase()} ${logo.name}`}
            style={{
              background: "#F3F1EA",
              border: "1px solid #D9D3C7",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              padding: "18px 8px 12px",
              color: "#2A251E",
              textDecoration: "none",
            }}
          >
            <div style={{ height: 76, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <LogoVisual logoId={logo.id} size={62} />
            </div>
            <p
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: "#2A251E",
                marginTop: 12,
                textAlign: "center",
                lineHeight: 1.6,
              }}
            >
              <span
                style={{
                  background: "#2A251E",
                  color: "#F3F1EA",
                  padding: "2px 6px",
                  fontSize: 9,
                  fontWeight: 700,
                  marginRight: 6,
                  whiteSpace: "nowrap",
                }}
              >
                {logo.id.toUpperCase()}
              </span>
              {logo.name}
            </p>
          </a>
        ))}
      </div>

      {/* Footer note */}
      <div
        className="r-1col"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 1,
          background: "#D9D3C7",
        }}
      >
        <div style={{ background: "#FBFAF7", padding: "16px 20px" }}>
          <p
            style={{
              fontSize: 11,
              fontWeight: 800,
              color: "#2A251E",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: 4,
            }}
          >
            Qu&eacute; es definitivo
          </p>
          <p style={{ fontSize: 13, color: "#4A4A4A", lineHeight: 1.5 }}>
            Los 17 conceptos de logo y las 4 direcciones de marca están definidos.
          </p>
        </div>
        <div style={{ background: "#FBFAF7", padding: "16px 20px" }}>
          <p
            style={{
              fontSize: 11,
              fontWeight: 800,
              color: "#2A251E",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: 4,
            }}
          >
            Qu&eacute; es aproximado
          </p>
          <p style={{ fontSize: 13, color: "#4A4A4A", lineHeight: 1.5 }}>
            Los dibujos son bocetos funcionales: el logo final se pule en vectores una vez elegido.
          </p>
        </div>
        <div style={{ background: "#FBFAF7", padding: "16px 20px" }}>
          <p
            style={{
              fontSize: 11,
              fontWeight: 800,
              color: "#2A251E",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: 4,
            }}
          >
            Qu&eacute; falta
          </p>
          <p style={{ fontSize: 13, color: "#4A4A4A", lineHeight: 1.5 }}>
            Fotos reales, aplicaciones mockup y manual final se hacen despu&eacute;s de la elecci&oacute;n.
          </p>
        </div>
      </div>
    </section>
  );
}
