import ViewToggle from "./ViewToggle";

export default function Header({ activeProject, view, onViewChange, onSave, onAddProject }) {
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
          Welcome to the Portal
        </h1>
        <p style={{ fontSize: 11, color: "#9CA3AF", margin: "2px 0 0" }}>
          Discover the latest updates here
        </p>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
        {activeProject && (
          <span
            style={{
              fontSize: 12, color: "#1D5FA6", background: "#EBF4FF",
              padding: "4px 10px", borderRadius: 20, fontWeight: 500,
            }}
          >
            Selected item
          </span>
        )}
        <ViewToggle active={view} onChange={onViewChange} />
        {onAddProject && (
          <button
            type="button"
            onClick={onAddProject}
            style={{
              border: "1px solid #10B981",
              background: "#ECFDF5",
              color: "#047857",
              borderRadius: 999,
              padding: "8px 14px",
              cursor: "pointer",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            Add project
          </button>
        )}
        <button
          type="button"
          onClick={onSave}
          style={{
            border: "1px solid #1D4ED8",
            background: "#1D4ED8",
            color: "#fff",
            borderRadius: 999,
            padding: "8px 14px",
            cursor: "pointer",
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          Save
        </button>
      </div>
    </header>
  );
}
