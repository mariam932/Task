import { useEffect } from "react";
import { useDragSlider } from "../../hooks/useDragSlider";
import SidebarEmpty from "./SidebarEmpty";
import SidebarDetails from "./SidebarDetails";

const sidebarStyle = {
  width: 260,
  flexShrink: 0,
  background: "#fff",
  borderLeft: "1px solid #E5E7EB",
  height: "100vh",
  position: "sticky",
  top: 0,
  overflow: "hidden",
};

const layerStyle = (clipPath, background) => ({
  position: "absolute",
  inset: 0,
  background,
  clipPath,
});

const dividerStyle = (pct) => ({
  position: "absolute",
  left: 0,
  right: 0,
  top: `${pct}%`,
  transform: "translateY(-50%)",
  height: 2,
  background: "#1D5FA6",
  pointerEvents: "none",
  zIndex: 5,
});

const handleStyle = (pct) => ({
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
});

const edgeLabelStyle = (position, color) => ({
  position: "absolute",
  [position]: 8,
  left: 0,
  right: 0,
  textAlign: "center",
  fontSize: 9,
  fontWeight: 600,
  color,
  letterSpacing: 0.5,
  pointerEvents: "none",
  userSelect: "none",
});

function Layer({ clipPath, background, children }) {
  return <div style={layerStyle(clipPath, background)}>{children}</div>;
}

function ToggleHandle({ pct, onStart }) {
  return (
    <div
      onMouseDown={(event) => {
        event.preventDefault();
        onStart();
      }}
      onTouchStart={(event) => {
        event.stopPropagation();
        onStart();
      }}
      title="Drag to compare"
      style={handleStyle(pct)}
    >
      <span style={{ color: "#fff", fontSize: 11, lineHeight: 1, userSelect: "none" }}>
        ⇕
      </span>
    </div>
  );
}

function EdgeLabel({ position, color, children }) {
  return (
    <div style={edgeLabelStyle(position, color)}>
      {children}
    </div>
  );
}

function ClearButton({ visible, onClear }) {
  if (!visible) return null;

  return (
    <button
      onClick={onClear}
      style={{
        position: "absolute",
        top: 10,
        right: 10,
        zIndex: 6,
        background: "#fff",
        border: "1px solid #E5E7EB",
        borderRadius: 7,
        padding: "4px 9px",
        fontSize: 11,
        color: "#6B7280",
        cursor: "pointer",
      }}
    >
      ✕ Clear
    </button>
  );
}

export default function ComparisonSidebar({ activeProject, onClear }) {
  const { pct, setPct, containerRef, startDrag } = useDragSlider({
    axis: "vertical",
    initial: 0,
  });

  const isActive = Boolean(activeProject);
  const showClear = isActive && pct > 60;

  useEffect(() => {
    setPct(isActive ? 100 : 0);
  }, [isActive, setPct]);

  return (
    <aside ref={containerRef} style={sidebarStyle}>
      <Layer clipPath={`inset(0 0 ${pct}% 0)`} background="#fff">
        <SidebarEmpty />
      </Layer>

      <Layer clipPath={`inset(${pct}% 0 0 0)`} background="#F8FAFF">
        {isActive ? <SidebarDetails project={activeProject} /> : <SidebarEmpty />}
      </Layer>

      <div style={dividerStyle(pct)} />
      <ToggleHandle pct={pct} onStart={startDrag} />
      <EdgeLabel position="top" color="#C4C9D4">
        BEFORE
      </EdgeLabel>
      <EdgeLabel position="bottom" color="#9CB8DE">
        AFTER
      </EdgeLabel>
      <ClearButton visible={showClear} onClear={onClear} />
    </aside>
  );
}
