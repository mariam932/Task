import ViewToggle from "./ViewToggle";

export default function Header({ activeProject, view, onViewChange }) {
  return (
    <header
      style={{
        background: "#fff", borderBottom: "1px solid #E5E7EB", padding: "13px 22px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        gap: 12, flexWrap: "wrap", position: "sticky", top: 0, zIndex: 10,
      }}
    >
      <div>
        <h1 style={{ fontSize: 17, fontWeight: 500, margin: 0, color: "#111827" }}>
          Project Dashboard
        </h1>
        <p style={{ fontSize: 11, color: "#9CA3AF", margin: "2px 0 0" }}>June 2026</p>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {activeProject && (
          <span
            style={{
              fontSize: 12, color: "#1D5FA6", background: "#EBF4FF",
              padding: "4px 10px", borderRadius: 20, fontWeight: 500,
            }}
          >
            {activeProject.name} selected
          </span>
        )}
        <ViewToggle active={view} onChange={onViewChange} />
      </div>
    </header>
  );
}
