import type { ReactNode } from "react";
import { ChevronDown, ChevronRight } from "../../../icons";
import "./WorkflowItem.css";

type WorkflowItemProps = {
  step: number;
  icon: ReactNode;
  title: string;
  expanded?: boolean;
  onClick?: () => void;
};

export default function WorkflowItem({
  step,
  icon,
  title,
  expanded = false,
  onClick,
}: WorkflowItemProps) {
  return (
    <button
      type="button"
      className="workflow-item"
      onClick={onClick}
    >
      <span className="workflow-left">

        <span className="workflow-step">
          {step}
        </span>

        <span className="workflow-icon">
          {icon}
        </span>

        <span className="workflow-title">
          {title}
        </span>

      </span>

      <span className="workflow-arrow">
        {expanded ? (
          <ChevronDown size={18} />
        ) : (
          <ChevronRight size={18} />
        )}
      </span>
    </button>
  );
}