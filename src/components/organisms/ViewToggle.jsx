const VIEWS = [
  { id: "grid", label: "Grid", icon: "▦" },
  { id: "card", label: "Card", icon: "⊞" },
  { id: "items", label: "Items", icon: "≡" },
];

export default function ViewToggle({ active, onChange }) {
  return (
    <div style={{ display: "flex", gap: 4, background: "#F3F4F6", borderRadius: 10, padding: 3 }}>
      {VIEWS.map(({ id, label, icon }) => {
        const on = active === id;
        return (
          <button
            key={id}
            onClick={() => onChange(id)}
            style={{
              display: "flex", alignItems: "center", gap: 5,
              padding: "5px 12px", borderRadius: 8, border: "none", cursor: "pointer",
              fontSize: 13, fontWeight: 500,
              background: on ? "#fff" : "transparent",
              color: on ? "#111827" : "#6B7280",
              boxShadow: on ? "0 1px 3px rgba(0,0,0,.08)" : "none",
            }}
          >
            <span>{icon}</span>
            {label}
          </button>
        );
      })}
    </div>
  );
}
