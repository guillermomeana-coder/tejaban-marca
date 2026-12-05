import brandData from "@/app/data/brand-data.json";
import SlideDeck from "./SlideDeck";

interface DirectionData {
  id: string;
  name: string;
  subtitle: string;
  concept: string;
  description: string;
  audience: string;
  risk: string;
  stays: string;
  changes: string;
  new: string;
  typography: string;
  pattern: string;
  voice: string[];
  taglines: string[];
  photography: string;
  applications: string[];
}

function getColors(id: string) {
  const c = brandData.colors[id as keyof typeof brandData.colors];
  if (!c) return [];
  const result: { color: string; name: string }[] = [];
  if ("primary" in c && c.primary)
    result.push({ color: c.primary, name: c.primaryName ?? "Principal" });
  if ("dark" in c && c.dark)
    result.push({ color: c.dark, name: (c as Record<string, string>).darkName ?? "Oscuro" });
  if ("secondary" in c && c.secondary)
    result.push({ color: c.secondary, name: (c as Record<string, string>).secondaryName ?? "Secundario" });
  if ("light" in c && c.light)
    result.push({ color: c.light, name: c.lightName ?? "Claro" });
  if ("accent" in c && c.accent)
    result.push({ color: c.accent, name: c.accentName ?? "Acento" });
  return result;
}

function getDirFg(id: string) {
  if (id === "noche") return "#F3F1EA";
  if (id === "talavera") return "#1F3A4D";
  return "#C4502E";
}

function PatternPreview({ id }: { id: string }) {
  if (id === "barro") {
    return (
      <div
        style={{
          width: "100%",
          height: 80,
          background: "#C4502E",
          backgroundImage:
            "radial-gradient(circle 8px at 14px 14px, #7E2F18 7px, transparent 7.5px), radial-gradient(circle 8px at 34px 14px, #7E2F18 7px, transparent 7.5px)",
          backgroundSize: "40px 28px",
        }}
      />
    );
  }
  if (id === "talavera") {
    return (
      <div style={{ width: "100%", height: 80, display: "flex", flexWrap: "wrap" }}>
        {Array.from({ length: 24 }).map((_, i) => (
          <div
            key={i}
            style={{
              width: "calc(100%/8)",
              height: "calc(80px/3)",
              background:
                i % 3 === 0 ? "#1F3A4D" : i % 3 === 1 ? "#5E95A4" : "#F3F1EA",
            }}
          />
        ))}
      </div>
    );
  }
  if (id === "noche") {
    return (
      <div
        style={{
          width: "100%",
          height: 80,
          background: "#2A251E",
          position: "relative",
          border: "1px solid #C5994E",
        }}
      >
        {Array.from({ length: 7 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: `${14 + i * 12}%`,
              width: 1,
              background: "#C5994E",
              opacity: 0.3,
            }}
          />
        ))}
      </div>
    );
  }
  // toldo
  return (
    <div
      style={{
        width: "100%",
        height: 80,
        background: `repeating-linear-gradient(
          90deg,
          #C4502E 0px,
          #C4502E 16px,
          #F3F1EA 16px,
          #F3F1EA 32px
        )`,
      }}
    />
  );
}

const slideW = 880;

