import LogoVisual from "./LogoVisuals";

interface LogoData {
  id: string;
  name: string;
  concept: string;
  description: string;
  why: string;
  goodFor: string;
  warning: string;
  sizeTest?: string;
}

export default function LogoCard({ logo }: { logo: LogoData }) {
  return (
    <div
      className="card-hover"
      style={{
        background: "#FBFAF7",
        border: "1px solid #D9D3C7",
      }}
    >
      {/* Header */}
      <div
        className="r-logo-header"
        style={{
          padding: "16px 20px",
          display: "flex",
          alignItems: "baseline",
          gap: 10,
          borderBottom: "1px solid #D9D3C7",
        }}
      >
        <span
          style={{
            background: "#2A251E",
            color: "#F3F1EA",
            padding: "3px 8px",
            fontSize: 11,
            fontWeight: 700,
            fontFamily: "var(--font-montserrat), sans-serif",
          }}
        >
          {logo.id.toUpperCase()}
        </span>
        <span
          style={{
            fontWeight: 700,
            fontSize: 20,
            color: "#2A251E",
          }}
        >
          {logo.name}
        </span>
        <span
          className="r-concept"
          style={{
            fontSize: 13,
            color: "#4A4A4A",
            marginLeft: "auto",
          }}
        >
          {logo.concept}
        </span>
      </div>

      {/* 2-column: logo on light + logo on terracotta */}
      <div className="r-logo-preview" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: "#D9D3C7" }}>
        <div
          className="logo-preview-hover"
          style={{
            background: "#F3F1EA",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px 20px",
            color: "#2A251E",
            minHeight: 180,
          }}
        >
          <LogoVisual logoId={logo.id} size={90} />
        </div>
        <div
          className="logo-preview-hover"
          style={{
            background: "#C4502E",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px 20px",
            color: "#F3F1EA",
            minHeight: 180,
          }}
        >
          <LogoVisual logoId={logo.id} size={90} />
        </div>
      </div>

      {/* Size test bar */}
      {logo.sizeTest && (
        <div
          className="r-size-bar"
          style={{
            padding: "12px 20px",
            borderTop: "1px solid #D9D3C7",
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <p
            style={{
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#4A4A4A",
              opacity: 0.5,
              whiteSpace: "nowrap",
            }}
          >
            Prueba de tamano
          </p>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 20, color: "#2A251E" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <LogoVisual logoId={logo.id} size={64} />
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: 9, color: "#4A4A4A", opacity: 0.4 }}>64px</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <LogoVisual logoId={logo.id} size={36} />
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: 9, color: "#4A4A4A", opacity: 0.4 }}>36px</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <LogoVisual logoId={logo.id} size={20} />
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: 9, color: "#4A4A4A", opacity: 0.4 }}>20px</span>
            </div>
          </div>
          <p className="r-size-text" style={{ fontSize: 12, color: "#4A4A4A", opacity: 0.6, marginLeft: "auto" }}>
            {logo.sizeTest}
          </p>
        </div>
      )}

      {/* 2-column rationale: QUE SE HIZO + POR QUE */}
      <div className="r-logo-preview" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: "#D9D3C7" }}>
        <div style={{ background: "#FBFAF7", padding: "16px 20px" }}>
          <p
            style={{
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#4A4A4A",
              opacity: 0.5,
              marginBottom: 8,
            }}
          >
            Que se hizo
          </p>
          <p style={{ fontSize: 13, color: "#2A251E", lineHeight: 1.6 }}>
            {logo.description}
          </p>
        </div>
        <div style={{ background: "#FBFAF7", padding: "16px 20px" }}>
          <p
            style={{
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#4A4A4A",
              opacity: 0.5,
              marginBottom: 8,
            }}
          >
            Por que
          </p>
          <p style={{ fontSize: 13, color: "#2A251E", lineHeight: 1.6 }}>
            {logo.why}
          </p>
        </div>
      </div>

      {/* Footer strip: Conviene si / Cuidado */}
      <div className="r-logo-preview" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: "#D9D3C7" }}>
        <div style={{ background: "#FBFAF7", padding: "12px 20px" }}>
          <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "#2A251E", opacity: 0.5, marginBottom: 4 }}>
            Conviene si...
          </p>
          <p style={{ fontSize: 12, color: "#4A4A4A", lineHeight: 1.5 }}>
            {logo.goodFor}
          </p>
        </div>
        <div style={{ background: "#FBFAF7", padding: "12px 20px" }}>
          <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C4502E", marginBottom: 4 }}>
            Cuidado.
          </p>
          <p style={{ fontSize: 12, color: "#4A4A4A", lineHeight: 1.5 }}>
            {logo.warning}
          </p>
        </div>
      </div>
    </div>
  );
}
