export default function IconTile({ icon, size = 36, fontSize = 20 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 8,
        background: "#F9FAFB",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize,
        flexShrink: 0,
      }}
    >
      {icon}
    </div>
  );
}
