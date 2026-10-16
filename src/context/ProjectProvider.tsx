import { useState } from "react";

import { ProjectContext } from "./ProjectContext";

import type { ProjectState } from "../types/project";

type Props = {
  children: React.ReactNode;
};

export default function ProjectProvider({
  children,
}: Props) {
  const [project, setProject] =
    useState<ProjectState>({
      launchPoint: {
        latitude: 0,
        longitude: 0,
        elevation: 0,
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