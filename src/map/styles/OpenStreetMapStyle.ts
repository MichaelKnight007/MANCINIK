import type { MapStyle } from "./Style";

export default class OpenStreetMapStyle
  implements MapStyle
{
  readonly id = "osm";

  readonly name = "OpenStreetMap";

  getStyle(): string {
    return "https://demotiles.maplibre.org/style.json";
  }
}