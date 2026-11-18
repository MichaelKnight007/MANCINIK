import type {
  MapStyle,
} from "./Style";

export default class HybridStyle
  implements MapStyle
{
  readonly id =
    "dark";

  readonly name =
    "Dark";

  getStyle(): string {
    return "https://tiles.openfreemap.org/styles/dark";
  }
}