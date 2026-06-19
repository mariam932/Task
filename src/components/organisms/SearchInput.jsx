export default function SearchInput({ value, onChange }) {
  return (
    <div style={{ padding: "14px 22px 12px" }}>
      <div style={{ position: "relative" }}>
        <span
          style={{
            position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)",
            fontSize: 14, color: "#9CA3AF", pointerEvents: "none",
          }}
        >
          🔍
        </span>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search projects…"
          style={{
            width: "100%", boxSizing: "border-box", padding: "8px 12px 8px 30px",
            fontSize: 13, border: "1px solid #E5E7EB", borderRadius: 8,
            background: "#fff", color: "#111827", outline: "none",
          }}
        />
      </div>
    </div>
  );
}
