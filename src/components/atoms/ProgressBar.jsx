import { barColor } from "../../utils/format";

export default function ProgressBar({ value, height = 5 }) {
  return (
    <div
      style={{
        width: "100%",
        height,
        borderRadius: height / 2,
        background: "#E5E7EB",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${value}%`,
          height: "100%",
          background: barColor(value),
          transition: "width .4s",
        }}
      />
    </div>
  );
}
