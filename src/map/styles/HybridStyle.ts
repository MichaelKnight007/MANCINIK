import type { MapStyle } from "./MapStyle";

export default class HybridStyle
  implements MapStyle
{
  readonly id = "hybrid";

  readonly name = "Hybrid";

  getStyle(): string {
    return "https://demotiles.maplibre.org/style.json";
  }
}