"use client";
import LogoVisual from "./LogoVisuals";
import ScrollReveal from "./ScrollReveal";

function MugMockup() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.15em", textTransform: "uppercase", color: "#4A4A4A", opacity: 0.5 }}>Taza</p>
      <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
        {/* Mug body */}
        <div style={{
          width: 140,
          height: 120,
          background: "#FBFAF7",
          borderRadius: "0 0 18px 18px",
          border: "3px solid #D9D3C7",
          borderTop: "5px solid #D9D3C7",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          boxShadow: "0 6px 20px rgba(42,37,30,0.08)",
          color: "#C4502E",
        }}>
          <LogoVisual logoId="6a" size={50} />
        </div>
        {/* Handle */}
        <div style={{
          width: 28,
          height: 52,
          border: "4px solid #D9D3C7",
          borderLeft: "none",
          borderRadius: "0 16px 16px 0",
          marginLeft: -3,
        }} />
      </div>
      {/* Shadow */}
      <div style={{
        width: 160,
        height: 8,
        background: "radial-gradient(ellipse at center, rgba(42,37,30,0.08) 0%, transparent 70%)",
        marginTop: -4,
      }} />
    </div>
  );
}

function FachadaMockup() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.15em", textTransform: "uppercase", color: "#4A4A4A", opacity: 0.5 }}>Fachada</p>
      <div style={{
        width: 180,
        height: 160,
        background: "#2A251E",
        borderRadius: 4,
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 6px 20px rgba(42,37,30,0.12)",
      }}>
        {/* Brick texture lines */}
        {[28, 56, 84, 112, 140].map((y) => (
          <div key={y} style={{
            position: "absolute",
            top: y,
            left: 0,
            right: 0,
            height: 1,
            background: "rgba(255,255,255,0.04)",
          }} />
        ))}
        {/* Sign */}
        <div style={{
          position: "absolute",
          top: 24,
          left: 20,
          right: 20,
          background: "#F3F1EA",
          padding: "16px 12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
          color: "#C4502E",
        }}>
          <LogoVisual logoId="6a" size={44} />
        </div>
        {/* Door */}
        <div style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: 36,
          height: 50,
          background: "#1a1612",
          borderRadius: "18px 18px 0 0",
          border: "2px solid rgba(255,255,255,0.08)",
          borderBottom: "none",
        }} />
        {/* Windows */}
        <div style={{
          position: "absolute",
          bottom: 20,
          left: 20,
          width: 24,
          height: 28,
          background: "rgba(197,153,78,0.25)",
          border: "1px solid rgba(255,255,255,0.08)",
        }} />
        <div style={{
          position: "absolute",
          bottom: 20,
          right: 20,
          width: 24,
          height: 28,
          background: "rgba(197,153,78,0.25)",
          border: "1px solid rgba(255,255,255,0.08)",
        }} />
      </div>
    </div>
  );
}

function MenuMockup() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.15em", textTransform: "uppercase", color: "#4A4A4A", opacity: 0.5 }}>Men&uacute;</p>
      <div style={{
        width: 130,
        height: 170,
        background: "#FBFAF7",
        border: "1px solid #D9D3C7",
        borderRadius: 2,
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 4px 16px rgba(42,37,30,0.08)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "20px 16px 16px",
      }}>
        {/* Logo at top */}
        <div style={{ color: "#C4502E", marginBottom: 12 }}>
          <LogoVisual logoId="6a" size={38} />
        </div>
        {/* Divider */}
        <div style={{ width: 50, height: 1, background: "#D9D3C7", marginBottom: 12 }} />
        {/* Text lines (menu items) */}
        {[0.7, 0.5, 0.8, 0.4, 0.6, 0.75].map((w, i) => (
          <div key={i} style={{
            width: `${w * 100}%`,
            height: 4,
            background: i % 3 === 0 ? "rgba(42,37,30,0.15)" : "rgba(42,37,30,0.07)",
            borderRadius: 2,
            marginBottom: i % 3 === 2 ? 10 : 5,
            alignSelf: "flex-start",
          }} />
        ))}
        {/* Fold line */}
        <div style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: "50%",
          width: 1,
          background: "linear-gradient(to bottom, transparent 0%, rgba(42,37,30,0.04) 20%, rgba(42,37,30,0.06) 50%, rgba(42,37,30,0.04) 80%, transparent 100%)",
        }} />
      </div>
    </div>
  );
}

