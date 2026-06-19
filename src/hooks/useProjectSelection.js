import { useMemo, useState } from "react";

/**
 * Owns search filtering and single-project selection
 * (click a card to select, click again to deselect).
 */
export function useProjectSelection(projects) {
  const [search, setSearch] = useState("");
  const [activeId, setActiveId] = useState(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return projects.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.lead.toLowerCase().includes(q)
    );
  }, [projects, search]);

  function select(project) {
    setActiveId((prev) => (prev === project.id ? null : project.id));
  }

  function clear() {
    setActiveId(null);
  }

  const activeProject = projects.find((p) => p.id === activeId) ?? null;

  return { search, setSearch, filtered, activeId, activeProject, select, clear };
}
