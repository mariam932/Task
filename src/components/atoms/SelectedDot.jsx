export default function SelectedDot({ size = 14 }) {
  return (
    <span
      style={{
        display: "inline-block",
        width: size,
        height: size,
        borderRadius: "50%",
        background: "#1D5FA6",
      }}
    />
  );
}
