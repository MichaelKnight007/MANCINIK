
import type { MapProvider, MarkerType } from "./MapProvider";
import MapLibreLifecycle from "./mapLibre/MapLibreLifecycle";
import MapLibreCamera from "./mapLibre/MapLibreCamera";
import MapLibreEvents from "./mapLibre/MapLibreEvents";
import MapLibreMarkers from "./mapLibre/MapLibreMarkers";
import MapLibreStyles from "./mapLibre/MapLibreStyles";

export default class MapLibreProvider
  implements MapProvider
{
  private readonly lifecycle =
    new MapLibreLifecycle();

  private readonly camera =
    new MapLibreCamera(
      () => this.lifecycle.getMap()
    );

  private readonly events =
    new MapLibreEvents(
      () => this.lifecycle.getMap()
    );

  private readonly markers =
    new MapLibreMarkers(
      () => this.lifecycle.getMap()
    );

  private readonly styles =
    new MapLibreStyles(
      () => this.lifecycle.getMap()
    );

  async initialize(
    container: HTMLElement
  ): Promise<void> {
    await this.lifecycle.initialize(
      container,
      this.styles.getCurrentStyleUrl()
    );

    this.events.initialize();
  }

  destroy(): void {
    this.events.clear();
    this.markers.clearMarkers();
    this.lifecycle.destroy();
  }

  setCenter(
    latitude: number,
    longitude: number
  ): void {
    this.camera.setCenter(
      latitude,
      longitude
    );
  }

  setZoom(zoom: number): void {
    this.camera.setZoom(zoom);
  }

  flyTo(
    latitude: number,
    longitude: number
  ): void {
    this.camera.flyTo(
      latitude,
      longitude
    );
  }

  pickLocation(): Promise<{
    latitude: number;
    longitude: number;
  }> {
    return this.events.pickLocation();
  }

  addMarker(
    id: string,
    latitude: number,
    longitude: number,
    type: MarkerType = "default"
  ): void {
    this.markers.addMarker(
      id,
      latitude,
      longitude,
      type
    );
  }

  removeMarker(id: string): void {
    this.markers.removeMarker(id);
  }

  onMapClick(
    callback: (
      latitude: number,
      longitude: number
    ) => void
  ): void {
    this.events.onMapClick(callback);
  }

  setStyle(styleId: string): void {
    const markerStates =
      this.markers.getMarkerStates();

    this.styles.setStyle(
      styleId,
      () => {
        this.markers.restoreMarkerStates(
          markerStates
        );
      }
    );
  }

  getCurrentStyle(): string {
    return this.styles.getCurrentStyle();
  }

  getAvailableStyles(): {
    id: string;
    name: string;
  }[] {
    return this.styles.getAvailableStyles();
  }
}
