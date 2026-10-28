import { useMemo } from "react";

import "./DropPointForm.css";
import "../../../../../styles/section-content.css";

import {
  Button,
  TextInput,
  NumberInput,
  Select,
  Toggle,
} from "../../../../Shared";

import { useProject } from "../../../../../context";

import coordinateFilter from "../../../../../input/filters/coordinateFilter";
import coordinateValidator from "../../../../../input/validators/coordinateValidator";

import { getValidationMessage } from "../../../../../feedback";

export default function DropPointForm() {
  const { project, setProject } = useProject();

  const latitudeError = useMemo(
    () =>
      getValidationMessage(
        coordinateValidator(project.dropPoint.latitude)
      ),
    [project.dropPoint.latitude]
  );

  const longitudeError = useMemo(
    () =>
      getValidationMessage(
        coordinateValidator(project.dropPoint.longitude)
      ),
    [project.dropPoint.longitude]
  );

  return (
    <div className="section-content">

      <Button>
        📍 Haritadan Seç
      </Button>

      <TextInput
        id="drop-latitude"
        label="Enlem"
        placeholder="Örn: 39.925018"
        value={project.dropPoint.latitude}
        error={latitudeError}
        onChange={(value) =>
          setProject({
            ...project,
            dropPoint: {
              ...project.dropPoint,
              latitude: coordinateFilter(value),
            },
          })
        }
      />

      <TextInput
        id="drop-longitude"
        label="Boylam"
        placeholder="Örn: 32.836956"
        value={project.dropPoint.longitude}
        error={longitudeError}
        onChange={(value) =>
          setProject({
            ...project,
            dropPoint: {
              ...project.dropPoint,
              longitude: coordinateFilter(value),
            },
          })
        }
      />

      <NumberInput
        id="drop-elevation"
        label="Yükseklik"
        unit="m"
        placeholder="0"
        value={project.dropPoint.elevation}
        onChange={(value) =>
          setProject({
            ...project,
            dropPoint: {
              ...project.dropPoint,
              elevation: coordinateFilter(value),
            },
          })
        }
      />

      <Select
        id="drop-coordinate-system"
        label="Koordinat Sistemi"
        value={project.dropPoint.coordinateSystem}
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
            dropPoint: {
              ...project.dropPoint,
              coordinateSystem: value as "WGS84" | "UTM",
            },
          })
        }
      />

      <Toggle
        id="drop-precision-mode"
        label="Hassas Seçim Modu"
        checked={project.dropPoint.precisionMode}
        onChange={(checked) =>
          setProject({
            ...project,
            dropPoint: {
              ...project.dropPoint,
              precisionMode: checked,
            },
          })
        }
      />

    </div>
  );
}