import "./LaunchPointForm.css";

import "../../../../styles/section-content.css";

import {
  Button,
  TextInput,
  NumberInput,
} from "../../../Shared";

import { useProject } from "../../../../context";

import coordinateFilter from "../../../../input/filters/coordinateFilter";

export default function LaunchPointForm() {
  const { project, setProject } = useProject();

  return (
    <div className="section-content">
      <Button>
        🗺 Haritadan Seç
      </Button>

      <TextInput
        id="launch-latitude"
        label="Enlem"
        placeholder="Örn: 39.925018"
        value={project.launchPoint.latitude}
        onChange={(value) =>
          setProject({
            ...project,
            launchPoint: {
              ...project.launchPoint,
              latitude: coordinateFilter(value),
            },
          })
        }
      />

      <TextInput
        id="launch-longitude"
        label="Boylam"
        placeholder="Örn: 32.836956"
        value={project.launchPoint.longitude}
        onChange={(value) =>
          setProject({
            ...project,
            launchPoint: {
              ...project.launchPoint,
              longitude: coordinateFilter(value),
            },
          })
        }
      />

      <NumberInput
        id="launch-elevation"
        label="Yükseklik"
        unit="m"
        placeholder="0"
        value={project.launchPoint.elevation}
        onChange={(value) =>
          setProject({
            ...project,
            launchPoint: {
              ...project.launchPoint,
              elevation: coordinateFilter(value),
            },
          })
        }
      />
    </div>
  );
}