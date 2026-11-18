import type {
  MapProvider,
  MarkerType,
} from "../providers/MapProvider";

export default class MapService {
  private readonly provider: MapProvider;

  constructor(
    provider: MapProvider
  ) {
    this.provider = provider;
  }

  async initialize(
    container: HTMLElement
  ): Promise<void> {
    await this.provider.initialize(
      container
    );
  }

  destroy(): void {
    this.provider.destroy();
  }

  setCenter(
    latitude: number,
    longitude: number
  ): void {
    this.provider.setCenter(
      latitude,
      longitude
    );
  }

  setZoom(
    zoom: number
  ): void {
    this.provider.setZoom(
      zoom
    );
  }

  flyTo(
    latitude: number,
    longitude: number
  ): void {
    this.provider.flyTo(
      latitude,
      longitude
    );
  }

  async pickLocation(): Promise<{
    latitude: number;
    longitude: number;
  }> {
    return this.provider.pickLocation();
  }

  addMarker(
    id: string,
    latitude: number,
    longitude: number,
    type: MarkerType = "default"
  ): void {
    this.provider.addMarker(
      id,
      latitude,
      longitude,
      type
    );
  }

  removeMarker(
    id: string
  ): void {
    this.provider.removeMarker(
      id
    );
  }

  onMapClick(
    callback: (
      latitude: number,
      longitude: number
    ) => void
  ): void {
    this.provider.onMapClick(
      callback
    );
  }

  setStyle(
    styleId: string
  ): void {
    this.provider.setStyle(
      styleId
    );
  }

  getCurrentStyle(): string {
    return this.provider.getCurrentStyle();
  }

  getAvailableStyles(): {
    id: string;
    name: string;
  }[] {
    return this.provider.getAvailableStyles();
  }
}