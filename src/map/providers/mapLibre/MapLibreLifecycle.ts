import {
  Map as MapLibreMap,
  setWorkerUrl,
} from "maplibre-gl";

import workerUrl from
  "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";

import { mapConfig } from "../../config/mapConfig";

setWorkerUrl(workerUrl);

export default class MapLibreLifecycle {
  private map: MapLibreMap | null =
    null;

  async initialize(
    container: HTMLElement,
    style: string
  ): Promise<void> {
    if (this.map) {
      return;
    }

    this.map =
      new MapLibreMap({

        container,

        style,

        center: [
          mapConfig.defaultCenter
            .longitude,
          mapConfig.defaultCenter
            .latitude,
        ],

        zoom:
          mapConfig.defaultZoom,

        minZoom:
          mapConfig.minZoom,

        maxZoom:
          mapConfig.maxZoom,

        pitch:
          mapConfig.pitch,

        bearing:
          mapConfig.bearing,

        renderWorldCopies:
          mapConfig.worldCopies,

        hash:
          mapConfig.hash,

      });

    await new Promise<void>(
      resolve => {

        this.map!.once(
          "load",
          () => resolve()
        );

      }
    );
  }

  destroy(): void {

    if (!this.map) {
      return;
    }

    this.map.remove();

    this.map = null;

  }

  getMap(): MapLibreMap {

    if (!this.map) {

      throw new Error(
        "Map henüz oluşturulmadı."
      );

    }

    return this.map;

  }

  isInitialized(): boolean {

    return this.map !== null;

  }
}