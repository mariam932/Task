import { useState } from "react";
import { PROJECTS_DATA } from "./data/projects";
import { useProjectSelection } from "./hooks/useProjectSelection";

import DashboardPage from "./components/organisms/DashboardPage";
import ProjectDetailsPanel from "./components/organisms/ProjectDetailsPanel";
import EmptyDetails from "./components/organisms/EmptyDetails";
import PageCompareSlider from "./components/organisms/PageCompareSlider";

export default function App() {
  const [projects, setProjects] = useState(() => {
    try {
      const saved = window.localStorage.getItem("dashboard-projects");
      return saved ? JSON.parse(saved) : PROJECTS_DATA;
    } catch {
      return PROJECTS_DATA;
    }
  });
  const [view, setView] = useState("grid");

  const { search, setSearch, filtered, activeProject, select, clear } =
    useProjectSelection(projects);

  function handleDeleteProject(project) {
    setProjects((prev) => prev.filter((item) => item.id !== project.id));
  }

  function handleEditProject(project) {
    const nextName = window.prompt("Edit project name", project.name);
    if (!nextName || nextName.trim() === project.name.trim()) {
      return;
    }

    setProjects((prev) =>
      prev.map((item) =>
        item.id === project.id ? { ...item, name: nextName.trim() } : item
      )
    );
  }

  function handleUpdateProject(updatedProject) {
    setProjects((prev) =>
      prev.map((item) =>
        item.id === updatedProject.id ? updatedProject : item
      )
    );
  }

  function handleSave() {
    try {
      window.localStorage.setItem("dashboard-projects", JSON.stringify(projects));
      window.alert("Projects saved successfully.");
    } catch (error) {
      window.alert("Unable to save projects.");
    }
  }

  function handleAddProject() {
    const nextName = window.prompt("New project name", "New project");
    if (!nextName || !nextName.trim()) {
      return;
    }

    setProjects((prev) => {
      const nextId = Math.max(0, ...prev.map((item) => item.id)) + 1;
      return [
        ...prev,
        {
          id: nextId,
          name: nextName.trim(),
          category: "General",
          icon: "🆕",
          status: "active",
          lead: "Team",
          team: 1,
          progress: 0,
          budget: "0",
          deadline: "TBD",
          priority: "low",
          tags: [],
          description: "Newly created project.",
          tasks: { total: 0, done: 0 },
        },
      ];
    });
  }

  const before = (
    <DashboardPage
      projects={projects}
      filtered={filtered}
      view={view}
      onViewChange={setView}
      search={search}
      onSearchChange={setSearch}
      activeProject={activeProject}
      onSelectProject={select}
      onEditProject={handleEditProject}
      onDeleteProject={handleDeleteProject}
      onSave={handleSave}
      onAddProject={handleAddProject}
    />
  );

  const after = activeProject ? (
    <ProjectDetailsPanel project={activeProject} onUpdateProject={handleUpdateProject} />
  ) : (
    <EmptyDetails />
  );

  return (
    <PageCompareSlider
      before={before}
      after={after}
      isOpen={!!activeProject}
      onClose={clear}
    />
  );
}
