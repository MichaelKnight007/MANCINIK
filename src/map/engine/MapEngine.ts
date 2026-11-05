import MapProviderFactory from "../providers/MapProviderFactory";
import MapService from "../services/MapService";

import BaseMapManager from "./BaseMapManager";
import FeatureManager from "./FeatureManager";
import InteractionManager from "./InteractionManager";

export default class MapEngine {
  private readonly mapService: MapService;

  private readonly baseMapManager: BaseMapManager;

  private readonly featureManager: FeatureManager;

  private readonly interactionManager: InteractionManager;

  constructor() {
    const provider =
      MapProviderFactory.create();

    this.mapService =
      new MapService(provider);

    this.baseMapManager =
      new BaseMapManager(
        this.mapService
      );

    this.featureManager =
      new FeatureManager(
        this.mapService
      );

    this.interactionManager =
      new InteractionManager(
        this.mapService,
        this.featureManager
      );
  }

  async initialize(
    container: HTMLElement
  ): Promise<void> {
    await this.mapService.initialize(
      container
    );

    this.interactionManager.initialize();
  }

  destroy(): void {
    this.mapService.destroy();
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

  flyTo(
    latitude: number,
    longitude: number
  ): void {
    this.mapService.flyTo(
      latitude,
      longitude
    );
  }

  setBaseMap(
    styleId: string
  ): void {
    this.baseMapManager.setBaseMap(
      styleId
    );
  }

  getAvailableBaseMaps() {
    return this.baseMapManager
      .getAvailableBaseMaps();
  }

  setLaunchPoint(
    latitude: number,
    longitude: number
  ): void {
    this.featureManager
      .setLaunchPoint(
        latitude,
        longitude
      );
  }

  clearLaunchPoint(): void {
    this.featureManager
      .clearLaunchPoint();
  }

  setDropPoint(
    latitude: number,
    longitude: number
  ): void {
    this.featureManager
      .setDropPoint(
        latitude,
        longitude
      );
  }

  clearDropPoint(): void {
    this.featureManager
      .clearDropPoint();
  }
}