export default function DirectionDetail({
  direction,
  index,
}: {
  direction: DirectionData;
  index: number;
}) {
  const colors = getColors(direction.id);
  const fg = getDirFg(direction.id);
  const isNoche = direction.id === "noche";
  const useSerif = isNoche;

  return (
    <div
      className="r-direction"
      style={{
        paddingTop: 56,
        paddingBottom: 56,
        borderTop: index === 0 ? "none" : "1px solid #D9D3C7",
      }}
    >
      {/* Direction header */}
      <div style={{ marginBottom: 24 }}>
        <p
          style={{
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "#C4502E",
            marginBottom: 4,
          }}
        >
          Direcci&oacute;n {String(index + 1).padStart(2, "0")}
        </p>
        <h2
          style={{
            fontFamily: useSerif
              ? "var(--font-dm-serif), serif"
              : "var(--font-montserrat), sans-serif",
            fontWeight: useSerif ? 400 : 800,
            fontSize: 36,
            color: "#2A251E",
            marginBottom: 4,
          }}
        >
          {direction.name}
        </h2>
        <p style={{ fontSize: 16, color: "#4A4A4A" }}>{direction.subtitle}</p>
      </div>

      <SlideDeck total={6} label={direction.name}>
        {/* Slide 1: Portada — each direction has its own color + visual */}
        <div
          style={{
            minWidth: slideW,
            width: slideW,
            background: direction.id === "talavera" ? "#1F3A4D"
              : direction.id === "noche" ? "#2A251E"
              : "#C4502E",
            color: direction.id === "noche" ? "#C5994E" : "#F3F1EA",
            padding: "48px 48px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            minHeight: 360,
          }}
        >
          <p
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              opacity: 0.5,
              marginBottom: 16,
            }}
          >
            Portada
          </p>

          {/* Talavera: icon inside a tile/loseta frame */}
          {direction.id === "talavera" && (
            <div style={{ marginBottom: 20 }}>
              <div style={{
                width: 140, height: 140,
                border: "3px solid #5E95A4",
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: 20,
              }}>
                <div style={{
                  width: 56, height: 84,
                  background: "#F3F1EA",
                  WebkitMask: "url(/svgs/tj-icono.svg) center/contain no-repeat",
                  mask: "url(/svgs/tj-icono.svg) center/contain no-repeat",
                }} />
              </div>
              <h3 className="r-portada-name" style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 700, fontSize: 36, lineHeight: 1.15, letterSpacing: "0.14em", marginBottom: 6, whiteSpace: "nowrap" }}>EL TEJABAN</h3>
              <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.3em", opacity: 0.6 }}>BY MIGUEL&apos;S</p>
            </div>
          )}

          {/* Toldo: stacked block letters */}
          {direction.id === "toldo" && (
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 12 }}>
                <div style={{ display: "flex", gap: 4 }}>
                  <span style={{ background: "#7E2F18", color: "#F3F1EA", height: 52, padding: "0 14px", display: "flex", alignItems: "center", fontSize: 32, fontWeight: 800, lineHeight: 1 }}>EL</span>
                  <div style={{ width: 52, height: 52, background: "#7E2F18", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ width: 26, height: 39, background: "#F3F1EA", WebkitMask: "url(/svgs/tj-icono.svg) center/contain no-repeat", mask: "url(/svgs/tj-icono.svg) center/contain no-repeat" }} />
                  </div>
                </div>
                <span style={{ background: "#7E2F18", color: "#F3F1EA", height: 52, padding: "0 14px", display: "flex", alignItems: "center", fontSize: 32, fontWeight: 800, lineHeight: 1, alignSelf: "flex-start" }}>TEJA</span>
                <span style={{ background: "#7E2F18", color: "#F3F1EA", height: 52, padding: "0 14px", display: "flex", alignItems: "center", fontSize: 32, fontWeight: 800, lineHeight: 1, alignSelf: "flex-start" }}>BAN</span>
              </div>
              <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.3em", opacity: 0.6 }}>BY MIGUEL&apos;S</p>
            </div>
          )}

          {/* Barro + Noche: standard layout */}
          {(direction.id === "barro" || direction.id === "noche") && (
            <>
              <h3
                style={{
                  fontFamily: useSerif ? "var(--font-dm-serif), serif" : "var(--font-montserrat), sans-serif",
                  fontWeight: useSerif ? 400 : 800,
                  fontSize: 48,
                  lineHeight: 1.1,
                  marginBottom: 12,
                }}
              >
                {direction.name}
              </h3>
              <p style={{ fontSize: 20, opacity: 0.7, marginBottom: 8 }}>{direction.subtitle}</p>
              <p style={{ fontSize: 16, opacity: 0.5, maxWidth: 500 }}>{direction.concept}</p>
            </>
          )}
        </div>

        {/* Slide 2: La idea */}
        <div
          style={{
            minWidth: slideW,
            width: slideW,
            background: "#FBFAF7",
            padding: "48px 48px",
            minHeight: 360,
          }}
        >
          <p
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#C4502E",
              marginBottom: 20,
            }}
          >
            La idea
          </p>
          <p
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: "#2A251E",
              marginBottom: 12,
              maxWidth: 500,
            }}
          >
            {direction.concept}
          </p>
          <p
            style={{
              fontSize: 14,
              color: "#4A4A4A",
              lineHeight: 1.6,
              marginBottom: 24,
              maxWidth: 600,
            }}
          >
            {direction.description}
          </p>

          <div className="r-dir-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
            <div style={{ background: "#F3F1EA", padding: "14px 18px" }}>
              <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "#4A4A4A", opacity: 0.5, marginBottom: 4 }}>P&uacute;blico</p>
              <p style={{ fontSize: 13, color: "#2A251E", lineHeight: 1.5 }}>{direction.audience}</p>
            </div>
            <div style={{ background: "#F3F1EA", padding: "14px 18px" }}>
              <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C4502E", marginBottom: 4 }}>Riesgo</p>
              <p style={{ fontSize: 13, color: "#2A251E", lineHeight: 1.5 }}>{direction.risk}</p>
            </div>
          </div>

          <div className="r-dir-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 1, background: "#D9D3C7" }}>
            <div style={{ background: "#F3F1EA", padding: "12px 16px" }}>
              <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "#4A4A4A", opacity: 0.5, marginBottom: 4 }}>Se queda</p>
              <p style={{ fontSize: 12, color: "#2A251E", lineHeight: 1.5 }}>{direction.stays}</p>
            </div>
            <div style={{ background: "#F3F1EA", padding: "12px 16px" }}>
              <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "#4A4A4A", opacity: 0.5, marginBottom: 4 }}>Cambia</p>
              <p style={{ fontSize: 12, color: "#2A251E", lineHeight: 1.5 }}>{direction.changes}</p>
            </div>
            <div style={{ background: "#F3F1EA", padding: "12px 16px" }}>
              <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "#4A4A4A", opacity: 0.5, marginBottom: 4 }}>Nuevo</p>
              <p style={{ fontSize: 12, color: "#2A251E", lineHeight: 1.5 }}>{direction.new}</p>
            </div>
          </div>
        </div>

        {/* Slide 3: Logotipo */}
        <div
          style={{
            minWidth: slideW,
            width: slideW,
            background: "#FBFAF7",
            padding: "48px 48px",
            minHeight: 360,
          }}
        >
          <p
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#C4502E",
              marginBottom: 20,
            }}
          >
            Logotipo
          </p>
          <div className="r-dir-grid-2" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, background: "#D9D3C7" }}>
            {[
              { label: "Principal", inverted: false, svg: "/svgs/tj-icono.svg" },
              { label: "Sobre color", inverted: true, svg: "/svgs/tj-icono.svg" },
              { label: "Horizontal", inverted: false, svg: "/svgs/tj-techo.svg" },
              { label: "Reducido", inverted: false, svg: "/svgs/tj-charro.svg" },
            ].map((variant) => (
              <div
                key={variant.label}
                style={{
                  background: variant.inverted ? (isNoche ? "#2A251E" : fg) : "#F3F1EA",
                  color: variant.inverted ? (isNoche ? "#C5994E" : "#F3F1EA") : (isNoche ? "#2A251E" : fg),
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "28px 12px 20px",
                  minHeight: 220,
                }}
              >
                {/* Lockup: mark via CSS mask + name where the variant carries it */}
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: variant.label === "Horizontal" ? "row" : "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: variant.label === "Horizontal" ? 10 : 12,
                  }}
                >
                  <div
                    style={{
                      width: variant.label === "Horizontal" ? 40 : 48,
                      height: variant.label === "Horizontal" ? 26 : 72,
                      flexShrink: 0,
                      background: "currentColor",
                      WebkitMask: `url(${variant.svg}) center/contain no-repeat`,
                      mask: `url(${variant.svg}) center/contain no-repeat`,
                    }}
                  />
                  {variant.label !== "Reducido" && (
                    <span
                      style={{
                        fontFamily: useSerif ? "var(--font-dm-serif), serif" : "var(--font-montserrat), sans-serif",
                        fontWeight: useSerif ? 400 : 800,
                        fontSize: useSerif ? 16 : 12,
                        letterSpacing: useSerif ? "0.03em" : "0.14em",
                        marginRight: useSerif ? "-0.03em" : "-0.14em",
                        lineHeight: 1,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {useSerif ? "El Tejaban" : "EL TEJABAN"}
                    </span>
                  )}
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-jetbrains), monospace",
                    fontSize: 9,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    opacity: 0.6,
                    marginTop: 16,
                  }}
                >
                  {variant.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Slide 4: Color, Letra, Patron */}
        <div
          style={{
            minWidth: slideW,
            width: slideW,
            background: "#FBFAF7",
            padding: "48px 48px",
            minHeight: 360,
          }}
        >
          <p
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#C4502E",
              marginBottom: 24,
            }}
          >
            Color, Letra y Patr&oacute;n
          </p>

          <div className="r-dir-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 32 }}>
            {/* Colors */}
            <div>
              <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "#4A4A4A", opacity: 0.5, marginBottom: 12 }}>Paleta</p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                {colors.map((c) => (
                  <div key={c.color} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        background: c.color,
                        border: "1px solid #D9D3C7",
                      }}
                    />
                    <span style={{ fontSize: 10, fontWeight: 700, color: "#2A251E", textTransform: "uppercase" }}>{c.name}</span>
                    <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: 10, color: "#4A4A4A", opacity: 0.5 }}>{c.color}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Typography */}
            <div>
              <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "#4A4A4A", opacity: 0.5, marginBottom: 12 }}>Tipograf&iacute;a</p>
              <p style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 800, fontSize: 24, lineHeight: 1.2, color: "#2A251E", marginBottom: 8 }}>Montserrat Bold</p>
              <p style={{ fontFamily: "var(--font-montserrat), sans-serif", fontSize: 15, color: "#4A4A4A", marginBottom: 8 }}>Montserrat Regular para textos</p>
              {useSerif && (
                <p style={{ fontFamily: "var(--font-dm-serif), serif", fontSize: 24, color: "#2A251E", marginBottom: 8 }}>DM Serif Display</p>
              )}
              <p style={{ fontSize: 12, color: "#4A4A4A", opacity: 0.5, lineHeight: 1.5 }}>{direction.typography}</p>
            </div>

            {/* Pattern */}
            <div>
              <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "#4A4A4A", opacity: 0.5, marginBottom: 12 }}>Patr&oacute;n</p>
              <PatternPreview id={direction.id} />
              <p style={{ fontSize: 12, color: "#4A4A4A", opacity: 0.6, marginTop: 10, lineHeight: 1.5 }}>{direction.pattern}</p>
            </div>
          </div>
        </div>

        {/* Slide 5: Voz y Redes */}
        <div
          style={{
            minWidth: slideW,
            width: slideW,
            background: "#FBFAF7",
            padding: "48px 48px",
            minHeight: 360,
          }}
        >
          <p
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#C4502E",
              marginBottom: 24,
            }}
          >
            Voz y Redes
          </p>

          <div className="r-dir-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
            <div>
              <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "#4A4A4A", opacity: 0.5, marginBottom: 10 }}>Atributos de voz</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
                {direction.voice.map((v) => (
                  <span
                    key={v}
                    style={{
                      padding: "6px 12px",
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      border: "1px solid #D9D3C7",
                      color: "#2A251E",
                    }}
                  >
                    {v}
                  </span>
                ))}
              </div>

              <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "#4A4A4A", opacity: 0.5, marginBottom: 10 }}>Taglines</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {direction.taglines.map((t, i) => (
                  <p
                    key={t}
                    style={{
                      fontSize: i === 0 ? 26 : 20,
                      fontWeight: 800,
                      lineHeight: 1.15,
                      color: "#2A251E",
                    }}
                  >
                    {t}
                  </p>
                ))}
              </div>
            </div>

            <div>
              <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "#4A4A4A", opacity: 0.5, marginBottom: 10 }}>Fotograf&iacute;a</p>
              <p style={{ fontSize: 13, color: "#4A4A4A", lineHeight: 1.6, marginBottom: 24 }}>{direction.photography}</p>

              <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "#4A4A4A", opacity: 0.5, marginBottom: 10 }}>Ejemplo de posts</p>
              <div style={{ display: "flex", gap: 12 }}>
                {["Story 9:16", "Feed 1:1", "Perfil"].map((label) => (
                  <div
                    key={label}
                    style={{
                      width: label.includes("Story") ? 56 : 64,
                      height: label.includes("Story") ? 100 : 64,
                      background: "#E4E1DA",
                      border: "1px solid #D9D3C7",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span style={{ fontSize: 8, color: "#4A4A4A", opacity: 0.4, textTransform: "uppercase" }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Slide 6: Aplicaciones */}
        <div
          style={{
            minWidth: slideW,
            width: slideW,
            background: "#FBFAF7",
            padding: "48px 48px",
            minHeight: 360,
          }}
        >
          <p
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#C4502E",
              marginBottom: 24,
            }}
          >
            Aplicaciones
          </p>

          <div
            className="r-dir-grid-2"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 1,
              background: "#D9D3C7",
            }}
          >
            {direction.applications.map((app) => (
              <div
                key={app}
                style={{
                  background: "#F3F1EA",
                  padding: "20px 16px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  minHeight: 80,
                }}
              >
                <p
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#2A251E",
                    textAlign: "center",
                  }}
                >
                  {app}
                </p>
              </div>
            ))}
            {/* Fillers so an incomplete last row keeps the same background */}
            {Array.from({ length: (4 - (direction.applications.length % 4)) % 4 }).map((_, i) => (
              <div key={`filler-${i}`} aria-hidden="true" style={{ background: "#F3F1EA", minHeight: 80 }} />
            ))}
          </div>

          <p
            style={{
              fontSize: 11,
              color: "#4A4A4A",
              opacity: 0.4,
              marginTop: 16,
              fontStyle: "italic",
            }}
          >
            Estos son ejemplos. La lista final se ajusta al presupuesto y los tiempos de apertura.
          </p>
        </div>
      </SlideDeck>
    </div>
  );
}
