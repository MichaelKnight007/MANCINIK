import type {
  Map as MapLibreMap,
} from "maplibre-gl";

import StyleRegistry from
  "../../styles/StyleRegistry";

export default class MapLibreStyles {
  private readonly getMap:
    () => MapLibreMap;

  private readonly styleRegistry =
    new StyleRegistry();

  constructor(
    getMap: () => MapLibreMap
  ) {
    this.getMap = getMap;
  }

  setStyle(
    styleId: string,
    onStyleLoaded?: () => void
  ): void {
    this.styleRegistry
      .setCurrentStyle(
        styleId
      );

    this.getMap().setStyle(
      this.styleRegistry
        .getCurrentStyle()
        .getStyle()
    );

    if (onStyleLoaded) {
      this.getMap().once(
        "style.load",
        onStyleLoaded
      );
    }
  }

  getCurrentStyle(): string {
    return this.styleRegistry
      .getCurrentStyle()
      .id;
  }

  getAvailableStyles(): {
    id: string;
    name: string;
  }[] {
    return this.styleRegistry
      .getAvailableStyles()
      .map(
        style => ({
          id: style.id,
          name: style.name,
        })
      );
  }

  getCurrentStyleUrl(): string {
    return this.styleRegistry
      .getCurrentStyle()
      .getStyle();
  }
}