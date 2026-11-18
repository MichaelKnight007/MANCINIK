import MapService from "../services/MapService";
import FeatureManager from "./FeatureManager";

export enum PointSelectionMode {
  None,
  Launch,
  Target,
}

export default class InteractionManager {
  private readonly mapService: MapService;

  private readonly featureManager: FeatureManager;

  private selectionMode =
    PointSelectionMode.None;

  constructor(
    mapService: MapService,
    featureManager: FeatureManager
  ) {
    this.mapService =
      mapService;

    this.featureManager =
      featureManager;
  }

  initialize(): void {
    this.mapService.onMapClick(
      (
        latitude,
        longitude
      ) => {
        switch (
          this.selectionMode
        ) {
          case PointSelectionMode.Launch:
            this.featureManager.setLaunchPoint(
              latitude,
              longitude
            );
            break;

          case PointSelectionMode.Target:
            this.featureManager.setDropPoint(
              latitude,
              longitude
            );
            break;

          default:
            return;
        }

        this.selectionMode =
          PointSelectionMode.None;
      }
    );
  }

  setSelectionMode(
    mode: PointSelectionMode
  ): void {
    this.selectionMode = mode;
  }

  clearSelectionMode(): void {
    this.selectionMode =
      PointSelectionMode.None;
  }

  getSelectionMode(): PointSelectionMode {
    return this.selectionMode;
  }

  isSelecting(): boolean {
    return (
      this.selectionMode !==
      PointSelectionMode.None
    );
  }
}