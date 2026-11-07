import {
  Map as MapLibreMap,
  Marker,
  setWorkerUrl,
} from "maplibre-gl";

import workerUrl from
  "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";

import type { MapProvider } from "./MapProvider";

import StyleRegistry from "../styles/StyleRegistry";

setWorkerUrl(workerUrl);

export default class MapLibreProvider
  implements MapProvider
{
  private map: MapLibreMap | null = null;

  private readonly styleRegistry =
    new StyleRegistry();

  private readonly markers =
    new Map<string, Marker>();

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

    this.map =
      new MapLibreMap({

        container,

        style:
          this.styleRegistry
            .getCurrentStyle()
            .getStyle(),

        center: [35,39],

        zoom: 6

      });

    this.map.on(
      "load",
      () => {

        this.restoreMarkers();

      }
    );

    this.map.on(
      "click",
      (event) => {

        this.clickCallback?.(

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

    const marker =
      new Marker()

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

  private restoreMarkers(): void {

  if (!this.map) {
    return;
  }

  const markerStates =
    [...this.markers.entries()]
      .map(
        ([id, marker]) => ({
          id,
          lngLat:
            marker.getLngLat(),
        })
      );

  this.markers.forEach(
    marker => marker.remove()
  );

  this.markers.clear();

  markerStates.forEach(
    ({
      id,
      lngLat,
    }) => {

      const marker =
        new Marker()
          .setLngLat(
            lngLat
          )
          .addTo(
            this.map!
          );

      this.markers.set(
        id,
        marker
      );

    }
  );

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
    this.map?.setZoom(
      zoom
    );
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
    return new Promise(
      (resolve) => {

        const callback = (
          latitude: number,
          longitude: number
        ) => {

          resolve({
            latitude,
            longitude,
          });

          this.clickCallback = null;
        };

        this.clickCallback =
          callback;

      }
    );
  }

  onMapClick(
    callback: (
      latitude: number,
      longitude: number
    ) => void
  ): void {
    this.clickCallback =
      callback;
  }

  setStyle(
    styleId: string
  ): void {

    if (!this.map) {
      return;
    }

    const markerStates =
      [...this.markers.entries()]
        .map(
          ([id, marker]) => ({
            id,
            lngLat:
              marker.getLngLat(),
          })
        );

    this.styleRegistry
      .setCurrentStyle(
        styleId
      );

    this.map.setStyle(
      this.styleRegistry
        .getCurrentStyle()
        .getStyle()
    );

    this.map.once(
      "style.load",
      () => {

        this.markers.forEach(
          marker => marker.remove()
        );

        this.markers.clear();

        markerStates.forEach(
          ({
            id,
            lngLat,
          }) => {

            const marker =
              new Marker()
                .setLngLat(
                  lngLat
                )
                .addTo(
                  this.map!
                );

            this.markers.set(
              id,
              marker
            );

          }
        );

      }
    );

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

}