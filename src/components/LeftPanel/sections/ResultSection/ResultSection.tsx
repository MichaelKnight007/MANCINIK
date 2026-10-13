import WorkflowItem from "../../../Shared/WorkflowItem";
import "../../../../styles/section-content.css";
import "./ResultSection.css";

export default function ResultSection() {
  return (
    <section className="result-section">
      <WorkflowItem
        step={9}
        icon="📊"
        title="Sonuçlar"
      />
    </section>
  );
}