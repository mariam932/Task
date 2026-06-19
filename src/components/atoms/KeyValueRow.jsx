export default function KeyValueRow({ label, value }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        fontSize: 11,
        marginBottom: 6,
      }}
    >
      <span style={{ color: "#9CA3AF" }}>{label}</span>
      <span style={{ color: "#111827", fontWeight: 500, textAlign: "right" }}>
        {value}
      </span>
    </div>
  );
}
