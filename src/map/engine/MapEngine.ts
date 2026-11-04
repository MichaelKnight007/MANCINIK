import MapProviderFactory from "../providers/MapProviderFactory";
import MapService from "../services/MapService";

export default class MapEngine {
  private readonly mapService: MapService;

  constructor() {
    const provider =
      MapProviderFactory.create();

    this.mapService =
      new MapService(provider);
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

  addMarker(
    id: string,
    latitude: number,
    longitude: number
  ): void {
    this.mapService.addMarker(
      id,
      latitude,
      longitude
    );
  }

  removeMarker(
    id: string
  ): void {
    this.mapService.removeMarker(id);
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