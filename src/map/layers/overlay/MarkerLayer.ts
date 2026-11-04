import type { Layer } from "../Layer";

export default class MarkerLayer
  implements Layer
{
  readonly id = "markers";

  initialize(): void {}

  destroy(): void {}

  show(): void {}

  hide(): void {}
}