function PhoneMockup() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.15em", textTransform: "uppercase", color: "#4A4A4A", opacity: 0.5 }}>Instagram</p>
      <div style={{
        width: 132,
        height: 216,
        background: "#1a1a1a",
        borderRadius: 20,
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 8px 24px rgba(42,37,30,0.15)",
        border: "3px solid #333",
      }}>
        {/* Notch */}
        <div style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: 50,
          height: 14,
          background: "#1a1a1a",
          borderRadius: "0 0 10px 10px",
          zIndex: 2,
        }} />
        {/* Screen content */}
        <div style={{
          position: "absolute",
          top: 3,
          left: 3,
          right: 3,
          bottom: 3,
          background: "#FBFAF7",
          borderRadius: 17,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}>
          {/* Status bar */}
          <div style={{ height: 20, background: "#F3F1EA" }} />
          {/* Header bar */}
          <div style={{
            padding: "4px 10px",
            borderBottom: "1px solid #D9D3C7",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <span style={{ fontSize: 7, fontWeight: 700, color: "#2A251E", letterSpacing: "0.05em" }}>eltejaban</span>
          </div>
          {/* Profile section */}
          <div style={{
            padding: "10px 8px 8px",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}>
            {/* Avatar with logo */}
            <div style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: "#C4502E",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              color: "#F3F1EA",
            }}>
              <LogoVisual logoId="6a" size={24} markOnly />
            </div>
            {/* Stats */}
            <div style={{ display: "flex", gap: 4, flex: 1, justifyContent: "space-between", minWidth: 0 }}>
              {["12", "1.2K", "340"].map((n, i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <p style={{ fontSize: 7, fontWeight: 700, color: "#2A251E" }}>{n}</p>
                  <p style={{ fontSize: 4.5, color: "#4A4A4A", whiteSpace: "nowrap" }}>{["Posts", "Seguidores", "Siguiendo"][i]}</p>
                </div>
              ))}
            </div>
          </div>
          {/* Bio */}
          <div style={{ padding: "0 10px 8px" }}>
            <p style={{ fontSize: 5.5, fontWeight: 700, color: "#2A251E" }}>El Tejaban by Miguel&apos;s</p>
            <p style={{ fontSize: 5, color: "#4A4A4A" }}>Cocina Tex-Mex &middot; M&eacute;rida</p>
          </div>
          {/* Grid photos */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 1,
            flex: 1,
          }}>
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} style={{
                background: i % 3 === 0 ? "#C4502E" : i % 3 === 1 ? "#F3F1EA" : "#2A251E",
                opacity: 0.6 + (i % 3) * 0.15,
              }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MockupSection() {
  return (
    <section className="r-section" style={{ paddingTop: 64, paddingBottom: 64 }}>
      <ScrollReveal>
        <h2 style={{ fontWeight: 800, fontSize: 28, color: "#2A251E", marginBottom: 8 }}>
          As&iacute; se ve en contexto
        </h2>
        <p style={{ fontSize: 14, color: "#4A4A4A", marginBottom: 32 }}>
          El logo recomendado (Tejas + Barro) aplicado en diferentes materiales.
        </p>
      </ScrollReveal>

      <div className="r-mockups" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
        <ScrollReveal delay={0} className="r-fill">
          <div className="card-hover mockup-card" style={{
            background: "#FBFAF7",
            border: "1px solid #D9D3C7",
            padding: "32px 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 312,
            height: "100%",
          }}>
            <MugMockup />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="r-fill">
          <div className="card-hover mockup-card" style={{
            background: "#FBFAF7",
            border: "1px solid #D9D3C7",
            padding: "32px 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 312,
            height: "100%",
          }}>
            <FachadaMockup />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2} className="r-fill">
          <div className="card-hover mockup-card" style={{
            background: "#FBFAF7",
            border: "1px solid #D9D3C7",
            padding: "32px 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 312,
            height: "100%",
          }}>
            <MenuMockup />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3} className="r-fill">
          <div className="card-hover mockup-card" style={{
            background: "#FBFAF7",
            border: "1px solid #D9D3C7",
            padding: "32px 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 312,
            height: "100%",
          }}>
            <PhoneMockup />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
