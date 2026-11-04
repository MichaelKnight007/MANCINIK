import type { MapStyle } from "./MapStyle";

export default class OpenStreetMapStyle
  implements MapStyle
{
  readonly id = "osm";

  readonly name = "OpenStreetMap";

  getStyle(): string {
    return "https://demotiles.maplibre.org/style.json";
  }
}