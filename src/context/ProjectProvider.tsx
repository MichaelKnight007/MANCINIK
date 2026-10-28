import { useState } from "react";

import { ProjectContext } from "./ProjectContext";

import type { ProjectState } from "../types/project";

type Props = {
  children: React.ReactNode;
};

export default function ProjectProvider({
  children,
}: Props) {
  const [project, setProject] = useState<ProjectState>({
    launchPoint: {
      latitude: "",
      longitude: "",
      elevation: "",
      coordinateSystem: "WGS84",
      precisionMode: false,
    },
    dropPoint: {
      latitude: "",
     longitude: "",
     elevation: "",
     coordinateSystem: "WGS84",
     precisionMode: false,
},
  });

  

  return (
    <ProjectContext.Provider
      value={{
        project,
        setProject,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
}