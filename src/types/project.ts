import type {
  LaunchPointInput,
  DropPointInput,
} from "./locationInput";

export interface ProjectState {
  launchPoint: LaunchPointInput;

  dropPoint: DropPointInput;
}