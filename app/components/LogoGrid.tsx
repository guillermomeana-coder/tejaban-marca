import brandData from "@/app/data/brand-data.json";
import LogoCard from "./LogoCard";
import ScrollReveal from "./ScrollReveal";

export default function LogoGrid() {
  return (
    <section id="logos" className="r-section" style={{ paddingTop: 64, paddingBottom: 64 }}>
      {/* New logos section */}
      <ScrollReveal>
        <h2
          style={{
            fontWeight: 800,
            fontSize: 28,
            color: "#2A251E",
            marginBottom: 8,
          }}
        >
          Cinco logos nuevos
        </h2>
        <p style={{ fontSize: 14, color: "#4A4A4A", marginBottom: 32 }}>
          Conceptos que no parten del icono actual.
        </p>
      </ScrollReveal>

      <div
        className="r-1col"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 24,
          marginBottom: 72,
        }}
      >
        {brandData.logos.new.map((logo) => (
          <LogoCard key={logo.id} logo={logo} />
        ))}
      </div>

      {/* Adjustment logos section */}
      <ScrollReveal>
        <h2
          style={{
            fontWeight: 800,
            fontSize: 28,
            color: "#2A251E",
            marginBottom: 8,
          }}
        >
          Del logo sin &laquo;59&raquo; a once propuestas
        </h2>
        <p style={{ fontSize: 14, color: "#4A4A4A", marginBottom: 32 }}>
          Ajustes sobre el icono existente, sin el numero.
        </p>
      </ScrollReveal>

      <div
        className="r-1col"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 24,
        }}
      >
        {brandData.logos.adjustments.map((logo) => (
          <LogoCard key={logo.id} logo={logo} />
        ))}
      </div>
    </section>
  );
}
