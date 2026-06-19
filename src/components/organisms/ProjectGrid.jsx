import ProjectCard from "./ProjectCard";

const LAYOUTS = {
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 10 },
  card: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 14 },
  items: { display: "flex", flexDirection: "column", gap: 6 },
};

export default function ProjectGrid({ projects, variant, activeId, onSelect, onEdit, onDelete }) {
  return (
    <div style={LAYOUTS[variant] ?? LAYOUTS.grid}>
      {projects.map((p) => (
        <ProjectCard
          key={p.id}
          project={p}
          variant={variant}
          selected={p.id === activeId}
          onSelect={onSelect}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
