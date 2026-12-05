import brandData from "@/app/data/brand-data.json";
import Navigation from "./components/Navigation";
import GuideSection from "./components/GuideSection";
import ComboMatrix from "./components/ComboMatrix";
import LogoGrid from "./components/LogoGrid";
import DiagnosticSection from "./components/DiagnosticSection";
import DirectionDetail from "./components/DirectionDetail";
import MockupSection from "./components/MockupSection";
import ScrollReveal from "./components/ScrollReveal";

function Divider() {
  return <div className="section-divider" />;
}

export default function Home() {
  return (
    <main className="r-main" style={{ maxWidth: 1120, margin: "0 auto", padding: "0 32px" }}>
      <Navigation />

      {/* 1. Guide + Recommendations */}
      <GuideSection />

      <Divider />

      {/* 2. Combo Matrix */}
      <ComboMatrix />

      <Divider />

      {/* 3. Logo Grid */}
      <LogoGrid />

      <Divider />

      {/* 4. Diagnostic */}
      <DiagnosticSection />

      <Divider />

      {/* 5. Direction Details */}
      <div id="direcciones">
        {brandData.directions.map((direction, i) => (
          <DirectionDetail key={direction.id} direction={direction} index={i} />
        ))}
      </div>

      <Divider />

      {/* 6. Mockups */}
      <MockupSection />

      {/* Closing note */}
      <ScrollReveal>
        <div
          style={{
            marginTop: 24,
            padding: "40px 24px",
            background: "#FBFAF7",
            border: "1px solid #D9D3C7",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontSize: 15,
              color: "#2A251E",
              lineHeight: 1.7,
              maxWidth: 600,
              margin: "0 auto",
            }}
          >
            Esto es un muestreo. Su respuesta nos ayudar&aacute; a profundizar sobre alguno de estos conceptos u otro diferente que quieran explorar.
          </p>
        </div>
      </ScrollReveal>

      {/* Footer */}
      <footer
        className="r-footer"
        style={{
          padding: "48px 0",
          marginTop: 64,
          borderTop: "1px solid #D9D3C7",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <p
          style={{
            fontSize: 11,
            letterSpacing: "0.15em",
            fontWeight: 800,
            textTransform: "uppercase",
            color: "rgba(196,80,46,0.7)",
          }}
        >
          El Tejaban by Miguel&apos;s — Propuestas de Marca
        </p>
        <p style={{ fontSize: 11, color: "rgba(126,47,24,0.6)" }}>
          M&eacute;rida, Zona Norte — Apertura marzo 2027
        </p>
      </footer>
    </main>
  );
}
