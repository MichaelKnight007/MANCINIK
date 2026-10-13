import "./LeftPanel.css";

import ProjectSection from "./sections/ProjectSection";
import LaunchPointSection from "./sections/LaunchPointSection";
import DropPointSection from "./sections/DropPointSection";
import ObjectSection from "./sections/ObjectSection";
import WindSection from "./sections/WindSection";
import TerrainSection from "./sections/TerrainSection";
import ObstacleSection from "./sections/ObstacleSection";
import CalculationSection from "./sections/CalculationSection";
import ResultSection from "./sections/ResultSection";
import ReportSection from "./sections/ReportSection";

export default function LeftPanel() {
 return (
  <aside className="left-panel">
    <ProjectSection />
    <LaunchPointSection />
    <DropPointSection />
    <ObjectSection />
    <WindSection />
    <TerrainSection />
    <ObstacleSection />
    <CalculationSection />
    <ResultSection />
    <ReportSection />
  </aside>
);
}