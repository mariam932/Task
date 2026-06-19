import { useEffect, useState } from "react";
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
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [saveMessage, setSaveMessage] = useState("");

  const { search, setSearch, filtered, activeProject, select, clear } =
    useProjectSelection(projects);

  function handleDeleteProject(project) {
    setProjects((prev) => prev.filter((item) => item.id !== project.id));
  }

  function handleEditProject(project) {
    select(project);
    setEditingProjectId(project.id);
  }

  function handleUpdateProject(updatedProject) {
    setProjects((prev) =>
      prev.map((item) =>
        item.id === updatedProject.id ? updatedProject : item
      )
    );
  }

  function handleRenameProject(projectId, nextName) {
    const trimmed = nextName?.trim();
    if (!trimmed) {
      return;
    }

    setProjects((prev) =>
      prev.map((item) =>
        item.id === projectId ? { ...item, name: trimmed } : item
      )
    );
    setEditingProjectId(null);
  }

  function handleSave() {
    try {
      window.localStorage.setItem("dashboard-projects", JSON.stringify(projects));
      setSaveMessage("Saved successfully.");
      window.setTimeout(() => setSaveMessage(""), 2000);
    } catch (error) {
      console.error("Unable to save projects.", error);
      setSaveMessage("Unable to save.");
    }
  }

  useEffect(() => {
    try {
      window.localStorage.setItem("dashboard-projects", JSON.stringify(projects));
    } catch (error) {
      console.error("Unable to auto-save projects.", error);
    }
  }, [projects]);

  function handleAddProject() {
    setProjects((prev) => {
      const nextId = Math.max(0, ...prev.map((item) => item.id)) + 1;
      const newProject = {
        id: nextId,
        name: "New project",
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
      };
      select(newProject);
      setEditingProjectId(nextId);
      return [...prev, newProject];
    });
  }

  function handleSelectProject(project) {
    if (activeProject?.id === project.id) {
      handleEditProject(project);
      return;
    }
    setEditingProjectId(null);
    select(project);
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
      editingProjectId={editingProjectId}
      onSelectProject={handleSelectProject}
      onEditProject={handleEditProject}
      onRenameProject={handleRenameProject}
      onDeleteProject={handleDeleteProject}
      onSave={handleSave}
      onAddProject={handleAddProject}
      saveMessage={saveMessage}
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
