import type {
  Map as MapLibreMap,
} from "maplibre-gl";

export default class MapLibreCamera {
  private readonly getMap:
    () => MapLibreMap;

  constructor(
    getMap: () => MapLibreMap
  ) {
    this.getMap = getMap;
  }

  setCenter(
    latitude: number,
    longitude: number
  ): void {
    this.getMap().setCenter([
      longitude,
      latitude,
    ]);
  }

  setZoom(
    zoom: number
  ): void {
    this.getMap().setZoom(
      zoom
    );
  }

  flyTo(
    latitude: number,
    longitude: number
  ): void {
    this.getMap().flyTo({
      center: [
        longitude,
        latitude,
      ],
    });
  }

  zoomIn(): void {
    this.getMap().zoomIn();
  }

  zoomOut(): void {
    this.getMap().zoomOut();
  }

  fitBounds(
    southWest: [
      number,
      number,
    ],
    northEast: [
      number,
      number,
    ]
  ): void {
    this.getMap().fitBounds(
      [
        southWest,
        northEast,
      ],
      {
        padding: 50,
      }
    );
  }
}