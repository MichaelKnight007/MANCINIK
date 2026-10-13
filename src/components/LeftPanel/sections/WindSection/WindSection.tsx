import WorkflowItem from "../../../Shared/WorkflowItem";
import "../../../../styles/section-content.css";
import "./WindSection.css";

export default function WindSection() {
  return (
    <section className="wind-section">
      <WorkflowItem
        step={5}
        icon="🌬"
        title="Rüzgâr"
      />
    </section>
  );
}