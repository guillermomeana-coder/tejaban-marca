/**
 * Inline SVG illustrations for each logo concept.
 * 5a-5f use the original icon SVG (via CSS mask for the icon part).
 * 6a-6f are geometric inline SVGs.
 */

interface LogoVisualProps {
  logoId: string;
  className?: string;
  size?: number;
}

function IconMask({ width, height, color, svg = "/svgs/tj-icono.svg" }: { width: number; height: number; color: string; svg?: string }) {
  return (
    <div
      style={{
        width,
        height,
        background: color,
        WebkitMask: `url(${svg}) center/contain no-repeat`,
        mask: `url(${svg}) center/contain no-repeat`,
        flexShrink: 0,
      }}
    />
  );
}

export default function LogoVisual({ logoId, size = 80 }: LogoVisualProps) {
  const color = "currentColor";

  switch (logoId) {
    // --- ADJUSTMENTS (5a-5f) ---
    case "5a": // Reequilibrado - icon left + name right in one line
      return (
        <div style={{ display: "flex", alignItems: "center", gap: size * 0.1 }}>
          <IconMask width={size * 0.25} height={size * 0.38} color={color} />
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 800, fontSize: size * 0.1, letterSpacing: "0.08em" }}>EL TEJABAN</span>
            <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 400, fontSize: size * 0.06, letterSpacing: "0.12em", opacity: 0.6 }}>by Miguel&apos;s</span>
          </div>
        </div>
      );

    case "5b": // Eje central - icon centered above name
      return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: size * 0.06 }}>
          <IconMask width={size * 0.3} height={size * 0.45} color={color} />
          <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 800, fontSize: size * 0.09, letterSpacing: "0.15em", textAlign: "center" }}>EL TEJABAN</span>
          <div style={{ width: size * 0.6, height: 1, background: color, opacity: 0.3 }} />
          <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 400, fontSize: size * 0.055, letterSpacing: "0.2em", opacity: 0.6, textAlign: "center" }}>by Miguel&apos;s</span>
          <div style={{ width: size * 0.6, height: 1, background: color, opacity: 0.3 }} />
        </div>
      );

    case "5d": // El charro - circular seal
      return (
        <div style={{ width: size, height: size, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg viewBox="0 0 80 80" width={size} height={size} fill="none" stroke={color}>
            <circle cx="40" cy="40" r="36" strokeWidth="1.5" />
            <circle cx="40" cy="40" r="33" strokeWidth="0.5" opacity="0.4" />
          </svg>
          <div style={{ position: "absolute", top: "15%", left: "25%", width: "50%", height: "55%" }}>
            <IconMask width={size * 0.5} height={size * 0.55} color={color} svg="/svgs/tj-charro.svg" />
          </div>
        </div>
      );

    case "5e": { // Emblema - arch plaque, generous proportions
      const archW = size * 1.6;
      const bw = Math.max(1.5, size * 0.022);
      return (
        <div style={{
          width: archW,
          border: `${bw}px solid ${color}`,
          borderRadius: `${archW / 2}px ${archW / 2}px 0 0`,
          padding: `${archW * 0.35}px ${size * 0.12}px ${size * 0.1}px`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: size * 0.04,
          boxSizing: "border-box" as const,
        }}>
          <IconMask width={size * 0.18} height={size * 0.27} color={color} />
          <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 700, fontSize: size * 0.065, letterSpacing: "0.1em", textAlign: "center" }}>EL TEJABAN</span>
          <div style={{ width: size * 0.2, height: 1, background: color, opacity: 0.4 }} />
          <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 600, fontSize: size * 0.03, letterSpacing: "0.15em", textAlign: "center" }}>BY MIGUEL&apos;S</span>
        </div>
      );
    }

    case "5f": // Miguel's al frente - icon + Miguel's big in DM Serif
      return (
        <div style={{ display: "flex", alignItems: "center", gap: size * 0.1 }}>
          <IconMask width={size * 0.22} height={size * 0.33} color={color} />
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontFamily: "var(--font-dm-serif), serif", fontStyle: "italic", fontSize: size * 0.2, lineHeight: "1" }}>Miguel&apos;s</span>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: size * 0.06, height: 1, background: color, opacity: 0.5, flexShrink: 0 }} />
              <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 700, fontSize: size * 0.05, letterSpacing: "0.26em", whiteSpace: "nowrap" }}>EL TEJABAN</span>
            </div>
            <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 600, fontSize: size * 0.03, letterSpacing: "0.3em", opacity: 0.6, whiteSpace: "nowrap" }}>COCINA Y TEQUILERÍA</span>
          </div>
        </div>
      );

    case "5j": // Techo + nombre - solo el techo simplificado + nombre limpio
      return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: size * 0.06 }}>
          <IconMask width={size * 0.3} height={size * 0.18} color={color} svg="/svgs/tj-techo.svg" />
          <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 800, fontSize: size * 0.11, letterSpacing: "0.12em", textAlign: "center" }}>EL TEJABAN</span>
          <div style={{ width: size * 0.4, height: 1, background: color, opacity: 0.25 }} />
          <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 500, fontSize: size * 0.045, letterSpacing: "0.2em", opacity: 0.5, textAlign: "center" }}>BY MIGUEL&apos;S</span>
        </div>
      );

    case "5k": // Charro solo - solo el charro + nombre horizontal
      return (
        <div style={{ display: "flex", alignItems: "center", gap: size * 0.1 }}>
          <IconMask width={size * 0.2} height={size * 0.3} color={color} svg="/svgs/tj-charro.svg" />
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 800, fontSize: size * 0.1, letterSpacing: "0.1em" }}>EL TEJABAN</span>
            <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 400, fontSize: size * 0.05, letterSpacing: "0.15em", opacity: 0.5 }}>by Miguel&apos;s</span>
          </div>
        </div>
      );

    case "5l": // Limpio - icono completo sin adornos, lo más simple posible
      return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: size * 0.04 }}>
          <IconMask width={size * 0.22} height={size * 0.33} color={color} />
          <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 800, fontSize: size * 0.1, letterSpacing: "0.14em", textAlign: "center" }}>EL TEJABAN</span>
          <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 400, fontSize: size * 0.045, letterSpacing: "0.18em", opacity: 0.45, textAlign: "center" }}>by Miguel&apos;s</span>
        </div>
      );

    case "5g": // Mínimo - tiny icon accent above clean modern type
      return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: size * 0.04 }}>
          <IconMask width={size * 0.12} height={size * 0.18} color={color} />
          <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 800, fontSize: size * 0.12, letterSpacing: "0.18em", textAlign: "center" }}>EL TEJABAN</span>
          <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 500, fontSize: size * 0.045, letterSpacing: "0.22em", opacity: 0.5, textAlign: "center" }}>BY MIGUEL&apos;S</span>
        </div>
      );

    case "5h": { // Tarjeta - clean rectangular badge with icon and name
      const bw = Math.max(1.5, size * 0.018);
      return (
        <div style={{
          border: `${bw}px solid ${color}`,
          padding: `${size * 0.1}px ${size * 0.14}px`,
          display: "flex",
          alignItems: "center",
          gap: size * 0.08,
          boxSizing: "border-box" as const,
        }}>
          <IconMask width={size * 0.15} height={size * 0.22} color={color} />
          <div style={{ width: 1, height: size * 0.2, background: color, opacity: 0.3, flexShrink: 0 }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 800, fontSize: size * 0.08, letterSpacing: "0.12em", whiteSpace: "nowrap" }}>EL TEJABAN</span>
            <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 500, fontSize: size * 0.04, letterSpacing: "0.18em", opacity: 0.5, whiteSpace: "nowrap" }}>BY MIGUEL&apos;S</span>
          </div>
        </div>
      );
    }

    case "5i": { // Premium - double-frame tequila label style
      const fw = size * 1.2;
      const bw = Math.max(1, size * 0.015);
      return (
        <div style={{
          width: fw,
          padding: `${size * 0.12}px ${size * 0.1}px`,
          border: `${bw}px solid ${color}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: size * 0.035,
          boxSizing: "border-box" as const,
          position: "relative" as const,
        }}>
          <div style={{
            position: "absolute",
            inset: `${size * 0.04}px`,
            border: `${Math.max(0.5, bw * 0.5)}px solid ${color}`,
            opacity: 0.3,
            pointerEvents: "none" as const,
          }} />
          <IconMask width={size * 0.15} height={size * 0.22} color={color} />
          <span style={{ fontFamily: "var(--font-dm-serif), serif", fontSize: size * 0.09, letterSpacing: "0.04em", textAlign: "center" }}>El Tejaban</span>
          <div style={{ width: size * 0.3, height: 1, background: color, opacity: 0.3 }} />
          <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 600, fontSize: size * 0.03, letterSpacing: "0.2em", opacity: 0.6, textAlign: "center" }}>COCINA Y TEQUILERÍA</span>
          <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 500, fontSize: size * 0.028, letterSpacing: "0.15em", opacity: 0.4, textAlign: "center" }}>BY MIGUEL&apos;S</span>
        </div>
      );
    }

    // --- NEW CONCEPTS (6a-6f) ---
    case "6a": { // Tejas - 6 semicircle tiles in pyramid (1-2-3)
      const tw = size * 0.24;
      const th = tw / 2;
      const g = Math.max(2, size * 0.025);
      const tile = { width: tw, height: th, background: color, borderRadius: `${tw}px ${tw}px 0 0`, flexShrink: 0 as const };
      return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: size * 0.08 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: g }}>
            <div style={{ display: "flex", gap: g }}><div style={tile} /></div>
            <div style={{ display: "flex", gap: g }}><div style={tile} /><div style={tile} /></div>
            <div style={{ display: "flex", gap: g }}><div style={tile} /><div style={tile} /><div style={tile} /></div>
          </div>
          <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 700, fontSize: size * 0.12, letterSpacing: "0.14em" }}>EL TEJABAN</span>
          <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontStyle: "italic", fontWeight: 500, fontSize: size * 0.065 }}>by Miguel&apos;s</span>
        </div>
      );
    }

    case "6b": // Moderno - simplified roof mark + clean typography
      return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: size * 0.06 }}>
          <IconMask width={size * 0.2} height={size * 0.12} color={color} svg="/svgs/tj-techo.svg" />
          <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 800, fontSize: size * 0.14, letterSpacing: "0.2em", textAlign: "center" }}>TEJABAN</span>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: size * 0.08, height: 1, background: color, opacity: 0.3 }} />
            <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 500, fontSize: size * 0.05, letterSpacing: "0.2em", opacity: 0.6 }}>BY MIGUEL&apos;S</span>
            <div style={{ width: size * 0.08, height: 1, background: color, opacity: 0.3 }} />
          </div>
        </div>
      );

    case "6c": { // Caballito - chevron roof + tequila glass
      const rw = size * 0.5;
      const sq = rw * 0.7;
      const bw = Math.max(3, size * 0.05);
      return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: size * 0.06 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: size * 0.025 }}>
            {/* Roof chevron - rotated square border */}
            <div style={{ width: rw, height: rw / 2, overflow: "hidden", display: "flex", justifyContent: "center", flexShrink: 0 }}>
              <div style={{ width: sq, height: sq, flexShrink: 0, marginTop: sq * 0.22, borderTop: `${bw}px solid ${color}`, borderLeft: `${bw}px solid ${color}`, transform: "rotate(45deg)", boxSizing: "border-box" as const }} />
            </div>
            {/* Tequila glass - trapezoid */}
            <div style={{ width: size * 0.2, height: size * 0.24, background: color, clipPath: "polygon(0 0, 100% 0, 82% 100%, 18% 100%)", flexShrink: 0 }} />
          </div>
          <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 700, fontSize: size * 0.12, letterSpacing: "0.12em" }}>EL TEJABAN</span>
          <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 600, fontSize: size * 0.033, letterSpacing: "0.3em", opacity: 0.7 }}>COCINA Y TEQUILERÍA · BY MIGUEL&apos;S</span>
        </div>
      );
    }

    case "6d": { // Arcos - 3 filled pillars with rounded tops
      const pw = size * 0.15;
      const ph1 = size * 0.21;
      const ph2 = size * 0.3;
      return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: size * 0.08 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: size * 0.025 }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: size * 0.045 }}>
              <div style={{ width: pw, height: ph1, background: color, borderRadius: `${pw}px ${pw}px 0 0`, flexShrink: 0 }} />
              <div style={{ width: pw, height: ph2, background: color, borderRadius: `${pw}px ${pw}px 0 0`, flexShrink: 0 }} />
              <div style={{ width: pw, height: ph1, background: color, borderRadius: `${pw}px ${pw}px 0 0`, flexShrink: 0 }} />
            </div>
            <div style={{ width: size * 0.65, height: Math.max(2, size * 0.02), background: color, flexShrink: 0 }} />
          </div>
          <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 700, fontSize: size * 0.11, letterSpacing: "0.2em" }}>EL TEJABAN</span>
          <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 600, fontSize: size * 0.033, letterSpacing: "0.3em", opacity: 0.7 }}>BY MIGUEL&apos;S</span>
        </div>
      );
    }

    case "6g": { // Bloques - stacked color blocks with big bold text
      const g = Math.max(2, size * 0.025);
      const px = size * 0.06;
      const py = size * 0.035;
      const fs = size * 0.15;
      const dark = { position: "absolute" as const, inset: 0, background: "rgba(0,0,0,0.35)", pointerEvents: "none" as const };
      const veryDark = { position: "absolute" as const, inset: 0, background: "rgba(0,0,0,0.55)", pointerEvents: "none" as const };
      const txt: React.CSSProperties = { fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 900, fontSize: fs, color: "#F3F1EA", lineHeight: 1, position: "relative", zIndex: 1 };
      return (
        <div style={{ display: "flex", flexDirection: "column", gap: g, alignItems: "flex-start" }}>
          {/* Row 1: EL + icon */}
          <div style={{ display: "flex", gap: g }}>
            <div style={{ background: color, padding: `${py}px ${px}px`, position: "relative", display: "flex", alignItems: "center" }}>
              <div style={dark} />
              <span style={txt}>EL</span>
            </div>
            <div style={{ width: size * 0.18, background: color, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={dark} />
              <div style={{ position: "relative", zIndex: 1, width: size * 0.09, height: size * 0.13, background: "#F3F1EA", WebkitMask: "url(/svgs/tj-icono.svg) center/contain no-repeat", mask: "url(/svgs/tj-icono.svg) center/contain no-repeat" }} />
            </div>
          </div>
          {/* Row 2: TEJA */}
          <div style={{ background: color, padding: `${py}px ${px}px`, alignSelf: "stretch" }}>
            <span style={txt}>TEJA</span>
          </div>
          {/* Row 3: BAN + BY MIGUEL'S */}
          <div style={{ display: "flex", gap: g, alignSelf: "stretch" }}>
            <div style={{ background: color, padding: `${py}px ${px}px`, flex: 1 }}>
              <span style={txt}>BAN</span>
            </div>
            <div style={{ background: color, padding: `${py}px ${px * 0.8}px`, position: "relative", display: "flex", alignItems: "center" }}>
              <div style={veryDark} />
              <span style={{ ...txt, fontSize: size * 0.05, fontWeight: 700, letterSpacing: "0.08em", whiteSpace: "nowrap" }}>BY MIGUEL&apos;S</span>
            </div>
          </div>
        </div>
      );
    }

    case "6f": // Firma - serif name + cursive "by Miguel's" + subtitle
      return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <span style={{ fontFamily: "var(--font-dm-serif), serif", fontSize: size * 0.18, letterSpacing: "0.06em" }}>El Tejaban</span>
          <span style={{ fontFamily: "var(--font-dm-serif), serif", fontStyle: "italic", fontSize: size * 0.13, opacity: 0.7 }}>by Miguel&apos;s</span>
          <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 600, fontSize: size * 0.033, letterSpacing: "0.25em", opacity: 0.4, marginTop: 2 }}>COCINA Y TEQUILERÍA</span>
        </div>
      );

    default:
      return (
        <div
          style={{
            width: size,
            height: size,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-jetbrains), monospace",
              fontSize: 11,
              color: "#4A4A4A",
              opacity: 0.4,
              textTransform: "uppercase",
            }}
          >
            {logoId}
          </span>
        </div>
      );
  }
}
