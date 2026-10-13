import { Button, TextInput } from "../../../Shared";

import "../../../../styles/section-content.css";
import "./LaunchPointForm.css";

export default function LaunchPointForm() {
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

    </div>
  );
}