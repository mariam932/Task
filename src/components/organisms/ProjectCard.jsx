import { useEffect, useState } from "react";
import { STATUS_META } from "../../data/projects";
import Badge from "../atoms/Badge";
import IconTile from "../atoms/IconTile";
import SelectedDot from "../atoms/SelectedDot";
import ProgressBar from "../atoms/ProgressBar";
import LabeledProgress from "../molecules/LabeledProgress";

const BASE_STYLE = {
  borderRadius: 10,
  transition: "all .15s",
  cursor: "pointer",
};

function cardBorder(selected) {
  return `1.5px solid ${selected ? "#1D5FA6" : "#E5E7EB"}`;
}

function hoverHandlers(selected) {
  return {
    onMouseEnter: (e) => { if (!selected) e.currentTarget.style.borderColor = "#D1D5DB"; },
    onMouseLeave: (e) => { if (!selected) e.currentTarget.style.borderColor = "#E5E7EB"; },
  };
}

function GridCard({ project, selected, onSelect, onEdit, onDelete, titleRenderer }) {
  const sm = STATUS_META[project.status] ?? STATUS_META.active;
  return (
    <div
      onClick={() => onSelect(project)}
      {...hoverHandlers(selected)}
      style={{
        ...BASE_STYLE,
        background: selected ? "#F0F7FF" : "#fff",
        border: cardBorder(selected),
        padding: 12,
        display: "flex",
        flexDirection: "column",
        gap: 7,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <IconTile icon={project.icon} />
        {selected && <SelectedDot />}
      </div>
      <div style={{ fontSize: 13, fontWeight: 500, color: "#111827", lineHeight: 1.3 }}>
        {titleRenderer()}
      </div>
      <div style={{ fontSize: 11, color: "#6B7280" }}>
        Category {project.category} · {project.team} people
      </div>
      <Badge label={sm.label} color={sm.color} bg={sm.bg} />
      <div>
        <div style={{ fontSize: 10, color: "#9CA3AF", marginBottom: 3 }}>{project.progress}%</div>
        <ProgressBar value={project.progress} />
      </div>
      <ActionButtons project={project} onEdit={onEdit} onDelete={onDelete} />
    </div>
  );
}

function FullCard({ project, selected, onSelect, onEdit, onDelete, titleRenderer }) {
  const sm = STATUS_META[project.status] ?? STATUS_META.active;
  return (
    <div
      onClick={() => onSelect(project)}
      style={{
        ...BASE_STYLE,
        borderRadius: 14,
        background: selected ? "#F0F7FF" : "#fff",
        border: cardBorder(selected),
        padding: "15px 17px",
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
        <IconTile icon={project.icon} size={42} fontSize={22} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 500, color: "#111827" }}>{titleRenderer()}</div>
          <div style={{ fontSize: 12, color: "#6B7280" }}>{project.category}</div>
        </div>
        {selected && <SelectedDot size={15} />}
      </div>
      <p style={{ fontSize: 12, color: "#6B7280", lineHeight: 1.5, margin: 0 }}>
        {project.description}
      </p>
      <hr style={{ border: "none", borderTop: "1px solid #F3F4F6", margin: 0 }} />
      {[
        ["Manager", project.lead],
        ["Team", `${project.team} people`],
        ["Budget", `${project.budget} EGP`],
      ].map(([k, v]) => (
        <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
          <span style={{ color: "#9CA3AF" }}>{k}</span>
          <span style={{ color: "#111827", fontWeight: 500 }}>{v}</span>
        </div>
      ))}
      <Badge label={sm.label} color={sm.color} bg={sm.bg} />
      <LabeledProgress label="Progress" value={project.progress} />
      <ActionButtons project={project} onEdit={onEdit} onDelete={onDelete} />
    </div>
  );
}

function ItemRow({ project, selected, onSelect, onEdit, onDelete, titleRenderer }) {
  const sm = STATUS_META[project.status] ?? STATUS_META.active;
  return (
    <div
      onClick={() => onSelect(project)}
      {...hoverHandlers(selected)}
      style={{
        ...BASE_STYLE,
        background: selected ? "#F0F7FF" : "#fff",
        border: cardBorder(selected),
        padding: "10px 14px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 12,
      }}
    >
      <div style={{ flex: "0 0 auto" }}>
        <IconTile icon={project.icon} size={34} fontSize={18} />
      </div>
      <div style={{ flex: "1 1 220px", minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 500, color: "#111827", wordBreak: "break-word" }}>{titleRenderer()}</div>
        <div
          style={{
            fontSize: 11,
            color: "#9CA3AF",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {project.description}
        </div>
      </div>
      <div style={{ flex: "0 0 90px", minWidth: 70 }}>
        <div style={{ fontSize: 10, color: "#9CA3AF", marginBottom: 3, textAlign: "right" }}>
          {project.progress}%
        </div>
        <ProgressBar value={project.progress} />
      </div>
      <div style={{ flex: "0 0 70px", minWidth: 60, textAlign: "right" }}>
        <div style={{ fontSize: 13, fontWeight: 500, color: "#111827" }}>{project.team}</div>
        <div style={{ fontSize: 10, color: "#9CA3AF" }}>people</div>
      </div>
      <div style={{ flex: "0 0 auto", minWidth: 80 }}>
        <Badge label={sm.label} color={sm.color} bg={sm.bg} />
      </div>
      {selected && <SelectedDot />}
      <ActionButtons project={project} onEdit={onEdit} onDelete={onDelete} />
    </div>
  );
}

function ActionButtons({ project, onEdit, onDelete }) {
  const buttonStyle = {
    border: "1px solid #E5E7EB",
    borderRadius: 8,
    background: "#fff",
    color: "#374151",
    fontSize: 12,
    padding: "6px 10px",
    cursor: "pointer",
  };

  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "flex-end" }}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onEdit(project);
        }}
        style={buttonStyle}
      >
        ✎ Edit
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onDelete(project);
        }}
        style={{ ...buttonStyle, borderColor: "#F3D0D0", color: "#B91C1C" }}
      >
        🗑 Delete
      </button>
    </div>
  );
}

const VARIANTS = { grid: GridCard, card: FullCard, items: ItemRow };

/**
 * Single card renderer — pick a visual variant via `variant` prop.
 * Selection is click-to-toggle, no checkbox.
 */
export default function ProjectCard({
  project,
  variant,
  selected,
  onSelect,
  onEdit,
  onRename,
  editingProjectId,
  onDelete,
}) {
  const Variant = VARIANTS[variant] ?? GridCard;
  const isEditing = editingProjectId === project.id;
  const [draftName, setDraftName] = useState(project.name);

  useEffect(() => {
    setDraftName(project.name);
  }, [project.name]);

  const titleRenderer = () => {
    if (!isEditing) {
      return project.name;
    }

    return (
      <input
        type="text"
        value={draftName}
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => setDraftName(e.target.value)}
        onBlur={() => onRename && onRename(project.id, draftName)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.currentTarget.blur();
          }
        }}
        style={{
          width: "100%",
          maxWidth: "100%",
          fontSize: 12,
          fontWeight: 500,
          color: "#111827",
          border: "1px solid #D1D5DB",
          borderRadius: 6,
          padding: "4px 8px",
          outline: "none",
          background: "#F8FAFF",
          boxSizing: "border-box",
          minHeight: 28,
        }}
      />
    );
  };

  return (
    <Variant
      project={project}
      selected={selected}
      onSelect={onSelect}
      onEdit={onEdit}
      onDelete={onDelete}
      titleRenderer={titleRenderer}
    />
  );
}
