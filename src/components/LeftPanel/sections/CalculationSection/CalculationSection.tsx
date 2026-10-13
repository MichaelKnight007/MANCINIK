import WorkflowItem from "../../../Shared/WorkflowItem";
import "../../../../styles/section-content.css";
import "./CalculationSection.css";

export default function CalculationSection() {
  return (
    <section className="calculation-section">
      <WorkflowItem
        step={8}
        icon="🧮"
        title="Hesaplama"
      />
    </section>
  );
}