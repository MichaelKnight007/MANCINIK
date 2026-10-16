import { createContext } from "react";
import type { ProjectState } from "../types/project";

export interface ProjectContextType {
  project: ProjectState;
  setProject: React.Dispatch<React.SetStateAction<ProjectState>>;
}

export const ProjectContext =
  createContext<ProjectContextType | null>(null);