import { useEffect, useState } from "react";
import { STATUS_META, PRIORITY_META } from "../../data/projects";
import { taskPercent } from "../../utils/format";
import Badge from "../atoms/Badge";
import TagList from "../molecules/TagList";
import LabeledProgress from "../molecules/LabeledProgress";
import ProjectHeader from "../molecules/ProjectHeader";

export default function ProjectDetailsPanel({ project, onUpdateProject }) {
  const [form, setForm] = useState({
    name: project.name,
    category: project.category,
    description: project.description,
    lead: project.lead,
    team: project.team,
    budget: project.budget,
    deadline: project.deadline,
    progress: project.progress,
    status: project.status,
    priority: project.priority,
  });

  useEffect(() => {
    setForm({
      name: project.name,
      category: project.category,
      description: project.description,
      lead: project.lead,
      team: project.team,
      budget: project.budget,
      deadline: project.deadline,
      progress: project.progress,
      status: project.status,
      priority: project.priority,
    });
  }, [project]);

  const sm = STATUS_META[form.status] ?? STATUS_META.active;
  const pm = PRIORITY_META[form.priority] ?? PRIORITY_META.medium;
  const taskPct = taskPercent(project.tasks);

  const handleChange = (key) => (event) => {
    const value =
      key === "team" || key === "progress"
        ? Number(event.target.value)
        : event.target.value;
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    if (onUpdateProject) {
      onUpdateProject({
        ...project,
        name: form.name,
        category: form.category,
        description: form.description,
        lead: form.lead,
        team: form.team,
        budget: form.budget,
        deadline: form.deadline,
        progress: form.progress,
        status: form.status,
        priority: form.priority,
      });
    }
  };

  const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    padding: "9px 11px",
    fontSize: 13,
    border: "1px solid #E5E7EB",
    borderRadius: 10,
    background: "#fff",
    color: "#111827",
    outline: "none",
  };

  return (
    <div
      style={{
        padding: "24px 18px",
        display: "flex",
        flexDirection: "column",
        gap: 16,
        minHeight: "100%",
        boxSizing: "border-box",
        overflowY: "auto",
        maxWidth: "100%",
        width: "100%",
      }}
    >
      <ProjectHeader project={project} iconSize={34} titleSize={20} />

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <Badge label={sm.label} color={sm.color} bg={sm.bg} />
        <Badge label={`⚑ ${pm.label}`} color={pm.color} bg={pm.bg} />
      </div>

      <div style={{ display: "grid", gap: 12 }}>
        <label style={{ display: "grid", gap: 6 }}>
          <span style={{ fontSize: 12, color: "#4B5563" }}>Project name</span>
          <input
            type="text"
            value={form.name}
            onChange={handleChange("name")}
            style={inputStyle}
          />
        </label>

        <label style={{ display: "grid", gap: 6 }}>
          <span style={{ fontSize: 12, color: "#4B5563" }}>Category</span>
          <input
            type="text"
            value={form.category}
            onChange={handleChange("category")}
            style={inputStyle}
          />
        </label>

        <label style={{ display: "grid", gap: 6 }}>
          <span style={{ fontSize: 12, color: "#4B5563" }}>Description</span>
          <textarea
            value={form.description}
            onChange={handleChange("description")}
            rows={4}
            style={{ ...inputStyle, resize: "vertical" }}
          />
        </label>

        <label style={{ display: "grid", gap: 6 }}>
          <span style={{ fontSize: 12, color: "#4B5563" }}>👤 Manager</span>
          <input
            type="text"
            value={form.lead}
            onChange={handleChange("lead")}
            style={inputStyle}
          />
        </label>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: 12,
          }}
        >
          <label style={{ display: "grid", gap: 6 }}>
            <span style={{ fontSize: 12, color: "#4B5563" }}>👥 Team</span>
            <input
              type="number"
              min={1}
              value={form.team}
              onChange={handleChange("team")}
              style={inputStyle}
            />
          </label>

          <label style={{ display: "grid", gap: 6 }}>
            <span style={{ fontSize: 12, color: "#4B5563" }}>💰 Budget</span>
            <input
              type="text"
              value={form.budget}
              onChange={handleChange("budget")}
              style={inputStyle}
            />
          </label>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: 12,
          }}
        >
          <label style={{ display: "grid", gap: 6 }}>
            <span style={{ fontSize: 12, color: "#4B5563" }}>📅 Deadline</span>
            <input
              type="text"
              value={form.deadline}
              onChange={handleChange("deadline")}
              style={inputStyle}
            />
          </label>

          <label style={{ display: "grid", gap: 6 }}>
            <span style={{ fontSize: 12, color: "#4B5563" }}>Progress</span>
            <input
              type="range"
              min={0}
              max={100}
              value={form.progress}
              onChange={handleChange("progress")}
              style={{ width: "100%" }}
            />
            <div style={{ fontSize: 12, color: "#6B7280" }}>{form.progress}%</div>
          </label>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: 12,
          }}
        >
          <label style={{ display: "grid", gap: 6 }}>
            <span style={{ fontSize: 12, color: "#4B5563" }}>Status</span>
            <select
              value={form.status}
              onChange={handleChange("status")}
              style={inputStyle}
            >
              {Object.entries(STATUS_META).map(([key, meta]) => (
                <option key={key} value={key}>
                  {meta.label}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: "grid", gap: 6 }}>
            <span style={{ fontSize: 12, color: "#4B5563" }}>Priority</span>
            <select
              value={form.priority}
              onChange={handleChange("priority")}
              style={inputStyle}
            >
              {Object.entries(PRIORITY_META).map(([key, meta]) => (
                <option key={key} value={key}>
                  {meta.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <button
        type="button"
        onClick={handleSave}
        style={{
          alignSelf: "flex-start",
          border: "1px solid #1D4ED8",
          background: "#1D4ED8",
          color: "#fff",
          borderRadius: 999,
          padding: "10px 16px",
          cursor: "pointer",
          fontSize: 12,
          fontWeight: 600,
        }}
      >
        Save changes
      </button>

      <div style={{ borderTop: "1px solid #F3F4F6", paddingTop: 14 }}>
        <LabeledProgress label={`Tasks ${project.tasks.done}/${project.tasks.total}`} value={taskPct} height={7} />
      </div>

      <div style={{ borderTop: "1px solid #F3F4F6", paddingTop: 14 }}>
        <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 7, fontWeight: 600 }}>
          Tags
        </div>
        <TagList tags={project.tags} />
      </div>
    </div>
  );
}
