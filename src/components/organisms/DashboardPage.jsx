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
  editingProjectId,
  onSelectProject,
  onEditProject,
  onRenameProject,
  onDeleteProject,
  onSave,
  onAddProject,
  saveMessage,
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", background: "#F9FAFB", fontFamily: "system-ui,-apple-system,sans-serif" }}>
      <Header activeProject={activeProject} view={view} onViewChange={onViewChange} onSave={onSave} onAddProject={onAddProject} />
      {saveMessage ? (
        <div style={{ padding: "10px 22px", color: "#10B981", fontSize: 12 }}>
          {saveMessage}
        </div>
      ) : null}
      <StatsBar projects={projects} />
      <SearchInput value={search} onChange={onSearchChange} />

      <div style={{ flex: 1, padding: "0 clamp(10px, 3vw, 20px) 24px" }}>
        <div style={{ width: "100%", maxWidth: 1280, margin: "0 auto" }}>
          <ProjectGrid
            projects={filtered}
            variant={view}
            activeId={activeProject?.id ?? null}
            editingProjectId={editingProjectId}
            onSelect={onSelectProject}
            onEdit={onEditProject}
            onRename={onRenameProject}
            onDelete={onDeleteProject}
          />
        </div>
      </div>
    </div>
  );
}