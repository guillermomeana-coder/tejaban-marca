"use client";
import { useCallback, useRef, useState, ReactNode } from "react";

/**
 * Horizontal slide deck with a live "n / total" counter, prev / next buttons
 * and scroll snapping. The instruction bar on top makes it obvious that the
 * slides are swiped sideways.
 */
export default function SlideDeck({ children, total, label }: { children: ReactNode; total: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);

  const step = useCallback(() => {
    const first = ref.current?.firstElementChild as HTMLElement | null;
    return first ? first.offsetWidth + 1 : 1;
  }, []);

  const onScroll = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const i = el.scrollLeft >= max - 4 ? total - 1 : Math.round(el.scrollLeft / step());
    setIdx(Math.max(0, Math.min(total - 1, i)));
  }, [step, total]);

  const go = useCallback(
    (dir: number) => {
      const el = ref.current;
      if (!el) return;
      const target = Math.max(0, Math.min(total - 1, idx + dir));
      el.scrollTo({ left: target * step(), behavior: "smooth" });
    },
    [idx, step, total]
  );

  const btn = (disabled: boolean): React.CSSProperties => ({
    width: 30,
    height: 30,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid #D9D3C7",
    borderRadius: "50%",
    background: disabled ? "transparent" : "#F3F1EA",
    color: "#2A251E",
    opacity: disabled ? 0.3 : 1,
    cursor: disabled ? "default" : "pointer",
    fontSize: 14,
    lineHeight: 1,
    padding: 0,
    flexShrink: 0,
  });

  return (
    <>
      {/* Swipe instruction */}
      <div
        className="r-deck-bar"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 12,
          padding: "8px 10px 8px 16px",
          background: "#FBFAF7",
          border: "1px solid #D9D3C7",
          borderRadius: 6,
        }}
      >
        <span className={idx === 0 ? "scroll-hint" : undefined} style={{ fontSize: 18, lineHeight: 1, color: "#C4502E" }} aria-hidden="true">
          &#8594;
        </span>
        <span style={{ fontSize: 13, color: "#2A251E", fontWeight: 600, lineHeight: 1.35 }}>
          Desliza hacia la derecha para ver las {total} l&aacute;minas
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: "auto", flexShrink: 0 }}>
          <button type="button" onClick={() => go(-1)} disabled={idx === 0} aria-label={`${label}: lámina anterior`} style={btn(idx === 0)}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7.5 2 3.5 6l4 4" /></svg>
          </button>
          <span
            style={{
              fontSize: 11,
              color: "#C4502E",
              fontWeight: 700,
              letterSpacing: "0.1em",
              whiteSpace: "nowrap",
              minWidth: 38,
              textAlign: "center",
              fontVariantNumeric: "tabular-nums",
            }}
            aria-live="polite"
          >
            {idx + 1} / {total}
          </span>
          <button type="button" onClick={() => go(1)} disabled={idx === total - 1} aria-label={`${label}: lámina siguiente`} style={btn(idx === total - 1)}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.5 2l4 4-4 4" /></svg>
          </button>
        </div>
      </div>

      {/* Horizontal scroll container */}
      <div
        ref={ref}
        onScroll={onScroll}
        className="hide-scrollbar r-dir-slides"
        style={{
          overflowX: "auto",
          display: "flex",
          gap: 1,
          background: "#D9D3C7",
          border: "1px solid #D9D3C7",
          scrollSnapType: "x mandatory",
        }}
      >
        {children}
      </div>

      {/* Progress dots */}
      <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 14 }} aria-hidden="true">
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            style={{
              width: i === idx ? 18 : 6,
              height: 6,
              borderRadius: 3,
              background: i === idx ? "#C4502E" : "#D9D3C7",
              transition: "width 0.3s ease, background 0.3s ease",
            }}
          />
        ))}
      </div>
    </>
  );
}
