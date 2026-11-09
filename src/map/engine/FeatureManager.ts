import MapService from "../services/MapService";

type MapPoint = {
  latitude: number;
  longitude: number;
};

export default class FeatureManager {
  private readonly mapService: MapService;

  private launchPoint: MapPoint | null = null;

  private dropPoint: MapPoint | null = null;

  constructor(
    mapService: MapService
  ) {
    this.mapService = mapService;
  }

  setLaunchPoint(
    latitude: number,
    longitude: number
  ): void {
    this.launchPoint = {
      latitude,
      longitude,
    };

    this.mapService.addMarker(
      "launch-point",
      latitude,
      longitude
    );
  }

  getLaunchPoint(): MapPoint | null {
    return this.launchPoint;
  }

  clearLaunchPoint(): void {
    this.launchPoint = null;

    this.mapService.removeMarker(
      "launch-point"
    );
  }

  setDropPoint(
    latitude: number,
    longitude: number
  ): void {
    this.dropPoint = {
      latitude,
      longitude,
    };

    this.mapService.addMarker(
      "drop-point",
      latitude,
      longitude
    );
  }

  getDropPoint(): MapPoint | null {
    return this.dropPoint;
  }

  clearDropPoint(): void {
    this.dropPoint = null;

    this.mapService.removeMarker(
      "drop-point"
    );
  }

  clearAll(): void {
    this.clearLaunchPoint();
    this.clearDropPoint();
  }
}