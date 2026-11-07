import type { MapStyle } from "./Style";

export default class HybridStyle
  implements MapStyle
{
  readonly id = "hybrid";

  readonly name = "Hybrid";

  getStyle(): string {
    return "https://demotiles.maplibre.org/style.json";
  }
}