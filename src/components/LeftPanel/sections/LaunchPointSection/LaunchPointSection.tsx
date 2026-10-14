import { useState } from "react";
import "../../../../styles/section-content.css";
import { MapPin } from "../../../../icons";
import { ICON_SIZE, ICON_STROKE } from "../../../../theme/icon";


import WorkflowItem from "../../../Shared/WorkflowItem";

import "./LaunchPointSection.css";

export default function LaunchPointSection() {

  const [expanded, setExpanded] = useState(false);

  return (
    <section className="launch-point-section">

      <WorkflowItem
        step={2}
        icon={<MapPin size={ICON_SIZE} strokeWidth={ICON_STROKE} />}
        title="Atış Noktası"
        expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      />

      {expanded && (
        <div className="section-content">
          Atış Noktası ayarları bu alana gelecek.
        </div>
      )}

    </section>
  );
}