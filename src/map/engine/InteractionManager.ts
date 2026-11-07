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
        latitude: number,
        longitude: number
      ) => {
        this.featureManager.setLaunchPoint(
          latitude,
          longitude
        );
      }
    );
  }

  destroy(): void {
    // Şimdilik boş.
    // İleride event listener'lar burada kaldırılacak.
  }
}