import MapProviderFactory from "../providers/MapProviderFactory";
import MapService from "../services/MapService";

import BaseMapManager from "./BaseMapManager";
import FeatureManager, {
  type MapPoint,
} from "./FeatureManager";
import InteractionManager, {
  PointSelectionMode,
} from "./InteractionManager";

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
    this.featureManager.setLaunchPoint(
      latitude,
      longitude
    );
  }

  getLaunchPoint(): MapPoint | null {
    return this.featureManager.getLaunchPoint();
  }

  clearLaunchPoint(): void {
    this.featureManager.clearLaunchPoint();
  }

  setDropPoint(
    latitude: number,
    longitude: number
  ): void {
    this.featureManager.setDropPoint(
      latitude,
      longitude
    );
  }

  getDropPoint(): MapPoint | null {
    return this.featureManager.getDropPoint();
  }

  clearDropPoint(): void {
    this.featureManager.clearDropPoint();
  }

  clearAllPoints(): void {
    this.featureManager.clearAll();
  }

  startLaunchPointSelection(): void {
    this.interactionManager.setSelectionMode(
      PointSelectionMode.Launch
    );
  }

  startTargetPointSelection(): void {
    this.interactionManager.setSelectionMode(
      PointSelectionMode.Target
    );
  }

  cancelPointSelection(): void {
    this.interactionManager.clearSelectionMode();
  }

  onLaunchPointChanged(
    listener: (
      point: MapPoint | null
    ) => void
  ): () => void {
    return this.featureManager.onLaunchPointChanged(
      listener
    );
  }

  onDropPointChanged(
    listener: (
      point: MapPoint | null
    ) => void
  ): () => void {
    return this.featureManager.onDropPointChanged(
      listener
    );
  }
}