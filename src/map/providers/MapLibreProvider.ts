import {
  Map as MapLibreMap,
  Marker,
  setWorkerUrl,
} from "maplibre-gl";

import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";

import type { MapProvider } from "./MapProvider";

import {
  StyleProvider,
} from "../styles";

setWorkerUrl(workerUrl);

export default class MapLibreProvider
  implements MapProvider
{
  private map: MapLibreMap | null = null;

  private readonly markers =
    new Map<string, Marker>();

  private readonly styleProvider =
    new StyleProvider();

  private clickCallback:
    | ((
        latitude: number,
        longitude: number
      ) => void)
    | null = null;

  async initialize(
    container: HTMLElement
  ): Promise<void> {
    if (this.map) {
      return;
    }

    this.map = new MapLibreMap({
      container,

      style: this.styleProvider
        .getCurrentStyle()
        .getStyle(),

      center: [35, 39],

      zoom: 6,
    });

    this.map.on(
      "click",
      (event) => {
        if (!this.clickCallback) {
          return;
        }

        this.clickCallback(
          event.lngLat.lat,
          event.lngLat.lng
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

    this.markers.clear();

    this.clickCallback = null;
  }

  setCenter(
    latitude: number,
    longitude: number
  ): void {
    this.map?.setCenter([
      longitude,
      latitude,
    ]);
  }

  setZoom(
    zoom: number
  ): void {
    this.map?.setZoom(zoom);
  }

  flyTo(
    latitude: number,
    longitude: number
  ): void {
    this.map?.flyTo({
      center: [
        longitude,
        latitude,
      ],
    });
  }

  async pickLocation(): Promise<{
    latitude: number;
    longitude: number;
  }> {
    throw new Error(
      "pickLocation() henüz uygulanmadı."
    );
  }

  addMarker(
    id: string,
    latitude: number,
    longitude: number
  ): void {
    if (!this.map) {
      return;
    }

    this.removeMarker(id);

    const marker = new Marker()
      .setLngLat([
        longitude,
        latitude,
      ])
      .addTo(this.map);

    this.markers.set(
      id,
      marker
    );
  }

  removeMarker(
    id: string
  ): void {
    const marker =
      this.markers.get(id);

    if (!marker) {
      return;
    }

    marker.remove();

    this.markers.delete(id);
  }

  onMapClick(
    callback: (
      latitude: number,
      longitude: number
    ) => void
  ): void {
    this.clickCallback = callback;
  }
}