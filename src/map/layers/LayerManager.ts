import type { Layer } from "./Layer";

export default class LayerManager {
  private readonly layers =
    new Map<string, Layer>();

  register(
    layer: Layer
  ): void {
    this.layers.set(
      layer.id,
      layer
    );
  }

  unregister(
    id: string
  ): void {
    const layer =
      this.layers.get(id);

    if (!layer) {
      return;
    }

    layer.destroy();

    this.layers.delete(id);
  }

  initializeAll(): void {
    for (const layer of this.layers.values()) {
      layer.initialize();
    }
  }

  destroyAll(): void {
    for (const layer of this.layers.values()) {
      layer.destroy();
    }
  }

  show(
    id: string
  ): void {
    this.layers.get(id)?.show();
  }

  hide(
    id: string
  ): void {
    this.layers.get(id)?.hide();
  }

  getLayer<T extends Layer>(
    id: string
  ): T | undefined {
    return this.layers.get(id) as
      | T
      | undefined;
  }
}