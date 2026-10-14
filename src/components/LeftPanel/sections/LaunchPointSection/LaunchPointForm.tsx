import { useState } from "react";

import type { LaunchPoint } from "../../../../types/location";

import { Button, TextInput, NumberInput } from "../../../Shared";

import "../../../../styles/section-content.css";
import "./LaunchPointForm.css";

export default function LaunchPointForm() {
    const [launchPoint, setLaunchPoint] = useState<LaunchPoint>({
    latitude: 0,
    longitude: 0,
    elevation: 0,
    coordinateSystem: "WGS84",
    precisionMode: false,
  });
  return (
    <div className="section-content">

      <Button>
        🗺 Haritadan Seç
      </Button>

      <TextInput
        id="launch-latitude"
        label="Enlem"
        placeholder="Örn: 39.925018"
      />

      <TextInput
        id="launch-longitude"
        label="Boylam"
        placeholder="Örn: 32.836956"
      />

      <NumberInput
        id="launch-elevation"
        label="Yükseklik"
        unit="m"
        placeholder="0"
      />

      

    </div>
  );
}