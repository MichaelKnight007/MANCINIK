import WorkflowItem from "../../../Shared/WorkflowItem";
import "../../../../styles/section-content.css";
import "./ReportSection.css";

export default function ReportSection() {
  return (
    <section className="report-section">
      <WorkflowItem
        step={10}
        icon="📄"
        title="Rapor"
      />
    </section>
  );
}