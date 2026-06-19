import { useState } from "react";
import { PROJECTS_DATA } from "./data/projects";
import { useProjectSelection } from "./hooks/useProjectSelection";

import Header from "./components/organisms/Header";
import StatsBar from "./components/organisms/StatsBar";
import SearchInput from "./components/organisms/SearchInput";
import ProjectGrid from "./components/organisms/ProjectGrid";
import ComparisonSidebar from "./components/organisms/ComparisonSidebar";

export default function App() {
  const [projects] = useState(PROJECTS_DATA);
  const [view, setView] = useState("grid");

  const { search, setSearch, filtered, activeProject, select, clear } =
    useProjectSelection(projects);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F9FAFB", fontFamily: "system-ui,-apple-system,sans-serif" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <Header activeProject={activeProject} view={view} onViewChange={setView} />
        <StatsBar projects={projects} />
        <SearchInput value={search} onChange={setSearch} />

        <div style={{ flex: 1, padding: "0 22px 24px" }}>
          <ProjectGrid
            projects={filtered}
            variant={view}
            activeId={activeProject?.id ?? null}
            onSelect={select}
          />
        </div>
      </div>

      <ComparisonSidebar activeProject={activeProject} onClear={clear} />
    </div>
  );
}
