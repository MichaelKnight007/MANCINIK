import type { Layer } from "../Layer";

export default class TerrainLayer
  implements Layer
{
  readonly id = "terrain";

  initialize(): void {}

  destroy(): void {}

  show(): void {}

  hide(): void {}
}