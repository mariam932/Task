import { useEffect } from "react";
import { useDragSlider } from "../../hooks/useDragSlider";
import SidebarEmpty from "./SidebarEmpty";
import SidebarDetails from "./SidebarDetails";

/**
 * Before = idle sidebar (nothing selected)
 * After  = details of the selected project
 *
 * The handle snaps to reflect the current selection state but
 * remains freely draggable for manual comparison.
 */
export default function ComparisonSidebar({ activeProject, onClear }) {
  const { pct, setPct, containerRef, startDrag } = useDragSlider({
    axis: "vertical",
    initial: 0,
  });

  useEffect(() => {
    setPct(activeProject ? 100 : 0);
  }, [activeProject?.id, setPct]);

  return (
    <aside
      ref={containerRef}
      style={{
        width: 260,
        flexShrink: 0,
        background: "#fff",
        borderLeft: "1px solid #E5E7EB",
        height: "100vh",
        position: "sticky",
        top: 0,
        overflow: "hidden",
      }}
    >
      {/* BEFORE layer */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#fff",
          clipPath: `inset(0 0 ${pct}% 0)`,
        }}
      >
        <SidebarEmpty />
      </div>

      {/* AFTER layer */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#F8FAFF",
          clipPath: `inset(${pct}% 0 0 0)`,
        }}
      >
        {activeProject ? <SidebarDetails project={activeProject} /> : <SidebarEmpty />}
      </div>

      {/* divider */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: `${pct}%`,
          transform: "translateY(-50%)",
          height: 2,
          background: "#1D5FA6",
          pointerEvents: "none",
          zIndex: 5,
        }}
      />

      {/* drag handle */}
      <div
        onMouseDown={(e) => { e.preventDefault(); startDrag(); }}
        onTouchStart={(e) => { e.stopPropagation(); startDrag(); }}
        title="Drag to compare"
        style={{
          position: "absolute",
          left: "50%",
          top: `${pct}%`,
          transform: "translate(-50%, -50%)",
          width: 30,
          height: 30,
          borderRadius: "50%",
          background: "#1D5FA6",
          border: "2.5px solid #fff",
          boxShadow: "0 2px 8px rgba(29,95,166,.35)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "ns-resize",
          zIndex: 10,
        }}
      >
        <span style={{ color: "#fff", fontSize: 11, lineHeight: 1, userSelect: "none" }}>⇕</span>
      </div>

      {/* edge labels */}
      <div
        style={{
          position: "absolute", top: 8, left: 0, right: 0, textAlign: "center",
          fontSize: 9, fontWeight: 600, color: "#C4C9D4", letterSpacing: 0.5,
          pointerEvents: "none", userSelect: "none",
        }}
      >
        BEFORE
      </div>
      <div
        style={{
          position: "absolute", bottom: 8, left: 0, right: 0, textAlign: "center",
          fontSize: 9, fontWeight: 600, color: "#9CB8DE", letterSpacing: 0.5,
          pointerEvents: "none", userSelect: "none",
        }}
      >
        AFTER
      </div>

      {/* clear button */}
      {activeProject && pct > 60 && (
        <button
          onClick={onClear}
          style={{
            position: "absolute", top: 10, right: 10, zIndex: 6,
            background: "#fff", border: "1px solid #E5E7EB", borderRadius: 7,
            padding: "4px 9px", fontSize: 11, color: "#6B7280", cursor: "pointer",
          }}
        >
          ✕ Clear
        </button>
      )}
    </aside>
  );
}
