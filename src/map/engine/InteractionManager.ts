import MapService from "../services/MapService";
import FeatureManager from "./FeatureManager";

export default class InteractionManager {
  private readonly mapService: MapService;

  private readonly featureManager: FeatureManager;

  constructor(
    mapService: MapService,
    featureManager: FeatureManager
  ) {
    this.mapService = mapService;
    this.featureManager = featureManager;
  }

  initialize(): void {
    this.mapService.onMapClick(
      (
        latitude,
        longitude
      ) => {
        this.featureManager.setLaunchPoint(
          latitude,
          longitude
        );
      }
    );
  }
}