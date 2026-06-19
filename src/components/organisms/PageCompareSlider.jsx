import { useEffect, useState } from "react";
import { useDragSlider } from "../../hooks/useDragSlider";

/**
 * Full-page horizontal comparison slider.
 *
 * Renders TWO full-page layers stacked on top of each other:
 *  - `before` (the main page) is clipped from the right as the
 *    handle moves left → right.
 *  - `after` (selected project details) is clipped from the left.
 *
 * The handle is a vertical line spanning the full page height,
 * draggable left/right with the mouse or touch.
 */
export default function PageCompareSlider({ before, after, isOpen, onClose }) {
  const { pct, setPct, containerRef, startDrag } = useDragSlider({
    axis: "horizontal",
    initial: 100,
  });
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(max-width: 900px)").matches
      : false
  );

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }

    const media = window.matchMedia("(max-width: 900px)");
    const onChange = (event) => setIsMobile(event.matches);
    onChange(media);
    media.addEventListener?.("change", onChange);
    return () => media.removeEventListener?.("change", onChange);
  }, []);

  // snap fully open (showing "after") or fully closed (showing "before")
  useEffect(() => {
    if (!isMobile) {
      setPct(isOpen ? 50 : 100);
    }
  }, [isOpen, isMobile, setPct]);

  if (isMobile) {
    return (
      <div ref={containerRef} style={{ width: "100%", minHeight: "100vh", background: "#F8FAFF" }}>
        <div style={{ width: "100%", minHeight: "100vh", overflow: "visible" }}>
          <div style={{ background: "#F9FAFB" }}>{before}</div>
          {isOpen && (
            <div style={{ background: "#F8FAFF", borderTop: "1px solid #E5E7EB" }}>
              {after}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      {/* BEFORE layer (main page) — clipped from the right */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          clipPath: `inset(0 ${100 - pct}% 0 0)`,
          overflowY: "auto",
          height: "100%",
        }}
      >
        {before}
      </div>

      {/* AFTER layer (details) — clipped from the left */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#F8FAFF",
          clipPath: `inset(0 0 0 ${pct}%)`,
          overflowY: "auto",
          height: "100%",
        }}
      >
        {after}
      </div>

      {/* divider line, full height */}
      {isOpen && (
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${pct}%`,
            transform: "translateX(-50%)",
            width: 2,
            background: "#1D5FA6",
            pointerEvents: "none",
            zIndex: 15,
          }}
        />
      )}

      {/* drag handle */}
      {isOpen && (
        <div
          onMouseDown={(e) => { e.preventDefault(); startDrag(); }}
          onTouchStart={(e) => { e.stopPropagation(); startDrag(); }}
          title="Drag to compare"
          style={{
            position: "absolute",
            top: "50%",
            left: `${pct}%`,
            transform: "translate(-50%, -50%)",
            width: 34,
            height: 34,
            borderRadius: "50%",
            background: "#1D5FA6",
            border: "3px solid #fff",
            boxShadow: "0 2px 10px rgba(29,95,166,.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "ew-resize",
            zIndex: 20,
          }}
        >
          <span style={{ color: "#fff", fontSize: 13, lineHeight: 1, userSelect: "none" }}>
            ⇔
          </span>
        </div>
      )}

      {/* close button, only visible once mostly open */}
      {isOpen && pct < 40 && (
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            zIndex: 21,
            background: "#fff",
            border: "1px solid #E5E7EB",
            borderRadius: 8,
            padding: "6px 12px",
            fontSize: 12,
            color: "#6B7280",
            cursor: "pointer",
            boxShadow: "0 2px 6px rgba(0,0,0,.06)",
          }}
        >
          ✕ Back to dashboard
        </button>
      )}
    </div>
  );
}
