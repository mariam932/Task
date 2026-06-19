export default function ProjectHeader({ project, iconSize = 26, titleSize = 14 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
      <span style={{ fontSize: iconSize }}>{project.icon}</span>
      <div>
        <div style={{ fontSize: titleSize, fontWeight: 600, color: "#111827", lineHeight: 1.2 }}>
          {project.name}
        </div>
        <div style={{ fontSize: 10, color: "#9CA3AF" }}>{project.category}</div>
      </div>
    </div>
  );
}
