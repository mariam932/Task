export default function EmptyDetails() {
  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        textAlign: "center",
        padding: 24,
      }}
    >
      <span style={{ fontSize: 40, opacity: 0.3 }}>🗂️</span>
      <span style={{ fontSize: 13, color: "#9CA3AF", lineHeight: 1.6, maxWidth: 220 }}>
        Select a project from the dashboard to see its details here.
      </span>
    </div>
  );
}
