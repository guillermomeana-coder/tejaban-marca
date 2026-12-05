"use client";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [hide, setHide] = useState(false);
  const [remove, setRemove] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setHide(true), 1800);
    const t2 = setTimeout(() => setRemove(true), 2400);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (remove) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#2A251E",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 24,
        opacity: hide ? 0 : 1,
        transition: "opacity 0.6s ease",
      }}
    >
      {/* Charro icon pulsing */}
      <div
        style={{
          width: 80,
          height: 120,
          background: "#C5994E",
          WebkitMask: "url(/svgs/tj-icono.svg) center/contain no-repeat",
          mask: "url(/svgs/tj-icono.svg) center/contain no-repeat",
          animation: "preloaderPulse 1.2s ease-in-out infinite",
        }}
      />
      <span
        style={{
          fontFamily: "var(--font-montserrat), sans-serif",
          fontWeight: 700,
          fontSize: 11,
          letterSpacing: "0.3em",
          color: "#C5994E",
          opacity: 0.5,
          textTransform: "uppercase",
        }}
      >
        El Tejaban by Miguel&apos;s
      </span>
    </div>
  );
}
