import type { MapStyle } from "./MapStyle";

import OpenStreetMapStyle from "./OpenStreetMapStyle";
import EsriWorldImageryStyle from "./EsriWorldImageryStyle";
import HybridStyle from "./HybridStyle";

export default class StyleProvider {
  private readonly styles = new Map<string, MapStyle>();

  private currentStyleId = "osm";

  constructor() {
    this.register(new OpenStreetMapStyle());
    this.register(new EsriWorldImageryStyle());
    this.register(new HybridStyle());
  }

  register(
    style: MapStyle
  ): void {
    this.styles.set(style.id, style);
  }

  getCurrentStyle(): MapStyle {
    return this.styles.get(
      this.currentStyleId
    )!;
  }

  setCurrentStyle(
    styleId: string
  ): void {
    if (!this.styles.has(styleId)) {
      throw new Error(
        `Map style '${styleId}' bulunamadı.`
      );
    }

    this.currentStyleId = styleId;
  }

  getAvailableStyles(): MapStyle[] {
    return [...this.styles.values()];
  }
}