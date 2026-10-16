import { useState } from "react";

import { MapPin } from "../../../../icons";
import { ICON_SIZE, ICON_STROKE } from "../../../../theme/icon";

import WorkflowItem from "../../../Shared/WorkflowItem";
import LaunchPointForm from "./LaunchPointForm";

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

      {expanded && <LaunchPointForm />}

    </section>
  );
}