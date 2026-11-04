import type { MapProvider } from "./MapProvider";

import MapLibreProvider from "./MapLibreProvider";

import { mapConfig } from "../config/mapConfig";

export default class MapProviderFactory {
  static create(): MapProvider {
    switch (mapConfig.provider) {
      case "maplibre":
        return new MapLibreProvider();

      default:
        throw new Error(
          `Desteklenmeyen harita sağlayıcısı: ${mapConfig.provider}`
        );
    }
  }
}