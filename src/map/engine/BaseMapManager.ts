import MapService from "../services/MapService";

export default class BaseMapManager {
  private readonly mapService: MapService;

  constructor(
    mapService: MapService
  ) {
    this.mapService = mapService;
  }

  setBaseMap(
    styleId: string
  ): void {
    this.mapService.setStyle(
      styleId
    );
  }

  getAvailableBaseMaps(): {
    id: string;
    name: string;
  }[] {
    return this.mapService
      .getAvailableStyles();
  }

  getCurrentBaseMap(): string {
    return this.mapService
      .getCurrentStyle();
  }
}