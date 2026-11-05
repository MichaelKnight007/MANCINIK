import MapService from "../services/MapService";

export default class FeatureManager {
  private readonly mapService: MapService;

  constructor(
    mapService: MapService
  ) {
    this.mapService = mapService;
  }

  setLaunchPoint(
    latitude: number,
    longitude: number
  ): void {
    this.mapService.addMarker(
      "launch-point",
      latitude,
      longitude
    );
  }

  clearLaunchPoint(): void {
    this.mapService.removeMarker(
      "launch-point"
    );
  }

  setDropPoint(
    latitude: number,
    longitude: number
  ): void {
    this.mapService.addMarker(
      "drop-point",
      latitude,
      longitude
    );
  }

  clearDropPoint(): void {
    this.mapService.removeMarker(
      "drop-point"
    );
  }

  clearAll(): void {
    this.clearLaunchPoint();

    this.clearDropPoint();
  }
}