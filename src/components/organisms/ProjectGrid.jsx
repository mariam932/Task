import ProjectCard from "./ProjectCard";

const LAYOUTS = {
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 10 },
  card: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12 },
  items: { display: "flex", flexDirection: "column", gap: 6 },
};

export default function ProjectGrid({ projects, variant, activeId, editingProjectId, onSelect, onEdit, onRename, onDelete }) {
  return (
    <div style={LAYOUTS[variant] ?? LAYOUTS.grid}>
      {projects.map((p) => (
        <ProjectCard
          key={p.id}
          project={p}
          variant={variant}
          selected={p.id === activeId}
          editingProjectId={editingProjectId}
          onSelect={onSelect}
          onEdit={onEdit}
          onRename={onRename}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
