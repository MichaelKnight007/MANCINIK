import type { MapStyle } from "./Style";

export default class EsriWorldImageryStyle
  implements MapStyle
{
  readonly id = "esri-imagery";

  readonly name = "Esri World Imagery";

  getStyle(): string {
    return "https://demotiles.maplibre.org/style.json";
  }
}