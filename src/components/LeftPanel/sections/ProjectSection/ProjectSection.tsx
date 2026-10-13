import { useState } from "react";
import { FolderOpen } from "lucide-react";

import WorkflowItem from "../../../Shared/WorkflowItem";

import { ICON_SIZE, ICON_STROKE } from "../../../../theme/icon";

import "./ProjectSection.css";

export default function ProjectSection() {
  const [expanded, setExpanded] = useState(true);

  return (
    <section className="project-section">

   <WorkflowItem
    step={1}
    title="Proje"
    expanded={expanded}
    onClick={() => setExpanded(!expanded)}
    icon={
        <FolderOpen
            size={ICON_SIZE}
            strokeWidth={ICON_STROKE}
        />
    }
/>

      {expanded && (
        <div className="project-content">

          <label>Proje Adı</label>
          <input
            type="text"
            placeholder="Yeni Proje"
          />

          <label>Proje Açıklaması</label>
          <textarea
            rows={3}
            placeholder="Proje açıklaması..."
          />

          <button>Kaydet</button>

        </div>
      )}

    </section>
  );
}