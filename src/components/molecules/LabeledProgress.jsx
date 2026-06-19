import ProgressBar from "../atoms/ProgressBar";

export default function LabeledProgress({ label, value, height = 6 }) {
  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 10,
          color: "#9CA3AF",
          marginBottom: 4,
        }}
      >
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <ProgressBar value={value} height={height} />
    </div>
  );
}
