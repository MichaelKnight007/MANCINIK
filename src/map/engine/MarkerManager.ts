import MapService from "../services/MapService";

export default class MarkerManager {
  private readonly mapService: MapService;

  constructor(
    mapService: MapService
  ) {
    this.mapService = mapService;
  }

  addLaunchPoint(
    latitude: number,
    longitude: number
  ): void {
    this.mapService.addMarker(
      "launch-point",
      latitude,
      longitude
    );
  }

  removeLaunchPoint(): void {
    this.mapService.removeMarker(
      "launch-point"
    );
  }

  addDropPoint(
    latitude: number,
    longitude: number
  ): void {
    this.mapService.addMarker(
      "drop-point",
      latitude,
      longitude
    );
  }

  removeDropPoint(): void {
    this.mapService.removeMarker(
      "drop-point"
    );
  }

  clear(): void {
    this.removeLaunchPoint();
    this.removeDropPoint();
  }
}