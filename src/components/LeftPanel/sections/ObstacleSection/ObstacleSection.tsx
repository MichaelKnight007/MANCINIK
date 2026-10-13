import WorkflowItem from "../../../Shared/WorkflowItem";
import "../../../../styles/section-content.css";
import "./ObstacleSection.css";

export default function ObstacleSection() {
  return (
    <section className="obstacle-section">
      <WorkflowItem
        step={7}
        icon="⛰"
        title="Engeller"
      />
    </section>
  );
}