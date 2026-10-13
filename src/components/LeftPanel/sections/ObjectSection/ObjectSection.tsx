import { useState } from "react";

import { Package } from "../../../../icons";
import { ICON_SIZE, ICON_STROKE } from "../../../../theme/icon";

import WorkflowItem from "../../../Shared/WorkflowItem";

import "../../../../styles/section-content.css";
import "./ObjectSection.css";

export default function ObjectSection() {

  const [expanded, setExpanded] = useState(false);

  return (
    <section className="object-section">

      <WorkflowItem
        step={4}
        icon={<Package size={ICON_SIZE} strokeWidth={ICON_STROKE} />}
        title="Cisim ve Malzeme"
        expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      />

      {expanded && (
        <div className="section-content">
          Cisim ve malzeme ayarları bu alana gelecek.
        </div>
      )}

    </section>
  );
}