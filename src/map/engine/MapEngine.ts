import MapProviderFactory from "../providers/MapProviderFactory";
import MapService from "../services/MapService";

import MarkerManager from "./MarkerManager";

export default class MapEngine {
  private readonly mapService: MapService;

  private readonly markerManager: MarkerManager;

  constructor() {
    const provider =
      MapProviderFactory.create();

    this.mapService =
      new MapService(provider);

    this.markerManager =
      new MarkerManager(
        this.mapService
      );
  }

  async initialize(
    container: HTMLElement
  ): Promise<void> {
    await this.mapService.initialize(
      container
    );
  }

  destroy(): void {
    this.mapService.destroy();
  }

  onMapClick(
    callback: (
      latitude: number,
      longitude: number
    ) => void
  ): void {
    this.mapService.onMapClick(
      callback
    );
  }

  setLaunchPoint(
    latitude: number,
    longitude: number
  ): void {
    this.markerManager.addLaunchPoint(
      latitude,
      longitude
    );
  }

  removeLaunchPoint(): void {
    this.markerManager.removeLaunchPoint();
  }

  setDropPoint(
    latitude: number,
    longitude: number
  ): void {
    this.markerManager.addDropPoint(
      latitude,
      longitude
    );
  }

  removeDropPoint(): void {
    this.markerManager.removeDropPoint();
  }

  flyTo(
    latitude: number,
    longitude: number
  ): void {
    this.mapService.flyTo(
      latitude,
      longitude
    );
  }

  setCenter(
    latitude: number,
    longitude: number
  ): void {
    this.mapService.setCenter(
      latitude,
      longitude
    );
  }

  setZoom(
    zoom: number
  ): void {
    this.mapService.setZoom(
      zoom
    );
  }
}