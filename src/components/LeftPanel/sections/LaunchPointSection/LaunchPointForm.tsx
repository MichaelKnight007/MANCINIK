import { useState } from "react";
import type { ChangeEvent } from "react";

import type { LaunchPoint } from "../../../../types/location";

import { Button, TextInput, NumberInput } from "../../../Shared";

import "../../../../styles/section-content.css";
import "./LaunchPointForm.css";

export default function LaunchPointForm() {
  const [launchPoint, setLaunchPoint] = useState<LaunchPoint>({
    latitude: "",
    longitude: "",
    elevation: "",
    coordinateSystem: "WGS84",
    precisionMode: false,
  });

  function handleLatitudeChange(
    e: ChangeEvent<HTMLInputElement>
  ) {
    setLaunchPoint({
      ...launchPoint,
      latitude: e.target.value,
    });
  }

  function handleLongitudeChange(
    e: ChangeEvent<HTMLInputElement>
  ) {
    setLaunchPoint({
      ...launchPoint,
      longitude: e.target.value,
    });
  }

  function handleElevationChange(
    e: ChangeEvent<HTMLInputElement>
  ) {
    setLaunchPoint({
      ...launchPoint,
      elevation: e.target.value,
    });
  }

  return (
    <div className="section-content">

      <h4 className="section-subtitle">
        Koordinatlar
      </h4>

      <TextInput
        id="launch-latitude"
        label="Enlem"
        placeholder="Örn: 39.925018"
        value={launchPoint.latitude}
        onChange={handleLatitudeChange}
      />

      <TextInput
        id="launch-longitude"
        label="Boylam"
        placeholder="Örn: 32.836956"
        value={launchPoint.longitude}
        onChange={handleLongitudeChange}
      />

      <NumberInput
        id="launch-elevation"
        label="Yükseklik"
        unit="m"
        placeholder="0"
        value={launchPoint.elevation}
        onChange={handleElevationChange}
      />

      <Button>
        Haritadan Seç
      </Button>

    </div>
  );
}