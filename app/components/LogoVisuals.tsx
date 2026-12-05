/**
 * Inline illustrations for each logo concept.
 * 5a-5l use the original icon SVGs (via CSS mask).
 * 6a-6g are geometric marks built with CSS / inline SVG.
 *
 * Every logo is drawn in its own unit `u = size * FIT[logoId]`, so that all
 * 17 logos occupy a comparable footprint (about 1.5 x 1.0 times `size`)
 * wherever they are shown: cards, thumbnails, matrix cells and mockups.
 */
import type { CSSProperties, ReactNode } from "react";

interface LogoVisualProps {
  logoId: string;
  className?: string;
  size?: number;
  /** Only the symbol, without the name (used for avatars / tiny sizes). */
  markOnly?: boolean;
}

const SANS = "var(--font-montserrat), sans-serif";
const SERIF = "var(--font-dm-serif), serif";

/** Per-logo scale so every concept fills the same visual box. */
const FIT: Record<string, number> = {
  "5a": 1.3,
  "5b": 1.15,
  "5d": 1.2,
  "5e": 1.0,
  "5f": 1.25,
  "5j": 1.4,
  "5k": 1.3,
  "5l": 1.35,
  "5g": 1.35,
  "5h": 1.15,
  "5i": 1.05,
  "6a": 1.25,
  "6b": 1.4,
  "6c": 1.25,
  "6d": 1.3,
  "6g": 1.2,
  "6f": 1.3,
};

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

/**
 * One line of logo lettering. Never wraps, has a tight line box, and cancels
 * the trailing letter-spacing so tracked text stays optically centered.
 */
function T({
  children,
  s,
  w = 700,
  ls = 0,
  o,
  serif,
  italic,
  style,
}: {
  children: ReactNode;
  s: number;
  w?: number;
  ls?: number;
  o?: number;
  serif?: boolean;
  italic?: boolean;
  style?: CSSProperties;
}) {
  return (
    <span
      style={{
        display: "block",
        fontFamily: serif ? SERIF : SANS,
        fontWeight: serif ? 400 : w,
        fontStyle: italic ? "italic" : "normal",
        fontSize: s,
        lineHeight: 1,
        letterSpacing: ls ? `${ls}em` : undefined,
        marginRight: ls ? `-${ls}em` : undefined,
        whiteSpace: "nowrap",
        opacity: o,
        ...style,
      }}
    >
      {children}
    </span>
  );
}

/** Thin horizontal rule that scales with the logo. */
function Rule({ w, u, o = 0.35 }: { w: number; u: number; o?: number }) {
  return <div style={{ width: w, height: Math.max(1, u * 0.008), background: "currentColor", opacity: o, flexShrink: 0 }} />;
}

const col = (gap: number, align: CSSProperties["alignItems"] = "center"): CSSProperties => ({
  display: "flex",
  flexDirection: "column",
  alignItems: align,
  gap,
});
const row = (gap: number): CSSProperties => ({ display: "flex", alignItems: "center", gap });

