export default function SidebarEmpty() {
  return (
    <div
      style={{
        padding: "14px 14px",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        boxSizing: "border-box",
      }}
    >
      <div style={{ fontSize: 12, fontWeight: 600, color: "#111827", marginBottom: 2 }}>
        Overview
      </div>
      <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 16 }}>
        Click a project to preview it here
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          textAlign: "center",
        }}
      >
        <span style={{ fontSize: 34, opacity: 0.3 }}>🗂️</span>
        <span style={{ fontSize: 12, color: "#9CA3AF", lineHeight: 1.6, maxWidth: 170 }}>
          Nothing selected yet.
          <br />
          Tap any project card to see its details.
        </span>
      </div>
    </div>
  );
}
