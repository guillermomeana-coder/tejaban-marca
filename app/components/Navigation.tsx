"use client";

const links = [
  { id: "guia", label: "Guía" },
  { id: "combinaciones", label: "Combinaciones" },
  { id: "logos", label: "Logos" },
  { id: "diagnostico", label: "Diagnóstico" },
  { id: "direcciones", label: "Direcciones" },
];

export default function Navigation() {
  return (
    <nav
      className="r-nav"
      style={{
        display: "flex",
        gap: 24,
        paddingTop: 24,
        paddingBottom: 8,
        whiteSpace: "nowrap",
      }}
    >
      {links.map((l) => (
        <a
          key={l.id}
          href={`#${l.id}`}
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "#C4502E",
            textDecoration: "none",
            opacity: 0.5,
          }}
          onMouseOver={(e) => {
            (e.target as HTMLElement).style.opacity = "1";
          }}
          onMouseOut={(e) => {
            (e.target as HTMLElement).style.opacity = "0.5";
          }}
        >
          {l.label}
        </a>
      ))}
    </nav>
  );
}