export default function LogoVisual({ logoId, size = 80, markOnly = false }: LogoVisualProps) {
  const color = "currentColor";
  const u = size * (FIT[logoId] ?? 1);

  switch (logoId) {
    // --- ADJUSTMENTS (5a-5l) ---
    case "5a": // Reequilibrado - icon left + name right in one line
      return (
        <div style={row(u * 0.09)}>
          <IconMask width={u * 0.26} height={u * 0.39} color={color} />
          <div style={col(u * 0.05, "flex-start")}>
            <T s={u * 0.105} w={800} ls={0.08}>EL TEJABAN</T>
            <T s={u * 0.06} w={500} ls={0.12} o={0.65}>by Miguel&apos;s</T>
          </div>
        </div>
      );

    case "5b": // Eje central - icon centered above name, by Miguel's between two rules
      return (
        <div style={col(u * 0.05)}>
          <IconMask width={u * 0.3} height={u * 0.45} color={color} />
          <T s={u * 0.095} w={800} ls={0.15} style={{ marginTop: u * 0.015 }}>EL TEJABAN</T>
          <Rule w={u * 0.5} u={u} />
          <T s={u * 0.055} w={500} ls={0.2} o={0.7}>by Miguel&apos;s</T>
          <Rule w={u * 0.5} u={u} />
        </div>
      );

    case "5d": { // El charro - circular seal, name apart in heavy weight
      const d = u * 0.62;
      return (
        <div style={col(u * 0.08)}>
          <div style={{ width: d, height: d, position: "relative", flexShrink: 0 }}>
            <svg viewBox="0 0 80 80" width={d} height={d} fill="none" stroke={color} style={{ display: "block" }}>
              <circle cx="40" cy="40" r="38.5" strokeWidth="2" />
              <circle cx="40" cy="40" r="34.5" strokeWidth="0.75" opacity="0.45" />
            </svg>
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <IconMask width={d * 0.4} height={d * 0.6} color={color} svg="/svgs/tj-charro.svg" />
            </div>
          </div>
          {!markOnly && <T s={u * 0.1} w={800} ls={0.14}>EL TEJABAN</T>}
        </div>
      );
    }

    case "5e": { // Emblema - arch plaque
      const archW = u * 0.96;
      const bw = Math.max(1.5, u * 0.016);
      return (
        <div
          style={{
            width: archW,
            border: `${bw}px solid ${color}`,
            borderRadius: `${archW / 2}px ${archW / 2}px 0 0`,
            padding: `${u * 0.17}px 0 ${u * 0.12}px`,
            boxSizing: "border-box",
            ...col(u * 0.045),
          }}
        >
          <IconMask width={u * 0.27} height={u * 0.405} color={color} />
          <T s={u * 0.085} w={800} ls={0.1} style={{ marginTop: u * 0.01 }}>EL TEJABAN</T>
          <Rule w={u * 0.22} u={u} o={0.4} />
          <T s={u * 0.045} w={600} ls={0.2} o={0.75}>BY MIGUEL&apos;S</T>
        </div>
      );
    }

    case "5f": // Miguel's al frente - icon + Miguel's big in DM Serif
      return (
        <div style={row(u * 0.09)}>
          <IconMask width={u * 0.24} height={u * 0.36} color={color} />
          <div style={col(u * 0.045, "flex-start")}>
            <T s={u * 0.21} serif italic>Miguel&apos;s</T>
            <div style={row(u * 0.04)}>
              <Rule w={u * 0.07} u={u} o={0.5} />
              <T s={u * 0.058} w={700} ls={0.24}>EL TEJABAN</T>
            </div>
            <T s={u * 0.04} w={600} ls={0.22} o={0.65}>COCINA Y TEQUILERÍA</T>
          </div>
        </div>
      );

    case "5j": // Techo + nombre - only the roof + clean name
      return (
        <div style={col(u * 0.055)}>
          <IconMask width={u * 0.32} height={u * 0.2} color={color} svg="/svgs/tj-techo.svg" />
          <T s={u * 0.115} w={800} ls={0.12}>EL TEJABAN</T>
          <Rule w={u * 0.36} u={u} o={0.3} />
          <T s={u * 0.05} w={600} ls={0.22} o={0.65}>BY MIGUEL&apos;S</T>
        </div>
      );

    case "5k": // Charro solo - only the charro + horizontal name
      return (
        <div style={row(u * 0.09)}>
          <IconMask width={u * 0.24} height={u * 0.36} color={color} svg="/svgs/tj-charro.svg" />
          <div style={col(u * 0.05, "flex-start")}>
            <T s={u * 0.105} w={800} ls={0.1}>EL TEJABAN</T>
            <T s={u * 0.058} w={500} ls={0.14} o={0.65}>by Miguel&apos;s</T>
          </div>
        </div>
      );

    case "5l": // Limpio - full icon, no ornaments
      return (
        <div style={col(u * 0.055)}>
          <IconMask width={u * 0.26} height={u * 0.39} color={color} />
          <T s={u * 0.105} w={800} ls={0.14}>EL TEJABAN</T>
          <T s={u * 0.056} w={500} ls={0.16} o={0.6}>by Miguel&apos;s</T>
        </div>
      );

    case "5g": // Mínimo - tiny icon accent above clean modern type
      return (
        <div style={col(u * 0.055)}>
          <IconMask width={u * 0.12} height={u * 0.18} color={color} />
          <T s={u * 0.125} w={800} ls={0.18}>EL TEJABAN</T>
          <T s={u * 0.05} w={600} ls={0.24} o={0.6}>BY MIGUEL&apos;S</T>
        </div>
      );

    case "5h": { // Tarjeta - clean rectangular badge with icon and name
      const bw = Math.max(1.5, u * 0.016);
      return (
        <div
          style={{
            border: `${bw}px solid ${color}`,
            padding: `${u * 0.1}px ${u * 0.13}px`,
            boxSizing: "border-box",
            ...row(u * 0.08),
          }}
        >
          <IconMask width={u * 0.16} height={u * 0.24} color={color} />
          <div style={{ width: Math.max(1, u * 0.008), height: u * 0.22, background: color, opacity: 0.35, flexShrink: 0 }} />
          <div style={col(u * 0.04, "flex-start")}>
            <T s={u * 0.085} w={800} ls={0.12}>EL TEJABAN</T>
            <T s={u * 0.045} w={600} ls={0.2} o={0.65}>BY MIGUEL&apos;S</T>
          </div>
        </div>
      );
    }

    case "5i": { // Premium - double-frame tequila label style
      const bw = Math.max(1, u * 0.014);
      return (
        <div
          style={{
            padding: `${u * 0.13}px ${u * 0.15}px`,
            border: `${bw}px solid ${color}`,
            boxSizing: "border-box",
            position: "relative",
            ...col(u * 0.045),
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: u * 0.035,
              border: `${Math.max(1, bw * 0.5)}px solid ${color}`,
              opacity: 0.35,
              pointerEvents: "none",
            }}
          />
          <IconMask width={u * 0.16} height={u * 0.24} color={color} />
          <T s={u * 0.125} serif ls={0.03}>El Tejaban</T>
          <Rule w={u * 0.3} u={u} />
          <T s={u * 0.042} w={600} ls={0.2} o={0.75}>COCINA Y TEQUILERÍA</T>
          <T s={u * 0.038} w={500} ls={0.2} o={0.55}>BY MIGUEL&apos;S</T>
        </div>
      );
    }

    // --- NEW CONCEPTS (6a-6g) ---
    case "6a": { // Tejas - 6 semicircle tiles in pyramid (1-2-3)
      const tw = u * 0.24;
      const th = tw / 2;
      const g = Math.max(1.5, u * 0.025);
      const tile: CSSProperties = { width: tw, height: th, background: color, borderRadius: `${tw}px ${tw}px 0 0`, flexShrink: 0 };
      const mark = (
        <div style={col(g)}>
          <div style={{ display: "flex", gap: g }}><div style={tile} /></div>
          <div style={{ display: "flex", gap: g }}><div style={tile} /><div style={tile} /></div>
          <div style={{ display: "flex", gap: g }}><div style={tile} /><div style={tile} /><div style={tile} /></div>
        </div>
      );
      if (markOnly) return mark;
      return (
        <div style={col(u * 0.06)}>
          {mark}
          <T s={u * 0.12} w={700} ls={0.14} style={{ marginTop: u * 0.02 }}>EL TEJABAN</T>
          <T s={u * 0.065} w={500} italic>by Miguel&apos;s</T>
        </div>
      );
    }

    case "6b": // Moderno - simplified roof mark + clean typography
      return (
        <div style={col(u * 0.06)}>
          <IconMask width={u * 0.26} height={u * 0.163} color={color} svg="/svgs/tj-techo.svg" />
          <T s={u * 0.14} w={800} ls={0.2}>TEJABAN</T>
          <div style={row(u * 0.05)}>
            <Rule w={u * 0.1} u={u} />
            <T s={u * 0.05} w={600} ls={0.22} o={0.7}>BY MIGUEL&apos;S</T>
            <Rule w={u * 0.1} u={u} />
          </div>
        </div>
      );

    case "6c": { // Caballito - chevron roof + tequila glass with level line
      const mw = u * 0.46;
      return (
        <div style={col(u * 0.06)}>
          <svg viewBox="0 0 100 92" width={mw} height={mw * 0.92} style={{ display: "block", flexShrink: 0 }} aria-hidden="true">
            {/* Roof */}
            <polyline points="7,42 50,8 93,42" fill="none" stroke={color} strokeWidth="9" strokeLinejoin="miter" strokeLinecap="butt" />
            {/* Glass: rim band, level line (gap), body */}
            <polygon points="31,50 69,50 67.9,57 32.1,57" fill={color} />
            <polygon points="32.7,61 67.3,61 62.5,92 37.5,92" fill={color} />
          </svg>
          <T s={u * 0.12} w={700} ls={0.12} style={{ marginTop: u * 0.01 }}>EL TEJABAN</T>
          <T s={u * 0.04} w={600} ls={0.14} o={0.75}>COCINA Y TEQUILERÍA · BY MIGUEL&apos;S</T>
        </div>
      );
    }

    case "6d": { // Arcos - 3 filled pillars with rounded tops on a base line
      const pw = u * 0.15;
      const ph1 = u * 0.21;
      const ph2 = u * 0.3;
      const pg = u * 0.045;
      const arch = (h: number): CSSProperties => ({ width: pw, height: h, background: color, borderRadius: `${pw}px ${pw}px 0 0`, flexShrink: 0 });
      return (
        <div style={col(u * 0.07)}>
          <div style={col(u * 0.025)}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: pg }}>
              <div style={arch(ph1)} />
              <div style={arch(ph2)} />
              <div style={arch(ph1)} />
            </div>
            <div style={{ width: pw * 3 + pg * 2 + u * 0.1, height: Math.max(2, u * 0.022), background: color, flexShrink: 0 }} />
          </div>
          <T s={u * 0.11} w={700} ls={0.2}>EL TEJABAN</T>
          <T s={u * 0.046} w={600} ls={0.26} o={0.75}>BY MIGUEL&apos;S</T>
        </div>
      );
    }

    case "6g": { // Bloques - stacked color blocks (fixed colors, like a painted sign)
      const g = Math.max(2, u * 0.018);
      const bh = u * 0.24;
      const fs = u * 0.19;
      const pd = u * 0.045;
      const main = "#C4502E";
      const dark = "#7E2F18";
      const tizne = "#2A251E";
      const cal = "#F3F1EA";
      const txt: CSSProperties = { fontFamily: SANS, fontWeight: 800, fontSize: fs, color: cal, lineHeight: 1, whiteSpace: "nowrap", display: "block" };
      const block = (bg: string): CSSProperties => ({ height: bh, background: bg, padding: `0 ${pd}px`, display: "flex", alignItems: "center", flexShrink: 0 });
      return (
        <div style={{ display: "flex", flexDirection: "column", gap: g, alignItems: "flex-start" }}>
          {/* Row 1: EL + icon */}
          <div style={{ display: "flex", gap: g }}>
            <div style={block(dark)}>
              <span style={txt}>EL</span>
            </div>
            <div style={{ width: bh, height: bh, background: dark, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <div style={{ width: bh * 0.48, height: bh * 0.72, background: cal, WebkitMask: "url(/svgs/tj-icono.svg) center/contain no-repeat", mask: "url(/svgs/tj-icono.svg) center/contain no-repeat" }} />
            </div>
          </div>
          {/* Row 2: TEJA */}
          <div style={{ ...block(main), minWidth: u * 0.7, boxSizing: "border-box" }}>
            <span style={txt}>TEJA</span>
          </div>
          {/* Row 3: BAN + BY MIGUEL'S */}
          <div style={{ display: "flex", gap: g }}>
            <div style={block(main)}>
              <span style={txt}>BAN</span>
            </div>
            <div style={block(tizne)}>
              <span style={{ ...txt, fontSize: u * 0.06, letterSpacing: "0.08em", marginRight: "-0.08em" }}>BY MIGUEL&apos;S</span>
            </div>
          </div>
        </div>
      );
    }

    case "6f": // Firma - serif name + cursive "by Miguel's" + subtitle
      return (
        <div style={col(u * 0.05)}>
          <T s={u * 0.19} serif ls={0.04}>El Tejaban</T>
          <T s={u * 0.125} serif italic o={0.75}>by Miguel&apos;s</T>
          <T s={u * 0.045} w={600} ls={0.24} o={0.6} style={{ marginTop: u * 0.03 }}>COCINA Y TEQUILERÍA</T>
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
