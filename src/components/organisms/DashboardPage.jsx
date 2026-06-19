import Header from "./Header";
import StatsBar from "./StatsBar";
import SearchInput from "./SearchInput";
import ProjectGrid from "./ProjectGrid";

/**
 * The "before" layer: the regular dashboard page,
 * exactly as it looks with nothing selected.
 */
export default function DashboardPage({
  projects,
  filtered,
  view,
  onViewChange,
  search,
  onSearchChange,
  activeProject,
  onSelectProject,
  onEditProject,
  onDeleteProject,
  onSave,
  onAddProject,
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", background: "#F9FAFB", fontFamily: "system-ui,-apple-system,sans-serif" }}>
      <Header activeProject={activeProject} view={view} onViewChange={onViewChange} onSave={onSave} onAddProject={onAddProject} />
      <StatsBar projects={projects} />
      <SearchInput value={search} onChange={onSearchChange} />

      <div style={{ flex: 1, padding: "0 clamp(10px, 3vw, 20px) 24px" }}>
        <ProjectGrid
          projects={filtered}
          variant={view}
          activeId={activeProject?.id ?? null}
          onSelect={onSelectProject}
          onEdit={onEditProject}
          onDelete={onDeleteProject}
        />
      </div>
    </div>
  );
}