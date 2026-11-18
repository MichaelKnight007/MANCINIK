import type {
  MapStyle,
} from "./Style";

export default class EsriImageryStyle
  implements MapStyle
{
  readonly id =
    "bright";

  readonly name =
    "Bright";

  getStyle(): string {
    return "https://tiles.openfreemap.org/styles/bright";
  }
}