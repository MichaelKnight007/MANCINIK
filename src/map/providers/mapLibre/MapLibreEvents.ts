import type {
  Map as MapLibreMap,
} from "maplibre-gl";

export type MapClickCallback = (
  latitude: number,
  longitude: number
) => void;

export default class MapLibreEvents {
  private readonly getMap:
    () => MapLibreMap;

  private clickCallback:
    MapClickCallback | null = null;

  constructor(
    getMap: () => MapLibreMap
  ) {
    this.getMap = getMap;
  }

  initialize(): void {
    this.getMap().on(
      "click",
      event => {
        this.clickCallback?.(
          event.lngLat.lat,
          event.lngLat.lng
        );
      }
    );
  }

  onMapClick(
    callback: MapClickCallback
  ): void {
    this.clickCallback =
      callback;
  }

  pickLocation(): Promise<{
    latitude: number;
    longitude: number;
  }> {
    return new Promise(
      resolve => {
        this.clickCallback =
          (
            latitude,
            longitude
          ) => {
            resolve({
              latitude,
              longitude,
            });

            this.clickCallback =
              null;
          };
      }
    );
  }

  clear(): void {
    this.clickCallback =
      null;
  }
}