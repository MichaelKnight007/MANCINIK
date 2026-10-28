import { useMemo } from "react";

import "./LaunchPointForm.css";
import "../../../../styles/section-content.css";

import {
  Button,
  TextInput,
  NumberInput,
  Select,
  Toggle,
} from "../../../Shared";

import { useProject } from "../../../../context";

import coordinateFilter from "../../../../input/filters/coordinateFilter";
import coordinateValidator from "../../../../input/validators/coordinateValidator";

import { getValidationMessage } from "../../../../feedback";

export default function LaunchPointForm() {
  const { project, setProject } = useProject();

  const latitudeError = useMemo(
    () =>
      getValidationMessage(
        coordinateValidator(project.launchPoint.latitude)
      ),
    [project.launchPoint.latitude]
  );

  const longitudeError = useMemo(
    () =>
      getValidationMessage(
        coordinateValidator(project.launchPoint.longitude)
      ),
    [project.launchPoint.longitude]
  );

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
        error={latitudeError}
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
        error={longitudeError}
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

      <Select
        id="launch-coordinate-system"
        label="Koordinat Sistemi"
        value={project.launchPoint.coordinateSystem}
        options={[
          {
            value: "WGS84",
            label: "WGS84",
          },
          {
            value: "UTM",
            label: "UTM",
          },
        ]}
        onChange={(value) =>
          setProject({
            ...project,
            launchPoint: {
              ...project.launchPoint,
              coordinateSystem: value as "WGS84" | "UTM",
            },
          })
        }
      />

      <Toggle
        id="launch-precision-mode"
        label="Hassas Seçim Modu"
        checked={project.launchPoint.precisionMode}
        onChange={(checked) =>
          setProject({
            ...project,
            launchPoint: {
              ...project.launchPoint,
              precisionMode: checked,
            },
          })
        }
      />
    </div>
  );
}