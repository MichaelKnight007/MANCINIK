import WorkflowItem from "../../../Shared/WorkflowItem";
import "../../../../styles/section-content.css";
import "./TerrainSection.css";

export default function TerrainSection() {
  return (
    <section className="terrain-section">
      <WorkflowItem
        step={6}
        icon="🌍"
        title="Arazi"
      />
    </section>
  );
}