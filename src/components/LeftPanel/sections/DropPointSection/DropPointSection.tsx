import { useState } from "react";

import "./DropPointSection.css";

import "../../../../styles/section-content.css";

import { MapPin } from "../../../../icons";
import { ICON_SIZE, ICON_STROKE } from "../../../../theme/icon";

import WorkflowItem from "../../../Shared/WorkflowItem";

import DropPointForm from "./DropPointForm/DropPointForm";

export default function DropPointSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="drop-point-section">
      <WorkflowItem
        step={3}
        icon={<MapPin size={ICON_SIZE} strokeWidth={ICON_STROKE} />}
        title="Düşme Noktası"
        expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      />

      {expanded && <DropPointForm />}
    </section>
  );
}