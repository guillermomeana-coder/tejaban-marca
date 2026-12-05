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
      id={`logo-${logo.id}`}
      className="card-hover logo-card"
      style={{
        background: "#FBFAF7",
        border: "1px solid #D9D3C7",
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      {/* Header */}
      <div
        className="r-logo-header"
        style={{
          padding: "16px 20px",
          display: "flex",
          alignItems: "baseline",
          flexWrap: "wrap",
          gap: "4px 10px",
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
            whiteSpace: "nowrap",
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
            textAlign: "right",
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
            padding: "36px 16px",
            color: "#2A251E",
            minHeight: 208,
          }}
        >
          <LogoVisual logoId={logo.id} size={120} />
        </div>
        <div
          className="logo-preview-hover"
          style={{
            background: "#C4502E",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "36px 16px",
            color: "#F3F1EA",
            minHeight: 208,
          }}
        >
          <LogoVisual logoId={logo.id} size={120} />
        </div>
      </div>

      {/* Size test bar */}
      {logo.sizeTest && (
        <div
          className="r-size-bar"
          style={{
            padding: "14px 20px",
            borderTop: "1px solid #D9D3C7",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "12px 28px",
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
              flexBasis: "100%",
            }}
          >
            Prueba de tama&ntilde;o
          </p>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 22, color: "#2A251E" }}>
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
          <p className="r-size-text" style={{ fontSize: 12, color: "#4A4A4A", opacity: 0.7, flex: 1, minWidth: 160, lineHeight: 1.5 }}>
            {logo.sizeTest}
          </p>
        </div>
      )}

      {/* 2-column rationale: QUE SE HIZO + POR QUE */}
      <div className="r-logo-preview" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: "#D9D3C7", borderTop: "1px solid #D9D3C7", borderBottom: "1px solid #D9D3C7", flex: 1 }}>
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
            Qu&eacute; se hizo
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
            Por qu&eacute;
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
