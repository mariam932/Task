export default function Tag({ label }) {
  return (
    <span
      style={{
        fontSize: 9,
        padding: "2px 7px",
        borderRadius: 20,
        background: "#F3F4F6",
        color: "#374151",
        fontWeight: 500,
      }}
    >
      {label}
    </span>
  );
}
