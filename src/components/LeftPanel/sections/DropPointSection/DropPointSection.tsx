import { useState } from "react";

import { Crosshair } from "../../../../icons";
import { ICON_SIZE, ICON_STROKE } from "../../../../theme/icon";

import WorkflowItem from "../../../Shared/WorkflowItem";

import "../../../../styles/section-content.css";
import "./DropPointSection.css";

export default function DropPointSection() {

  const [expanded, setExpanded] = useState(false);

  return (
    <section className="drop-point-section">

      <WorkflowItem
        step={3}
        icon={<Crosshair size={ICON_SIZE} strokeWidth={ICON_STROKE} />}
        title="Düşme Noktası"
        expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      />

      {expanded && (
        <div className="section-content">
          Düşme Noktası ayarları bu alana gelecek.
        </div>
      )}

    </section>
  );
}