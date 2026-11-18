import MapService from "../services/MapService";
import type { MarkerType } from "../providers/MapProvider";

export type MapPoint = {
  latitude: number;
  longitude: number;
};

type PointListener = (
  point: MapPoint | null
) => void;

export default class FeatureManager {
  private readonly mapService: MapService;

  private launchPoint: MapPoint | null = null;

  private dropPoint: MapPoint | null = null;

  private launchListeners =
    new Set<PointListener>();

  private dropListeners =
    new Set<PointListener>();

  constructor(
    mapService: MapService
  ) {
    this.mapService = mapService;
  }

  private notifyLaunch(): void {
    this.launchListeners.forEach(
      listener =>
        listener(
          this.launchPoint
        )
    );
  }

  private notifyDrop(): void {
    this.dropListeners.forEach(
      listener =>
        listener(
          this.dropPoint
        )
    );
  }

  onLaunchPointChanged(
    listener: PointListener
  ): () => void {
    this.launchListeners.add(
      listener
    );

    return () => {
      this.launchListeners.delete(
        listener
      );
    };
  }

  onDropPointChanged(
    listener: PointListener
  ): () => void {
    this.dropListeners.add(
      listener
    );

    return () => {
      this.dropListeners.delete(
        listener
      );
    };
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
      longitude,
      "launch" satisfies MarkerType
    );

    this.mapService.flyTo(
      latitude,
      longitude
    );

    this.mapService.setZoom(
      18
    );

    this.notifyLaunch();
  }

  getLaunchPoint(): MapPoint | null {
    return this.launchPoint;
  }

  clearLaunchPoint(): void {
    this.launchPoint = null;

    this.mapService.removeMarker(
      "launch-point"
    );

    this.notifyLaunch();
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
      longitude,
      "target" satisfies MarkerType
    );

    this.mapService.flyTo(
      latitude,
      longitude
    );

    this.mapService.setZoom(
      18
    );

    this.notifyDrop();
  }

  getDropPoint(): MapPoint | null {
    return this.dropPoint;
  }

  clearDropPoint(): void {
    this.dropPoint = null;

    this.mapService.removeMarker(
      "drop-point"
    );

    this.notifyDrop();
  }

  clearAll(): void {
    this.clearLaunchPoint();
    this.clearDropPoint();
  }
}