import { STATUS_META, PRIORITY_META } from "../../data/projects";
import { taskPercent } from "../../utils/format";
import Badge from "../atoms/Badge";
import KeyValueRow from "../atoms/KeyValueRow";
import TagList from "../molecules/TagList";
import LabeledProgress from "../molecules/LabeledProgress";
import ProjectHeader from "../molecules/ProjectHeader";

export default function SidebarDetails({ project }) {
  const sm = STATUS_META[project.status] ?? STATUS_META.active;
  const pm = PRIORITY_META[project.priority] ?? PRIORITY_META.medium;
  const taskPct = taskPercent(project.tasks);

  return (
    <div
      style={{
        padding: "14px 14px",
        display: "flex",
        flexDirection: "column",
        gap: 10,
        height: "100%",
        boxSizing: "border-box",
        overflowY: "auto",
      }}
    >
      <ProjectHeader project={project} />

      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
        <Badge label={sm.label} color={sm.color} bg={sm.bg} />
        <Badge label={`⚑ ${pm.label}`} color={pm.color} bg={pm.bg} />
      </div>

      <p style={{ fontSize: 11, color: "#6B7280", lineHeight: 1.6, margin: 0 }}>
        {project.description}
      </p>

      <div style={{ borderTop: "1px solid #F3F4F6", paddingTop: 9 }}>
        <KeyValueRow label="👤 Manager" value={project.lead} />
        <KeyValueRow label="👥 Team" value={`${project.team} members`} />
        <KeyValueRow label="💰 Budget" value={`${project.budget} EGP`} />
        <KeyValueRow label="📅 Deadline" value={project.deadline} />
      </div>

      <div style={{ borderTop: "1px solid #F3F4F6", paddingTop: 9 }}>
        <LabeledProgress label="Progress" value={project.progress} height={7} />
      </div>

      <div style={{ borderTop: "1px solid #F3F4F6", paddingTop: 9 }}>
        <LabeledProgress
          label={`Tasks ${project.tasks.done}/${project.tasks.total}`}
          value={taskPct}
        />
      </div>

      <div style={{ borderTop: "1px solid #F3F4F6", paddingTop: 9 }}>
        <div style={{ fontSize: 10, color: "#9CA3AF", marginBottom: 5 }}>Tags</div>
        <TagList tags={project.tags} />
      </div>
    </div>
  );
}
