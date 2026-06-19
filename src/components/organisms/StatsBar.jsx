function statTile(label, value, color) {
  return (
    <div key={label} style={{ background: "#fff", borderRadius: 10, padding: "11px 14px", border: "1px solid #F3F4F6" }}>
      <div style={{ fontSize: 10, color: "#9CA3AF", fontWeight: 500, marginBottom: 2 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 500, color }}>{value}</div>
    </div>
  );
}

export default function StatsBar({ projects }) {
  const stats = [
    ["Total", projects.length, "#111827"],
    ["Active", projects.filter((p) => p.status === "active").length, "#1D5FA6"],
    ["Completed", projects.filter((p) => p.status === "done").length, "#1A7A45"],
    ["Overdue", projects.filter((p) => p.status === "late").length, "#B91C1C"],
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: 10, padding: "18px 22px 0" }}>
      {stats.map(([label, value, color]) => statTile(label, value, color))}
    </div>
  );
}
