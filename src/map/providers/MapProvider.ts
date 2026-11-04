export interface MapProvider {
  initialize(
    container: HTMLElement
  ): Promise<void>;

  destroy(): void;

  setCenter(
    latitude: number,
    longitude: number
  ): void;

  setZoom(
    zoom: number
  ): void;

  flyTo(
    latitude: number,
    longitude: number
  ): void;

  pickLocation(): Promise<{
    latitude: number;
    longitude: number;
  }>;

  addMarker(
  id: string,
  latitude: number,
  longitude: number
): void;

removeMarker(
  id: string
): void;

onMapClick(
  callback: (
    latitude: number,
    longitude: number
  ) => void
): void;
}